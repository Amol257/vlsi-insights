const googleReviewsService = require('../services/googleReviewsService');

/**
 * GET /api/reviews/google
 * Returns cached Google Reviews (refreshes automatically if TTL expired).
 */
async function getGoogleReviewsHandler(req, res, next) {
  try {
    const result = await googleReviewsService.getGoogleReviews({ forceRefresh: false });
    return res.status(200).json({
      success: true,
      source: result.source,
      warning: result.warning || undefined,
      data: result.data
    });
  } catch (err) {
    if (err.statusCode) {
      return res.status(err.statusCode).json({
        success: false,
        error: err.message
      });
    }
    return next(err);
  }
}

/**
 * POST /api/reviews/google/sync
 * Protected manual/cron sync endpoint — requires x-sync-secret header.
 */
async function syncGoogleReviewsHandler(req, res, next) {
  try {
    const provided = req.headers['x-sync-secret'] || '';
    if (!googleReviewsService.isSyncAuthorized(provided)) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized: valid x-sync-secret header required.'
      });
    }
    const result = await googleReviewsService.getGoogleReviews({ forceRefresh: true });
    return res.status(200).json({
      success: true,
      source: result.source,
      cachedToSupabase: !!result.cachedToSupabase,
      data: result.data
    });
  } catch (err) {
    if (err.statusCode) {
      return res.status(err.statusCode).json({
        success: false,
        error: err.message
      });
    }
    return next(err);
  }
}

module.exports = {
  getGoogleReviewsHandler,
  syncGoogleReviewsHandler
};
