const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');

// Public route to view reviews
router.get('/product/:productId', reviewController.getProductReviews);

// Protected routes to manage reviews
router.post('/create', protect, reviewController.createReview);
router.put('/:id', protect, reviewController.updateReview);
router.delete('/:id', protect, reviewController.deleteReview);
router.post('/helpful/:id', protect, reviewController.voteHelpful);

module.exports = router;
