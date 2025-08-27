const express = require('express');
const { login, register } = require('../controllers/authController');
const { loginValidation, handleValidationErrors } = require('../middleware/validation');

const router = express.Router();

router.post('/login', loginValidation, handleValidationErrors, login);
router.post('/register', register);

module.exports = router;