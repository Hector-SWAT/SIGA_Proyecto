// backend/src/routes/registroCampo.js
const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const registroCampoController = require('../controllers/registroCampoController');

// Rutas protegidas
router.post('/', verifyToken, registroCampoController.registrarCampo);
router.get('/', verifyToken, registroCampoController.getRegistrosCampo);
router.get('/:id', verifyToken, registroCampoController.getRegistroCampoById);
router.put('/:id', verifyToken, registroCampoController.updateRegistroCampo);
router.delete('/:id', verifyToken, registroCampoController.deleteRegistroCampo);

module.exports = router;