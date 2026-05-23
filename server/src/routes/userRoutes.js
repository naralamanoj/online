const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect } = require('../middleware/auth');

// All user routes require authentication
router.use(protect);

router.put('/profile', userController.updateProfile);
router.post('/address', userController.addAddress);

// Wishlist
router.get('/wishlist', userController.getWishlist);
router.post('/wishlist/add', userController.addToWishlist);
router.delete('/wishlist/remove/:productId', userController.removeFromWishlist);

// Notifications
router.get('/notifications', userController.getNotifications);
router.put('/notifications/:id/read', userController.markNotificationRead);

module.exports = router;
