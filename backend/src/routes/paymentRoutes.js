const express = require('express');
const router = express.Router();
const env = require('../config/env');
const paymentController = require('../controllers/paymentController');
const { optionalAuth } = require('../middleware/authMiddleware');

// Guard: return 503 whenever Razorpay is disabled via RAZORPAY_ENABLED flag
router.use((req, res, next) => {
  if (!env.RAZORPAY || !env.RAZORPAY.ENABLED) {
    return res.status(503).json({
      success: false,
      error: 'Online payments via Razorpay are temporarily disabled. Please complete enrollment via WhatsApp.'
    });
  }
  return next();
});

// Create Razorpay order (supports guest and authenticated users)
router.post('/create-order', optionalAuth, paymentController.createOrderHandler);

// Cryptographically verify Razorpay payment
router.post('/verify', optionalAuth, paymentController.verifyPaymentHandler);

// Webhook endpoint
router.post('/webhook', paymentController.webhookHandler);

module.exports = router;
