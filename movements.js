const express = require('express');
const { getAllMovements, createMovement } = require('../controllers/movementController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/', protect, getAllMovements);
router.post('/', protect, createMovement);

module.exports = router;