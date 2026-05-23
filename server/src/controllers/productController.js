const productService = require('../services/productService');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

/**
 * Get all products
 */
const getProducts = asyncHandler(async (req, res) => {
  const result = await productService.queryProducts(req.query);
  return res.status(200).json(
    new ApiResponse(200, result, 'Products retrieved successfully')
  );
});

const getProductBySlug = asyncHandler(async (req, res) => {
  const product = await productService.getProductBySlug(req.params.slug);
  return res.status(200).json(
    new ApiResponse(200, product, 'Product details retrieved successfully')
  );
});

/**
 * Get product by ID
 */
const getProductById = asyncHandler(async (req, res) => {
  const product = await productService.getProductById(req.params.id);
  return res.status(200).json(
    new ApiResponse(200, product, 'Product details retrieved successfully')
  );
});

/**
 * Create product
 */
const createProduct = asyncHandler(async (req, res) => {
  const product = await productService.createProduct(req.body, req.user._id);
  return res.status(201).json(
    new ApiResponse(201, product, 'Product created successfully')
  );
});

/**
 * Update product
 */
const updateProduct = asyncHandler(async (req, res) => {
  const product = await productService.updateProduct(req.params.id, req.body, req.user._id);
  return res.status(200).json(
    new ApiResponse(200, product, 'Product updated successfully')
  );
});

/**
 * Delete product
 */
const deleteProduct = asyncHandler(async (req, res) => {
  await productService.deleteProduct(req.params.id);
  return res.status(200).json(
    new ApiResponse(200, null, 'Product deleted successfully')
  );
});

/**
 * Get related products
 */
const getRelatedProducts = asyncHandler(async (req, res) => {
  const { productId, categoryId } = req.params;
  const limit = req.query.limit ? parseInt(req.query.limit, 10) : 4;

  const related = await productService.getRelatedProducts(productId, categoryId, limit);
  return res.status(200).json(
    new ApiResponse(200, related, 'Related products retrieved successfully')
  );
});

module.exports = {
  getProducts,
  getProductBySlug,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getRelatedProducts
};
