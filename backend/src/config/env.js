const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

module.exports = {
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  FRONTEND_URL: (process.env.FRONTEND_URL || 'http://localhost:8888,https://vlsi-insights.netlify.app').split(',').map(u => u.trim()),
  SUPABASE: {
    URL: process.env.SUPABASE_URL || 'https://riipijrgucqigndcjwre.supabase.co',
    ANON_KEY: process.env.SUPABASE_ANON_KEY || '',
    SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY || ''
  },
  RAZORPAY: {
    ENABLED: process.env.RAZORPAY_ENABLED === 'true',
    KEY_ID: process.env.RAZORPAY_KEY_ID || '',
    KEY_SECRET: process.env.RAZORPAY_KEY_SECRET || '',
    WEBHOOK_SECRET: process.env.RAZORPAY_WEBHOOK_SECRET || ''
  },
  GOOGLE_PLACES: {
    API_KEY: process.env.GOOGLE_PLACES_API_KEY || '',
    PLACE_ID: process.env.GOOGLE_PLACE_ID || '',
    CACHE_TTL_MS: parseInt(process.env.GOOGLE_REVIEWS_CACHE_TTL_MS || String(12 * 60 * 60 * 1000), 10),
    SYNC_SECRET: process.env.REVIEWS_SYNC_SECRET || ''
  }
};
