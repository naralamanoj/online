const Review = require('../models/Review');
const Product = require('../models/Product');
const Order = require('../models/Order');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

/**
 * Create a new product review
 */
const createReview = asyncHandler(async (req, res) => {
  const { productId, rating, title, comment, images } = req.body;

  if (!productId || !rating || !comment) {
    throw new ApiError(400, 'Product ID, rating, and comment are required');
  }

  const product = await Product.findById(productId);
  if (!product) {
    throw new ApiError(404, 'Product not found');
  }

  // Check if user already reviewed this product
  const existingReview = await Review.findOne({ product: productId, user: req.user._id });
  if (existingReview) {
    throw new ApiError(400, 'You have already reviewed this product. Please edit your existing review.');
  }

  // Check if purchase is verified (User has a completed order containing this product)
  const deliveredOrder = await Order.findOne({
    user: req.user._id,
    status: 'delivered',
    'orderItems.product': productId
  });

  const isVerifiedPurchase = !!deliveredOrder;

  const review = await Review.create({
    user: req.user._id,
    product: productId,
    rating: parseInt(rating, 10),
    title: title || '',
    comment,
    images: images || [],
    isVerified: isVerifiedPurchase
  });

  return res.status(201).json(
    new ApiResponse(201, review, 'Review submitted successfully')
  );
});

/**
 * Get all reviews for a product
 */
const getProductReviews = asyncHandler(async (req, res) => {
  const { productId } = req.params;
  const { page = 1, limit = 10 } = req.query;

  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  const skip = (pageNum - 1) * limitNum;

  const reviews = await Review.find({ product: productId })
    .populate('user', 'name avatar')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limitNum)
    .lean();

  const total = await Review.countDocuments({ product: productId });

  return res.status(200).json(
    new ApiResponse(200, {
      reviews,
      pagination: {
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum),
        totalReviews: total
      }
    }, 'Product reviews retrieved successfully')
  );
});

/**
 * Update review
 */
const updateReview = asyncHandler(async (req, res) => {
  const { rating, title, comment, images } = req.body;

  let review = await Review.findById(req.params.id);
  if (!review) {
    throw new ApiError(404, 'Review not found');
  }

  // Check ownership
  if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    throw new ApiError(403, 'Not authorized to update this review');
  }

  review.rating = rating ? parseInt(rating, 10) : review.rating;
  review.title = title !== undefined ? title : review.title;
  review.comment = comment !== undefined ? comment : review.comment;
  review.images = images !== undefined ? images : review.images;

  await review.save(); // Save triggers the static calculateAverageRating

  return res.status(200).json(
    new ApiResponse(200, review, 'Review updated successfully')
  );
});

/**
 * Delete review
 */
const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);
  if (!review) {
    throw new ApiError(404, 'Review not found');
  }

  // Check ownership
  if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    throw new ApiError(403, 'Not authorized to delete this review');
  }

  await Review.findByIdAndDelete(req.params.id); // Triggers post findOneAndDelete

  return res.status(200).json(
    new ApiResponse(200, null, 'Review deleted successfully')
  );
});

/**
 * Vote review as helpful
 */
const voteHelpful = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);
  if (!review) {
    throw new ApiError(404, 'Review not found');
  }

  const userId = req.user._id;

  // Toggle helpful vote
  const index = review.helpful.indexOf(userId);
  if (index > -1) {
    review.helpful.splice(index, 1);
  } else {
    review.helpful.push(userId);
  }

  await review.save();

  return res.status(200).json(
    new ApiResponse(200, { helpfulCount: review.helpful.length, isHelpful: !index > -1 }, 'Helpful vote registered')
  );
});

module.exports = {
  createReview,
  getProductReviews,
  updateReview,
  deleteReview,
  voteHelpful
};
