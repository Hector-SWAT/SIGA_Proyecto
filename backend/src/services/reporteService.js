// backend/src/services/reporteService.js
const { pool } = require('../config/database');
const pdfService = require('./pdfService');
const emailService = require('./emailService');

// Generar reporte completo
const generarReporteCompleto = async (tipo, filtros = {}) => {
    try {
        let data = [];
        let nombreReporte = '';

        if (tipo === 'produccion') {
            const result = await pool.query(`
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
                WHERE p.fecha_cosecha >= date_trunc('month', CURRENT_DATE)
                GROUP BY c.nombre, c.variedad
                ORDER BY total_kg DESC
            `);
            data = result.rows;
            nombreReporte = 'reporte_produccion_mensual';
        } else if (tipo === 'aplicaciones') {
            const result = await pool.query(`
                SELECT 
                    a.*,
                    c.nombre as cultivo_nombre,
                    cp.nombre as ciclo_nombre,
                    i.nombre as invernadero_nombre
                FROM aplicaciones a
                JOIN ciclos_produccion cp ON a.ciclo_id = cp.id
                JOIN cultivos c ON cp.cultivo_id = c.id
                JOIN invernaderos i ON cp.invernadero_id = i.id
                WHERE a.fecha_aplicacion >= date_trunc('month', CURRENT_DATE)
                ORDER BY a.fecha_aplicacion DESC
            `);
            data = result.rows;
            nombreReporte = 'reporte_aplicaciones_mensual';
        }

        return {
            data,
            nombreReporte
        };
    } catch (error) {
        console.error('Error al generar reporte:', error);
        throw error;
    }
};

// Enviar reporte por email
const enviarReporteEmail = async (email, tipo, filtros = {}) => {
    try {
        const { data, nombreReporte } = await generarReporteCompleto(tipo, filtros);
        
        let pdfBuffer;
        if (tipo === 'produccion') {
            pdfBuffer = await pdfService.generarReporteProduccion(data, filtros);
        } else if (tipo === 'aplicaciones') {
            pdfBuffer = await pdfService.generarReporteAplicaciones(data, filtros);
        }

        await emailService.enviarReporte(email, pdfBuffer, nombreReporte);

        return {
            success: true,
            message: 'Reporte enviado exitosamente'
        };
    } catch (error) {
        console.error('Error al enviar reporte:', error);
        throw error;
    }
};

module.exports = {
    generarReporteCompleto,
    enviarReporteEmail
};