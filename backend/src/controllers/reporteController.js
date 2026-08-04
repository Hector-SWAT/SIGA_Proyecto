// backend/src/controllers/reporte.controller.js
const { pool } = require('../config/database');
const pdfService = require('../services/pdfService');

// Generar reporte de producción en PDF
const getReporteProduccion = async (req, res) => {
    try {
        const { cultivo, fecha_inicio, fecha_fin } = req.query;

        let query = `
            SELECT 
                c.nombre as cultivo,
                c.variedad,
                SUM(p.cantidad) as total_kg,
                COUNT(p.id) as num_cosechas,
                ROUND(AVG(p.precio_venta), 2) as precio_promedio,
                SUM(p.cantidad * p.precio_venta) as ingreso_total
            FROM produccion p
            JOIN ciclos_produccion cp ON p.ciclo_id = cp.id
            JOIN cultivos c ON cp.cultivo_id = c.id
            WHERE 1=1
        `;
        const params = [];
        let paramIndex = 1;

        if (cultivo) {
            query += ` AND c.nombre = $${paramIndex}`;
            params.push(cultivo);
            paramIndex++;
        }

        if (fecha_inicio) {
            query += ` AND p.fecha_cosecha >= $${paramIndex}`;
            params.push(fecha_inicio);
            paramIndex++;
        }

        if (fecha_fin) {
            query += ` AND p.fecha_cosecha <= $${paramIndex}`;
            params.push(fecha_fin);
            paramIndex++;
        }

        query += ` GROUP BY c.nombre, c.variedad ORDER BY total_kg DESC`;

        const result = await pool.query(query, params);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'No hay datos para generar el reporte' });
        }

        const pdfBuffer = await pdfService.generarReporteProduccion(result.rows, {
            cultivo,
            fecha_inicio,
            fecha_fin
        });

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename=reporte_produccion.pdf');
        res.send(pdfBuffer);
    } catch (error) {
        console.error('Error en reporte de producción:', error);
        res.status(500).json({ error: 'Error al generar reporte' });
    }
};

// Generar reporte de aplicaciones en PDF
const getReporteAplicaciones = async (req, res) => {
    try {
        const { cultivo, fecha_inicio, fecha_fin } = req.query;

        let query = `
            SELECT 
                a.*,
                c.nombre as cultivo_nombre,
                cp.nombre as ciclo_nombre,
                i.nombre as invernadero_nombre
            FROM aplicaciones a
            JOIN ciclos_produccion cp ON a.ciclo_id = cp.id
            JOIN cultivos c ON cp.cultivo_id = c.id
            JOIN invernaderos i ON cp.invernadero_id = i.id
            WHERE 1=1
        `;
        const params = [];
        let paramIndex = 1;

        if (cultivo) {
            query += ` AND c.nombre = $${paramIndex}`;
            params.push(cultivo);
            paramIndex++;
        }

        if (fecha_inicio) {
            query += ` AND a.fecha_aplicacion >= $${paramIndex}`;
            params.push(fecha_inicio);
            paramIndex++;
        }

        if (fecha_fin) {
            query += ` AND a.fecha_aplicacion <= $${paramIndex}`;
            params.push(fecha_fin);
            paramIndex++;
        }

        query += ` ORDER BY a.fecha_aplicacion DESC`;

        const result = await pool.query(query, params);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'No hay datos para generar el reporte' });
        }

        const pdfBuffer = await pdfService.generarReporteAplicaciones(result.rows, {
            cultivo,
            fecha_inicio,
            fecha_fin
        });

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename=reporte_aplicaciones.pdf');
        res.send(pdfBuffer);
    } catch (error) {
        console.error('Error en reporte de aplicaciones:', error);
        res.status(500).json({ error: 'Error al generar reporte' });
    }
};

// Generar reporte financiero en PDF
const getReporteFinanciero = async (req, res) => {
    try {
        const { cultivo } = req.query;

        let query = `
            SELECT 
                c.nombre as cultivo,
                COALESCE(SUM(p.cantidad * p.precio_venta), 0) as ingreso_total,
                COALESCE(SUM(cs.monto), 0) as costo_total,
                COALESCE(SUM(p.cantidad * p.precio_venta), 0) - COALESCE(SUM(cs.monto), 0) as utilidad,
                CASE 
                    WHEN COALESCE(SUM(cs.monto), 0) = 0 THEN 0
                    ELSE ROUND(((COALESCE(SUM(p.cantidad * p.precio_venta), 0) - COALESCE(SUM(cs.monto), 0)) / NULLIF(SUM(cs.monto), 0)) * 100, 2)
                END as rentabilidad
            FROM ciclos_produccion cp
            JOIN cultivos c ON cp.cultivo_id = c.id
            LEFT JOIN produccion p ON cp.id = p.ciclo_id
            LEFT JOIN costos cs ON cp.id = cs.ciclo_id
            WHERE cp.estado IN ('finalizado', 'activo')
        `;

        if (cultivo) {
            query += ` AND c.nombre = '${cultivo}'`;
        }

        query += ` GROUP BY c.nombre ORDER BY utilidad DESC`;

        const result = await pool.query(query);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'No hay datos financieros para generar el reporte' });
        }

        const pdfBuffer = await pdfService.generarReporteFinanciero(result.rows);

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename=reporte_financiero.pdf');
        res.send(pdfBuffer);
    } catch (error) {
        console.error('Error en reporte financiero:', error);
        res.status(500).json({ error: 'Error al generar reporte' });
    }
};

// Generar reporte de alertas en PDF
const getReporteAlertas = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT * FROM vw_alertas_activas
            ORDER BY tipo_alerta DESC, fecha_registro DESC
        `);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'No hay alertas para generar el reporte' });
        }

        const pdfBuffer = await pdfService.generarReporteAlertas(result.rows);

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename=reporte_alertas.pdf');
        res.send(pdfBuffer);
    } catch (error) {
        console.error('Error en reporte de alertas:', error);
        res.status(500).json({ error: 'Error al generar reporte' });
    }
};

module.exports = {
    getReporteProduccion,
    getReporteAplicaciones,
    getReporteFinanciero,
    getReporteAlertas
};