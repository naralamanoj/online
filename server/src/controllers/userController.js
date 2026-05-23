const User = require('../models/User');
const Wishlist = require('../models/Wishlist');
const Notification = require('../models/Notification');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

/**
 * Update user profile details
 */
const updateProfile = asyncHandler(async (req, res) => {
  const { name, phone, avatar } = req.body;
  
  const user = await User.findById(req.user._id);
  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  if (name) user.name = name;
  if (phone) user.phone = phone;
  if (avatar) user.avatar = avatar;

  await user.save();

  return res.status(200).json(
    new ApiResponse(200, { user }, 'Profile updated successfully')
  );
});

/**
 * Add address to user profile
 */
const addAddress = asyncHandler(async (req, res) => {
  const { street, city, state, zipCode, country, isDefault } = req.body;

  if (!street || !city || !state || !zipCode || !country) {
    throw new ApiError(400, 'All address fields are required');
  }

  const user = await User.findById(req.user._id);
  
  if (isDefault) {
    // Unset current default addresses
    user.addresses.forEach(addr => { addr.isDefault = false; });
  }

  user.addresses.push({
    street,
    city,
    state,
    zipCode,
    country,
    isDefault: isDefault || user.addresses.length === 0 // Make default if it's the first one
  });

  await user.save();

  return res.status(200).json(
    new ApiResponse(200, { addresses: user.addresses }, 'Address added successfully')
  );
});

/**
 * Get user wishlist
 */
const getWishlist = asyncHandler(async (req, res) => {
  let wishlist = await Wishlist.findOne({ user: req.user._id }).populate('products', 'name slug thumbnail price stock brand ratings');
  
  if (!wishlist) {
    wishlist = await Wishlist.create({ user: req.user._id, products: [] });
  }

  return res.status(200).json(
    new ApiResponse(200, wishlist.products, 'Wishlist retrieved successfully')
  );
});

/**
 * Add product to wishlist
 */
const addToWishlist = asyncHandler(async (req, res) => {
  const { productId } = req.body;

  let wishlist = await Wishlist.findOne({ user: req.user._id });
  if (!wishlist) {
    wishlist = new Wishlist({ user: req.user._id, products: [] });
  }

  if (wishlist.products.includes(productId)) {
    return res.status(200).json(
      new ApiResponse(200, wishlist.products, 'Product already in wishlist')
    );
  }

  wishlist.products.push(productId);
  await wishlist.save();

  return res.status(200).json(
    new ApiResponse(200, wishlist.products, 'Product added to wishlist')
  );
});

/**
 * Remove product from wishlist
 */
const removeFromWishlist = asyncHandler(async (req, res) => {
  const { productId } = req.params;

  const wishlist = await Wishlist.findOne({ user: req.user._id });
  if (!wishlist) {
    throw new ApiError(404, 'Wishlist not found');
  }

  wishlist.products = wishlist.products.filter(id => id.toString() !== productId);
  await wishlist.save();

  return res.status(200).json(
    new ApiResponse(200, wishlist.products, 'Product removed from wishlist')
  );
});

/**
 * Get user notifications
 */
const getNotifications = asyncHandler(async (req, res) => {
  const notifications = await Notification.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .limit(50);

  return res.status(200).json(
    new ApiResponse(200, notifications, 'Notifications retrieved successfully')
  );
});

/**
 * Mark notification as read
 */
const markNotificationRead = asyncHandler(async (req, res) => {
  const notification = await Notification.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { isRead: true },
    { new: true }
  );

  if (!notification) {
    throw new ApiError(404, 'Notification not found');
  }

  return res.status(200).json(
    new ApiResponse(200, notification, 'Notification marked as read')
  );
});

module.exports = {
  updateProfile,
  addAddress,
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  getNotifications,
  markNotificationRead
};
