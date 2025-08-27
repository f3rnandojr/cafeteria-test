const express = require('express');
const { 
  getAllProducts, 
  getProduct, 
  createProduct, 
  updateProduct, 
  deleteProduct 
} = require('../controllers/productController');
const { protect } = require('../middleware/auth');
const { productValidation, handleValidationErrors } = require('../middleware/validation');

const router = express.Router();

router.get('/', protect, getAllProducts);
router.get('/:id', protect, getProduct);
router.post('/', protect, productValidation, handleValidationErrors, createProduct);
router.put('/:id', protect, productValidation, handleValidationErrors, updateProduct);
router.delete('/:id', protect, deleteProduct);

module.exports = router;