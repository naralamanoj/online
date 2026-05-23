const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { protect, restrictTo } = require('../middleware/auth');
const { createProductRules, updateProductRules } = require('../validators/productValidator');
const validate = require('../middleware/validate');

// Public routes
router.get('/', productController.getProducts);
router.get('/related/:productId/:categoryId', productController.getRelatedProducts);
router.get('/id/:id', productController.getProductById);
router.get('/:slug', productController.getProductBySlug);

// Seller/Admin protected routes
router.post(
  '/',
  protect,
  restrictTo('seller', 'admin'),
  createProductRules,
  validate,
  productController.createProduct
);

router.put(
  '/:id',
  protect,
  restrictTo('seller', 'admin'),
  updateProductRules,
  validate,
  productController.updateProduct
);

router.delete(
  '/:id',
  protect,
  restrictTo('seller', 'admin'),
  productController.deleteProduct
);

module.exports = router;
