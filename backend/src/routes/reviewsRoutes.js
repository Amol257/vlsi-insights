const express = require('express');
const router = express.Router();
const reviewsController = require('../controllers/reviewsController');

// Public cached read endpoint
router.get('/google', reviewsController.getGoogleReviewsHandler);

// Protected manual / cron refresh endpoint
router.post('/google/sync', reviewsController.syncGoogleReviewsHandler);

module.exports = router;
