const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { protect, restrictTo } = require('../middleware/auth');

// All admin routes require authentication and the 'admin' role
router.use(protect);
router.use(restrictTo('admin'));

router.get('/stats', adminController.getDashboardStats);
router.get('/users', adminController.getAllUsers);
router.put('/users/role/:id', adminController.updateUserRole);
router.delete('/users/:id', adminController.deleteUser);
router.get('/logs', adminController.getActivityLogs);

module.exports = router;
