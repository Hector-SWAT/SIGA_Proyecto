// backend/src/routes/reportes.js
const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const {
    getReporteProduccion,
    getReporteAplicaciones,
    getReporteFinanciero,
    getReporteAlertas
} = require('../controllers/reporte.controller');

router.get('/produccion', verifyToken, getReporteProduccion);
router.get('/aplicaciones', verifyToken, getReporteAplicaciones);
router.get('/financiero', verifyToken, getReporteFinanciero);
router.get('/alertas', verifyToken, getReporteAlertas);

module.exports = router;