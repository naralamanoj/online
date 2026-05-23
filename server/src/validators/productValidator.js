const { body } = require('express-validator');

/**
 * Validation rules for creating a product
 */
const createProductRules = [
  body('name')
    .notEmpty()
    .withMessage('Product name is required')
    .isLength({ max: 100 })
    .withMessage('Product name cannot exceed 100 characters')
    .trim(),
  body('description')
    .notEmpty()
    .withMessage('Product description is required')
    .trim(),
  body('brand')
    .notEmpty()
    .withMessage('Brand is required')
    .trim(),
  body('price')
    .notEmpty()
    .withMessage('Price is required')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('category')
    .notEmpty()
    .withMessage('Category ID is required')
    .isMongoId()
    .withMessage('Invalid Category ID format'),
  body('stock')
    .notEmpty()
    .withMessage('Stock level is required')
    .isInt({ min: 0 })
    .withMessage('Stock must be an integer and cannot be negative'),
  body('sku')
    .notEmpty()
    .withMessage('SKU is required')
    .trim()
];

/**
 * Validation rules for updating a product
 */
const updateProductRules = [
  body('name')
    .optional()
    .isLength({ max: 100 })
    .withMessage('Product name cannot exceed 100 characters')
    .trim(),
  body('description')
    .optional()
    .trim(),
  body('brand')
    .optional()
    .trim(),
  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('category')
    .optional()
    .isMongoId()
    .withMessage('Invalid Category ID format'),
  body('stock')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Stock must be an integer and cannot be negative'),
  body('sku')
    .optional()
    .trim()
];

module.exports = {
  createProductRules,
  updateProductRules
};
