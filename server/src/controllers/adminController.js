const User = require('../models/User');
const Order = require('../models/Order');
const Product = require('../models/Product');
const ActivityLog = require('../models/ActivityLog');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

/**
 * Get core dashboard metrics (sales, order counts, users, etc.)
 */
const getDashboardStats = asyncHandler(async (req, res) => {
  // 1. Total revenue & orders count (using MongoDB aggregation)
  const salesStats = await Order.aggregate([
    { $match: { isPaid: true } },
    {
      $group: {
        _id: null,
        totalSales: { $sum: '$totalPrice' },
        totalOrders: { $sum: 1 }
      }
    }
  ]);

  const totalSales = salesStats[0]?.totalSales || 0;
  const paidOrdersCount = salesStats[0]?.totalOrders || 0;

  // 2. Count metrics
  const totalOrders = await Order.countDocuments();
  const totalUsers = await User.countDocuments();
  const totalProducts = await Product.countDocuments();

  // 3. Low stock warning (stock < 5)
  const lowStockCount = await Product.countDocuments({ stock: { $lt: 5 } });

  // 4. Sales analytics grouped by date (last 7 days)
  const salesHistory = await Order.aggregate([
    {
      $match: {
        isPaid: true,
        createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
      }
    },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        sales: { $sum: '$totalPrice' },
        orders: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ]);

  // 5. Popular categories (top selling categories)
  const topProducts = await Product.find({})
    .sort({ sold: -1 })
    .limit(5)
    .select('name sold price brand')
    .lean();

  return res.status(200).json(
    new ApiResponse(200, {
      summary: {
        totalSales: Math.round(totalSales * 100) / 100,
        totalOrders,
        paidOrdersCount,
        totalUsers,
        totalProducts,
        lowStockCount
      },
      salesHistory,
      topProducts
    }, 'Dashboard statistics retrieved successfully')
  );
});

/**
 * Get all users list (Admin only)
 */
const getAllUsers = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, search } = req.query;

  const filter = {};
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } }
    ];
  }

  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  const skip = (pageNum - 1) * limitNum;

  const users = await User.find(filter)
    .select('-password')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limitNum)
    .lean();

  const total = await User.countDocuments(filter);

  return res.status(200).json(
    new ApiResponse(200, {
      users,
      pagination: {
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum),
        totalUsers: total
      }
    }, 'Users list retrieved successfully')
  );
});

/**
 * Update user role (Admin only)
 */
const updateUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body;

  if (!role || !['customer', 'admin', 'seller'].includes(role)) {
    throw new Error('Please provide a valid user role');
  }

  const user = await User.findById(req.params.id);
  if (!user) {
    throw new Error('User not found');
  }

  user.role = role;
  await user.save();

  // Log action
  await ActivityLog.create({
    user: req.user._id,
    action: 'update_user_role',
    entity: 'User',
    entityId: user._id,
    details: `Updated user ${user.email} role to ${role}`,
    ip: req.ip,
    userAgent: req.headers['user-agent']
  });

  return res.status(200).json(
    new ApiResponse(200, { user: { _id: user._id, role: user.role } }, 'User role updated successfully')
  );
});

/**
 * Delete a user account (Admin only)
 */
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    throw new Error('User not found');
  }

  // Prevent admin from deleting themselves
  if (user._id.toString() === req.user._id.toString()) {
    throw new Error('You cannot delete your own admin account');
  }

  await User.findByIdAndDelete(req.params.id);

  // Log action
  await ActivityLog.create({
    user: req.user._id,
    action: 'delete_user',
    entity: 'User',
    entityId: user._id,
    details: `Deleted user account: ${user.email}`,
    ip: req.ip,
    userAgent: req.headers['user-agent']
  });

  return res.status(200).json(
    new ApiResponse(200, null, 'User account deleted successfully')
  );
});

/**
 * Fetch activity/security logs (Admin only)
 */
const getActivityLogs = asyncHandler(async (req, res) => {
  const logs = await ActivityLog.find({})
    .populate('user', 'name email')
    .sort({ createdAt: -1 })
    .limit(100)
    .lean();

  return res.status(200).json(
    new ApiResponse(200, logs, 'Activity logs retrieved successfully')
  );
});

module.exports = {
  getDashboardStats,
  getAllUsers,
  updateUserRole,
  deleteUser,
  getActivityLogs
};
