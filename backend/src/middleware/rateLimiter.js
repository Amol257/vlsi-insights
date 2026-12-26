/**
 * Zero-dependency, memory-bounded in-memory rate limiter middleware.
 * Tracks request counts per IP within a rolling window and caps tracked IPs
 * to prevent memory exhaustion under spoofed-IP floods.
 */
const MAX_TRACKED_IPS = 5000;

function createRateLimiter(options = {}) {
  const windowMs = Math.max(1000, Number(options.windowMs) || 15 * 60 * 1000);
  const max = Math.max(1, Number(options.max) || 30);
  const message = options.message || 'Too many requests. Please try again later.';
  const hits = new Map();

  // Periodic sweep of expired entries
  const sweepTimer = setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of hits.entries()) {
      if (now >= entry.resetAt) {
        hits.delete(key);
      }
    }
  }, Math.min(windowMs, 5 * 60 * 1000));
  if (typeof sweepTimer.unref === 'function') {
    sweepTimer.unref();
  }

  return function rateLimitMiddleware(req, res, next) {
    const ip = (req.ip || (req.socket && req.socket.remoteAddress) || 'unknown').toString();
    const now = Date.now();
    let entry = hits.get(ip);

    if (!entry || now >= entry.resetAt) {
      if (!entry && hits.size >= MAX_TRACKED_IPS) {
        // Evict oldest inserted key to keep memory strictly bounded
        const oldestKey = hits.keys().next().value;
        if (oldestKey !== undefined) hits.delete(oldestKey);
      }
      entry = { count: 1, resetAt: now + windowMs };
      hits.set(ip, entry);
      return next();
    }

    entry.count += 1;
    if (entry.count > max) {
      const retryAfterSec = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSec));
      return res.status(429).json({
        success: false,
        error: message
      });
    }

    return next();
  };
}

module.exports = {
  createRateLimiter,
  MAX_TRACKED_IPS
};
