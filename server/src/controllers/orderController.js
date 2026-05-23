const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const Notification = require('../models/Notification');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

/**
 * Create a new order from user's current cart
 */
const createOrder = asyncHandler(async (req, res) => {
  const { shippingAddress, paymentMethod, paymentResult, notes } = req.body;

  if (!shippingAddress) {
    throw new ApiError(400, 'Shipping address is required');
  }

  // Get user's cart
  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
  if (!cart || cart.items.length === 0) {
    throw new ApiError(400, 'Your cart is empty');
  }

  const orderItems = [];

  // Check product stock and build order items list
  for (const item of cart.items) {
    const product = item.product;
    if (!product) {
      throw new ApiError(404, 'One or more products in your cart no longer exist');
    }

    if (product.stock < item.quantity) {
      throw new ApiError(400, `Product '${product.name}' is out of stock or does not have enough items (requested: ${item.quantity}, available: ${product.stock})`);
    }

    orderItems.push({
      product: product._id,
      name: product.name,
      image: product.thumbnail || (product.images[0] ? product.images[0].url : ''),
      price: product.price,
      quantity: item.quantity
    });
  }

  // Calculate prices
  const itemsTotal = cart.totalPrice;
  const shippingPrice = itemsTotal > 100 ? 0 : 10; // Free shipping for orders over $100
  const taxPrice = Math.round((itemsTotal * 0.08) * 100) / 100; // 8% sales tax
  const totalPrice = Math.round((itemsTotal + shippingPrice + taxPrice) * 100) / 100;

  // Create order
  const order = await Order.create({
    user: req.user._id,
    orderItems,
    shippingAddress,
    paymentMethod,
    paymentResult,
    taxPrice,
    shippingPrice,
    totalPrice,
    notes,
    isPaid: paymentMethod === 'cod' ? false : true, // Set to true for dummy card payments
    paidAt: paymentMethod === 'cod' ? null : new Date(),
    status: 'pending'
  });

  // Decrement products stock and increment sold count
  for (const item of cart.items) {
    await Product.findByIdAndUpdate(item.product._id, {
      $inc: {
        stock: -item.quantity,
        sold: item.quantity
      }
    });
  }

  // Clear user's cart
  cart.items = [];
  cart.couponCode = '';
  cart.discount = 0;
  cart.totalPrice = 0;
  await cart.save();

  // Create a user notification
  await Notification.create({
    user: req.user._id,
    type: 'order_status',
    title: 'Order Placed Successfully',
    message: `Thank you for your order! Your order ID is ${order._id}. We will process it shortly.`,
    link: `/profile/orders`
  });

  return res.status(201).json(
    new ApiResponse(201, order, 'Order created successfully')
  );
});

/**
 * Get order by ID
 */
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');

  if (!order) {
    throw new ApiError(404, 'Order not found');
  }

  // Verify ownership: user can access their own order, or admin can access all
  if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    throw new ApiError(403, 'Not authorized to view this order');
  }

  return res.status(200).json(
    new ApiResponse(200, order, 'Order details retrieved successfully')
  );
});

/**
 * Get my orders (authenticated user)
 */
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });

  return res.status(200).json(
    new ApiResponse(200, orders, 'Your orders retrieved successfully')
  );
});

/**
 * Get all orders (Admin only)
 */
const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({})
    .populate('user', 'name email')
    .sort({ createdAt: -1 });

  return res.status(200).json(
    new ApiResponse(200, orders, 'All orders retrieved successfully')
  );
});

/**
 * Update order status (Admin only)
 */
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status, trackingNumber } = req.body;
  
  const order = await Order.findById(req.params.id);
  if (!order) {
    throw new ApiError(404, 'Order not found');
  }

  if (status) order.status = status;
  if (trackingNumber) order.trackingNumber = trackingNumber;

  if (status === 'delivered') {
    order.isDelivered = true;
    order.deliveredAt = new Date();
  }

  await order.save();

  // Create user notification
  await Notification.create({
    user: order.user,
    type: 'order_status',
    title: `Order Status: ${status.toUpperCase()}`,
    message: `Your order #${order._id} status has been updated to: ${status}.`,
    link: `/profile/orders`
  });

  return res.status(200).json(
    new ApiResponse(200, order, `Order status updated to ${status}`)
  );
});

/**
 * Cancel an order (User can cancel if pending, Admin can cancel anytime before delivery)
 */
const cancelOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    throw new ApiError(404, 'Order not found');
  }

  // Authorization checks
  if (req.user.role !== 'admin' && order.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'Not authorized to cancel this order');
  }

  // Users can only cancel pending orders
  if (req.user.role !== 'admin' && order.status !== 'pending') {
    throw new ApiError(400, `Cannot cancel order with status: ${order.status}`);
  }

  if (order.status === 'delivered' || order.status === 'cancelled') {
    throw new ApiError(400, `Cannot cancel order that is already ${order.status}`);
  }

  order.status = 'cancelled';
  order.cancelledAt = new Date();
  await order.save();

  // Restore inventory stock
  for (const item of order.orderItems) {
    await Product.findByIdAndUpdate(item.product, {
      $inc: {
        stock: item.quantity,
        sold: -item.quantity
      }
    });
  }

  // User notification
  await Notification.create({
    user: order.user,
    type: 'order_status',
    title: 'Order Cancelled',
    message: `Your order #${order._id} has been cancelled successfully, and stock has been restored.`,
    link: `/profile/orders`
  });

  return res.status(200).json(
    new ApiResponse(200, order, 'Order cancelled successfully')
  );
});

module.exports = {
  createOrder,
  getOrderById,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  cancelOrder
};
