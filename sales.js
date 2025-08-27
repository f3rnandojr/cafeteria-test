const express = require('express');
const { getAllSales, createSale } = require('../controllers/saleController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/', protect, getAllSales);
router.post('/', protect, createSale);

module.exports = router;