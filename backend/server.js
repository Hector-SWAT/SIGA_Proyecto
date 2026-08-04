// backend/server.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Importar rutas
const authRoutes = require('./src/routes/auth');
const dashboardRoutes = require('./src/routes/dashboard');
const cultivoRoutes = require('./src/routes/cultivos');
const aplicacionRoutes = require('./src/routes/aplicaciones');
const produccionRoutes = require('./src/routes/produccion');
const reporteRoutes = require('./src/routes/reportes');
const registroRoutes = require('./src/routes/registro');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ============================================================
// 1. MIDDLEWARE
// ============================================================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ============================================================
// 2. RUTAS
// ============================================================
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/cultivos', cultivoRoutes);
app.use('/api/aplicaciones', aplicacionRoutes);
app.use('/api/produccion', produccionRoutes);
app.use('/api/reportes', reporteRoutes);
app.use('/api/registro', registroRoutes);

// ============================================================
// 3. RUTA DE PRUEBA
// ============================================================
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'SIGA API funcionando correctamente',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// ============================================================
// 4. MANEJO DE ERRORES
// ============================================================
app.use((err, req, res, next) => {
    console.error('❌ Error:', err.stack);
    res.status(500).json({
        error: 'Error interno del servidor',
        message: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// ============================================================
// 5. INICIAR SERVIDOR
// ============================================================
app.listen(PORT, () => {
    console.log(`🚀 Servidor SIGA corriendo en http://localhost:${PORT}`);
    console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
});
