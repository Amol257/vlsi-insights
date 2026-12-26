const crypto = require('crypto');
const env = require('../config/env');
const supabase = require('../config/supabase');

const CONTENT_KEY = 'google_reviews';
const FALLBACK_MAPS_URL = 'https://www.google.com/search?q=vlsi+insights+reviews#lrd=0x84de0b105d8aa553:0x5e516d39320f619a,1';

let memoryCache = {
  data: null,
  fetchedAt: 0
};

function isSyncAuthorized(providedSecret) {
  const expected = env.GOOGLE_PLACES.SYNC_SECRET;
  if (!expected) return false;
  if (!providedSecret) return false;
  const a = Buffer.from(String(expected), 'utf8');
  const b = Buffer.from(String(providedSecret), 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function normalizePlaceResponse(json) {
  const rawReviews = Array.isArray(json.reviews) ? json.reviews : [];
  const reviews = rawReviews.slice(0, 5).map((r, idx) => ({
    id: 'g_' + idx + '_' + (r.publishTime || ''),
    name: (r.authorAttribution && r.authorAttribution.displayName) || 'Google Reviewer',
    avatar: (r.authorAttribution && r.authorAttribution.photoUri) || '',
    profileUrl: (r.authorAttribution && r.authorAttribution.uri) || '',
    rating: Math.max(1, Math.min(5, Number(r.rating) || 5)),
    relativeTime: r.relativePublishTimeDescription || '',
    publishTime: r.publishTime || null,
    text: (r.text && r.text.text) || (r.originalText && r.originalText.text) || '',
    source: 'google'
  })).filter(r => r.text.trim().length > 0);

  return {
    businessName: (json.displayName && json.displayName.text) || 'VLSI Insights',
    rating: Number(json.rating) || 0,
    userRatingCount: Number(json.userRatingCount) || 0,
    googleMapsUri: json.googleMapsUri || FALLBACK_MAPS_URL,
    reviews,
    syncedAt: new Date().toISOString()
  };
}

async function fetchFromGooglePlaces() {
  const apiKey = env.GOOGLE_PLACES.API_KEY;
  const placeId = env.GOOGLE_PLACES.PLACE_ID;

  if (!apiKey || !placeId) {
    const err = new Error('Google Places API is not configured. Set GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID in backend/.env.');
    err.statusCode = 503;
    throw err;
  }

  const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`;
  const res = await fetch(url, {
    method: 'GET',
    headers: {
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': 'displayName,rating,userRatingCount,googleMapsUri,reviews'
    }
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    const err = new Error(`Google Places API returned ${res.status}: ${body.slice(0, 240)}`);
    err.statusCode = 502;
    throw err;
  }

  const json = await res.json();
  return normalizePlaceResponse(json);
}

async function saveToSupabaseCache(payload) {
  if (!supabase) return false;
  try {
    const { error } = await supabase
      .from('site_content')
      .upsert(
        {
          content_key: CONTENT_KEY,
          payload,
          updated_by: 'google_places_sync',
          updated_at: payload.syncedAt || new Date().toISOString()
        },
        { onConflict: 'content_key' }
      );
    if (error) {
      console.warn('[GoogleReviews] Supabase cache write failed:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn('[GoogleReviews] Supabase cache error:', err.message);
    return false;
  }
}

async function readFromSupabaseCache() {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase
      .from('site_content')
      .select('payload, updated_at')
      .eq('content_key', CONTENT_KEY)
      .maybeSingle();
    if (error || !data || !data.payload) return null;
    return data.payload;
  } catch (err) {
    return null;
  }
}

/**
 * Returns cached Google Reviews, refreshing from Google Places API (New)
 * if cache is empty/expired and credentials are configured.
 */
async function getGoogleReviews({ forceRefresh = false } = {}) {
  const ttl = env.GOOGLE_PLACES.CACHE_TTL_MS;
  const now = Date.now();

  if (!forceRefresh && memoryCache.data && (now - memoryCache.fetchedAt) < ttl) {
    return { data: memoryCache.data, source: 'memory_cache' };
  }

  if (!forceRefresh) {
    const dbCached = await readFromSupabaseCache();
    if (dbCached && dbCached.syncedAt) {
      const age = now - Date.parse(dbCached.syncedAt);
      if (!isNaN(age) && age < ttl) {
        memoryCache = { data: dbCached, fetchedAt: Date.parse(dbCached.syncedAt) };
        return { data: dbCached, source: 'supabase_cache' };
      }
    }
  }

  // Try fetching fresh from Google Places API (New)
  try {
    const fresh = await fetchFromGooglePlaces();
    memoryCache = { data: fresh, fetchedAt: now };
    const cachedToSupabase = await saveToSupabaseCache(fresh);
    return { data: fresh, source: 'google_places_api', cachedToSupabase };
  } catch (err) {
    // Graceful fallback to stale cache if available
    if (memoryCache.data) {
      return { data: memoryCache.data, source: 'stale_memory_cache', warning: err.message };
    }
    const staleDb = await readFromSupabaseCache();
    if (staleDb) {
      memoryCache = { data: staleDb, fetchedAt: Date.parse(staleDb.syncedAt) || now };
      return { data: staleDb, source: 'stale_supabase_cache', warning: err.message };
    }
    throw err;
  }
}

module.exports = {
  CONTENT_KEY,
  FALLBACK_MAPS_URL,
  isSyncAuthorized,
  normalizePlaceResponse,
  getGoogleReviews
};
