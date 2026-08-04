// backend/src/routes/dashboard.js
const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const { pool } = require('../config/database');

// GET /api/dashboard/resumen
router.get('/resumen', verifyToken, async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT 
                (SELECT COUNT(*) FROM productores WHERE activo = true) as total_productores,
                (SELECT COUNT(*) FROM invernaderos WHERE estado = 'activo') as invernaderos_activos,
                (SELECT COUNT(*) FROM ciclos_produccion WHERE estado = 'activo') as cultivos_activos,
                (SELECT COALESCE(SUM(cantidad), 0) FROM produccion 
                 WHERE fecha_cosecha >= date_trunc('month', CURRENT_DATE)) as produccion_mes,
                (SELECT COALESCE(SUM(cantidad * precio_venta), 0) FROM produccion 
                 WHERE fecha_cosecha >= date_trunc('month', CURRENT_DATE)) as ingreso_mes,
                (SELECT COALESCE(SUM(monto), 0) FROM costos 
                 WHERE fecha >= date_trunc('month', CURRENT_DATE)) as costo_mes,
                (SELECT COUNT(*) FROM registros_semanales 
                 WHERE estado_general IN ('amarillo', 'rojo') 
                 AND fecha_registro >= date_trunc('month', CURRENT_DATE)) as alertas_activas
        `);
        res.json(result.rows[0]);
    } catch (error) {
        console.error('Error en dashboard resumen:', error);
        res.status(500).json({ error: 'Error al obtener resumen' });
    }
});

// GET /api/dashboard/produccion-por-cultivo
router.get('/produccion-por-cultivo', verifyToken, async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT 
                c.nombre as cultivo,
                COALESCE(SUM(p.cantidad), 0) as total_kg,
                COUNT(p.id) as num_cosechas,
                ROUND(AVG(p.precio_venta), 2) as precio_promedio
            FROM cultivos c
            LEFT JOIN ciclos_produccion cp ON c.id = cp.cultivo_id
            LEFT JOIN produccion p ON cp.id = p.ciclo_id 
                AND p.fecha_cosecha >= date_trunc('month', CURRENT_DATE)
            WHERE c.activo = true
            GROUP BY c.nombre
            ORDER BY total_kg DESC
        `);
        res.json(result.rows);
    } catch (error) {
        console.error('Error en producción por cultivo:', error);
        res.status(500).json({ error: 'Error al obtener producción por cultivo' });
    }
});

// GET /api/dashboard/alertas
router.get('/alertas', verifyToken, async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT * FROM vw_alertas_activas
            LIMIT 10
        `);
        res.json(result.rows);
    } catch (error) {
        console.error('Error en alertas:', error);
        res.status(500).json({ error: 'Error al obtener alertas' });
    }
});

// GET /api/dashboard/ciclos-activos
router.get('/ciclos-activos', verifyToken, async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT * FROM vw_ciclos_activos
        `);
        res.json(result.rows);
    } catch (error) {
        console.error('Error en ciclos activos:', error);
        res.status(500).json({ error: 'Error al obtener ciclos activos' });
    }
});

// GET /api/dashboard/proximas-aplicaciones
router.get('/proximas-aplicaciones', verifyToken, async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT 
                a.*,
                c.nombre as cultivo,
                i.nombre as invernadero
            FROM aplicaciones a
            JOIN ciclos_produccion cp ON a.ciclo_id = cp.id
            JOIN cultivos c ON cp.cultivo_id = c.id
            JOIN invernaderos i ON cp.invernadero_id = i.id
            WHERE a.realizado = false
                AND a.fecha_programada >= CURRENT_DATE
                AND a.fecha_programada <= CURRENT_DATE + INTERVAL '7 days'
            ORDER BY a.fecha_programada ASC
            LIMIT 5
        `);
        res.json(result.rows);
    } catch (error) {
        console.error('Error en próximas aplicaciones:', error);
        res.status(500).json({ error: 'Error al obtener próximas aplicaciones' });
    }
});

module.exports = router;