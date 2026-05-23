const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { protect, restrictTo } = require('../middleware/auth');

// All order routes require authentication
router.use(protect);

router.post('/', orderController.createOrder);
router.get('/my', orderController.getMyOrders);
router.get('/:id', orderController.getOrderById);
router.put('/cancel/:id', orderController.cancelOrder);

// Admin-only order routes
router.get('/', restrictTo('admin'), orderController.getAllOrders);
router.put('/status/:id', restrictTo('admin'), orderController.updateOrderStatus);

module.exports = router;
