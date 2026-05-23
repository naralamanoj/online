const Category = require('../models/Category');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

/**
 * Get all categories
 */
const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find({ isActive: true })
    .sort({ sortOrder: 1, name: 1 })
    .lean();
  
  return res.status(200).json(
    new ApiResponse(200, categories, 'Categories retrieved successfully')
  );
});

/**
 * Get category by slug
 */
const getCategoryBySlug = asyncHandler(async (req, res) => {
  const category = await Category.findOne({ slug: req.params.slug })
    .populate('parent', 'name slug')
    .populate('subcategories');
  
  if (!category) {
    throw new ApiError(404, 'Category not found');
  }

  return res.status(200).json(
    new ApiResponse(200, category, 'Category retrieved successfully')
  );
});

/**
 * Get category tree (nested hierarchy)
 */
const getCategoryTree = asyncHandler(async (req, res) => {
  // Find all top-level categories (no parent) and populate subcategories
  const tree = await Category.find({ parent: null, isActive: true })
    .sort({ sortOrder: 1, name: 1 })
    .populate({
      path: 'subcategories',
      match: { isActive: true },
      options: { sort: { sortOrder: 1, name: 1 } },
      populate: {
        path: 'subcategories',
        match: { isActive: true },
        options: { sort: { sortOrder: 1, name: 1 } }
      }
    });

  return res.status(200).json(
    new ApiResponse(200, tree, 'Category tree retrieved successfully')
  );
});

/**
 * Create category (Admin only)
 */
const createCategory = asyncHandler(async (req, res) => {
  const { name, description, image, icon, parent, sortOrder } = req.body;
  
  // Verify parent exists if provided
  if (parent) {
    const parentExists = await Category.findById(parent);
    if (!parentExists) {
      throw new ApiError(400, 'Parent category does not exist');
    }
  }

  const category = await Category.create({
    name,
    description,
    image,
    icon,
    parent: parent || null,
    sortOrder: sortOrder || 0
  });

  return res.status(201).json(
    new ApiResponse(201, category, 'Category created successfully')
  );
});

/**
 * Update category (Admin only)
 */
const updateCategory = asyncHandler(async (req, res) => {
  const { name, description, image, icon, parent, sortOrder, isActive } = req.body;

  let category = await Category.findById(req.params.id);
  if (!category) {
    throw new ApiError(404, 'Category not found');
  }

  // Prevent setting itself as parent
  if (parent && parent === req.params.id) {
    throw new ApiError(400, 'A category cannot be its own parent');
  }

  if (parent) {
    const parentExists = await Category.findById(parent);
    if (!parentExists) {
      throw new ApiError(400, 'Parent category does not exist');
    }
  }

  category = await Category.findByIdAndUpdate(
    req.params.id,
    { name, description, image, icon, parent: parent || null, sortOrder, isActive },
    { new: true, runValidators: true }
  );

  return res.status(200).json(
    new ApiResponse(200, category, 'Category updated successfully')
  );
});

/**
 * Delete category (Admin only)
 */
const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (!category) {
    throw new ApiError(404, 'Category not found');
  }

  // Check if category has subcategories before deleting, or set their parents to null
  await Category.updateMany({ parent: req.params.id }, { parent: null });
  await Category.findByIdAndDelete(req.params.id);

  return res.status(200).json(
    new ApiResponse(200, null, 'Category deleted successfully')
  );
});

module.exports = {
  getCategories,
  getCategoryBySlug,
  getCategoryTree,
  createCategory,
  updateCategory,
  deleteCategory
};
