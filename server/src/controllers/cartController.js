const Cart = require('../models/Cart');
const Product = require('../models/Product');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

/**
 * Helper function to calculate cart total
 */
const recalculateCart = async (cart) => {
  let total = 0;
  for (const item of cart.items) {
    const product = await Product.findById(item.product);
    if (product) {
      item.price = product.price; // Update with latest price
      total += item.price * item.quantity;
    }
  }
  
  // Apply coupon discount if any
  if (cart.discount > 0) {
    total = Math.max(0, total - cart.discount);
  }
  
  cart.totalPrice = Math.round(total * 100) / 100;
  await cart.save();
  return cart;
};

/**
 * Get user cart
 */
const getCart = asyncHandler(async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id }).populate('items.product', 'name slug thumbnail price stock brand');
  
  if (!cart) {
    cart = await Cart.create({ user: req.user._id, items: [], totalPrice: 0 });
  } else {
    // Recalculate to ensure prices are up to date
    cart = await recalculateCart(cart);
    // Populate product fields again after save
    await cart.populate('items.product', 'name slug thumbnail price stock brand');
  }

  return res.status(200).json(
    new ApiResponse(200, cart, 'Cart retrieved successfully')
  );
});

/**
 * Add item to cart
 */
const addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity = 1 } = req.body;

  const product = await Product.findById(productId);
  if (!product) {
    throw new ApiError(404, 'Product not found');
  }

  if (product.stock < quantity) {
    throw new ApiError(400, `Only ${product.stock} items in stock`);
  }

  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    cart = new Cart({ user: req.user._id, items: [] });
  }

  // Check if item already exists in cart
  const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);
  
  if (itemIndex > -1) {
    // Increment quantity
    cart.items[itemIndex].quantity += parseInt(quantity, 10);
    // Check if new quantity exceeds stock
    if (product.stock < cart.items[itemIndex].quantity) {
      throw new ApiError(400, `Cannot add more. Total quantity in cart exceeds stock limits (${product.stock})`);
    }
    cart.items[itemIndex].price = product.price;
  } else {
    // Add new item
    cart.items.push({
      product: productId,
      quantity: parseInt(quantity, 10),
      price: product.price
    });
  }

  cart = await recalculateCart(cart);
  await cart.populate('items.product', 'name slug thumbnail price stock brand');

  return res.status(200).json(
    new ApiResponse(200, cart, 'Item added to cart successfully')
  );
});

/**
 * Update cart item quantity
 */
const updateQuantity = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body;

  if (quantity < 1) {
    throw new ApiError(400, 'Quantity must be at least 1');
  }

  const product = await Product.findById(productId);
  if (!product) {
    throw new ApiError(404, 'Product not found');
  }

  if (product.stock < quantity) {
    throw new ApiError(400, `Only ${product.stock} items in stock`);
  }

  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    throw new ApiError(404, 'Cart not found');
  }

  const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);
  if (itemIndex === -1) {
    throw new ApiError(404, 'Item not found in cart');
  }

  cart.items[itemIndex].quantity = parseInt(quantity, 10);
  cart.items[itemIndex].price = product.price;

  cart = await recalculateCart(cart);
  await cart.populate('items.product', 'name slug thumbnail price stock brand');

  return res.status(200).json(
    new ApiResponse(200, cart, 'Cart quantity updated successfully')
  );
});

/**
 * Remove item from cart
 */
const removeItem = asyncHandler(async (req, res) => {
  const { productId } = req.params;

  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    throw new ApiError(404, 'Cart not found');
  }

  cart.items = cart.items.filter(item => item.product.toString() !== productId);

  cart = await recalculateCart(cart);
  await cart.populate('items.product', 'name slug thumbnail price stock brand');

  return res.status(200).json(
    new ApiResponse(200, cart, 'Item removed from cart successfully')
  );
});

/**
 * Clear cart
 */
const clearCart = asyncHandler(async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id });
  if (cart) {
    cart.items = [];
    cart.couponCode = '';
    cart.discount = 0;
    cart.totalPrice = 0;
    await cart.save();
  }

  return res.status(200).json(
    new ApiResponse(200, cart, 'Cart cleared successfully')
  );
});

module.exports = {
  getCart,
  addToCart,
  updateQuantity,
  removeItem,
  clearCart
};
