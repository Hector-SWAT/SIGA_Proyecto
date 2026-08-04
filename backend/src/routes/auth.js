// backend/src/routes/auth.js
const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const {
    register,
    login,
    getProfile,
    changePassword
} = require('../controllers/auth.controller');

// Rutas públicas
router.post('/register', register);
router.post('/login', login);

// Rutas protegidas
router.get('/profile', verifyToken, getProfile);
router.put('/change-password', verifyToken, changePassword);

module.exports = router;