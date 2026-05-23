const Product = require('../models/Product');
const ApiError = require('../utils/ApiError');

/**
 * Get products list with filters, sorting, and pagination
 */
const queryProducts = async (queryParams) => {
  const {
    page = 1,
    limit = 12,
    sort,
    category,
    brand,
    minPrice,
    maxPrice,
    rating,
    search,
    inStock
  } = queryParams;

  const filter = {};

  // Apply filters
  if (category) {
    filter.category = category;
  }

  if (brand) {
    filter.brand = { $regex: brand, $options: 'i' };
  }

  // Price range filter
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  // Minimum rating filter
  if (rating) {
    filter['ratings.average'] = { $gte: Number(rating) };
  }

  // Stock availability filter
  if (inStock === 'true') {
    filter.stock = { $gt: 0 };
  }

  // Text search filter
  if (search) {
    filter.$text = { $search: search };
  }

  // Query database
  const query = Product.find(filter);

  // Sorting
  if (sort) {
    if (sort === 'price-asc') query.sort({ price: 1 });
    else if (sort === 'price-desc') query.sort({ price: -1 });
    else if (sort === 'rating') query.sort({ 'ratings.average': -1 });
    else if (sort === 'newest') query.sort({ createdAt: -1 });
    else if (sort === 'sold') query.sort({ sold: -1 });
  } else {
    // Default sort: newest
    query.sort({ createdAt: -1 });
  }

  // Pagination
  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  const skip = (pageNum - 1) * limitNum;

  query.skip(skip).limit(limitNum);

  // Execute query (lean for performance)
  const products = await query.populate('category', 'name slug').lean();
  const total = await Product.countDocuments(filter);

  return {
    products,
    pagination: {
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum),
      totalProducts: total,
    }
  };
};

const getProductBySlug = async (slug) => {
  const product = await Product.findOne({ slug })
    .populate('category', 'name slug')
    .populate('seller', 'name email');

  if (!product) {
    throw new ApiError(404, 'Product not found');
  }

  return product;
};

/**
 * Get product by ID
 */
const getProductById = async (id) => {
  const product = await Product.findById(id)
    .populate('category', 'name slug');
  if (!product) {
    throw new ApiError(404, 'Product not found');
  }
  return product;
};

/**
 * Create a new product
 */
const createProduct = async (productData, sellerId) => {
  const product = await Product.create({
    ...productData,
    seller: sellerId
  });
  return product;
};

/**
 * Update an existing product
 */
const updateProduct = async (id, productData, sellerId) => {
  let product = await Product.findById(id);
  if (!product) {
    throw new ApiError(404, 'Product not found');
  }

  // Verify seller is updating own product OR admin is updating
  // Note: sellerId should check if user is admin as well

  product = await Product.findByIdAndUpdate(id, productData, {
    new: true,
    runValidators: true
  });

  return product;
};

/**
 * Delete product
 */
const deleteProduct = async (id) => {
  const product = await Product.findById(id);
  if (!product) {
    throw new ApiError(404, 'Product not found');
  }

  await Product.findByIdAndDelete(id);
  return product;
};

/**
 * Get related products (same category, excluding current product)
 */
const getRelatedProducts = async (productId, categoryId, limit = 4) => {
  const related = await Product.find({
    category: categoryId,
    _id: { $ne: productId }
  })
    .limit(limit)
    .populate('category', 'name slug')
    .lean();

  return related;
};

module.exports = {
  queryProducts,
  getProductBySlug,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getRelatedProducts
};
