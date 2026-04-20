const express = require('express');
const router = express.Router();

const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { productValidation } = require('../validators/productValidator');

// Public routes
router.get('/', getProducts);
router.get('/:id', getProductById);

// Protected routes (requires login)
router.post('/', protect, productValidation, validate, createProduct);
router.put('/:id', protect, productValidation, validate, updateProduct);
router.delete('/:id', protect, deleteProduct);

module.exports = router;
