const express = require('express');
const { 
  getAllAccounts, 
  updateAccountStatus, 
  bulkUpdateAccounts 
} = require('../controllers/accountController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/', protect, getAllAccounts);
router.put('/:id', protect, updateAccountStatus);
router.put('/', protect, bulkUpdateAccounts);

module.exports = router;