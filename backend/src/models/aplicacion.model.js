// backend/src/models/aplicacion.model.js
const { pool } = require('../config/database');

class Aplicacion {
    // Obtener todas las aplicaciones
    static async findAll(ciclo_id = null) {
        let query = `
            SELECT a.*, 
                   c.nombre as cultivo_nombre,
                   cp.nombre as ciclo_nombre,
                   i.nombre as invernadero_nombre,
                   u.nombre as realizado_por_nombre
            FROM aplicaciones a
            LEFT JOIN ciclos_produccion cp ON a.ciclo_id = cp.id
            LEFT JOIN cultivos c ON cp.cultivo_id = c.id
            LEFT JOIN invernaderos i ON cp.invernadero_id = i.id
            LEFT JOIN usuarios u ON a.realizado_por = u.id
        `;
        const params = [];

        if (ciclo_id) {
            query += ' WHERE a.ciclo_id = $1';
            params.push(ciclo_id);
        }

        query += ' ORDER BY a.fecha_aplicacion DESC';
        const result = await pool.query(query, params);
        return result.rows;
    }

    // Obtener aplicación por ID
    static async findById(id) {
        const result = await pool.query(
            `SELECT a.*, 
                    c.nombre as cultivo_nombre,
                    cp.nombre as ciclo_nombre,
                    u.nombre as realizado_por_nombre
             FROM aplicaciones a
             LEFT JOIN ciclos_produccion cp ON a.ciclo_id = cp.id
             LEFT JOIN cultivos c ON cp.cultivo_id = c.id
             LEFT JOIN usuarios u ON a.realizado_por = u.id
             WHERE a.id = $1`,
            [id]
        );
        return result.rows[0];
    }

    // Obtener aplicaciones pendientes
    static async findPendientes() {
        const result = await pool.query(`
            SELECT a.*, 
                   c.nombre as cultivo_nombre,
                   cp.nombre as ciclo_nombre,
                   i.nombre as invernadero_nombre
            FROM aplicaciones a
            JOIN ciclos_produccion cp ON a.ciclo_id = cp.id
            JOIN cultivos c ON cp.cultivo_id = c.id
            JOIN invernaderos i ON cp.invernadero_id = i.id
            WHERE a.realizado = false 
                AND a.fecha_programada >= CURRENT_DATE
            ORDER BY a.fecha_programada ASC
        `);
        return result.rows;
    }

    // Crear aplicación
    static async create({ 
        ciclo_id, fecha_aplicacion, fecha_programada, producto_comercial, 
        ingrediente_activo, funcion, problema_erradicar, dosis, metodo_aplicacion,
        volumen_agua_l, costo_insumo, mano_obra_horas, costo_mano_obra, 
        costo_total, observaciones 
    }) {
        const result = await pool.query(
            `INSERT INTO aplicaciones 
             (ciclo_id, fecha_aplicacion, fecha_programada, producto_comercial, 
              ingrediente_activo, funcion, problema_erradicar, dosis, metodo_aplicacion,
              volumen_agua_l, costo_insumo, mano_obra_horas, costo_mano_obra, 
              costo_total, observaciones) 
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15) 
             RETURNING *`,
            [ciclo_id, fecha_aplicacion, fecha_programada, producto_comercial, 
             ingrediente_activo, funcion, problema_erradicar, dosis, metodo_aplicacion,
             volumen_agua_l, costo_insumo, mano_obra_horas, costo_mano_obra, 
             costo_total, observaciones]
        );
        return result.rows[0];
    }

    // Marcar como realizada
    static async marcarRealizada(id, fecha_realizacion, realizado_por) {
        const result = await pool.query(
            `UPDATE aplicaciones 
             SET realizado = true, 
                 fecha_realizacion = $1, 
                 realizado_por = $2,
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $3 
             RETURNING *`,
            [fecha_realizacion || new Date(), realizado_por, id]
        );
        return result.rows[0];
    }

    // Actualizar aplicación
    static async update(id, { 
        fecha_aplicacion, fecha_programada, producto_comercial, 
        ingrediente_activo, funcion, problema_erradicar, dosis, metodo_aplicacion,
        volumen_agua_l, costo_insumo, mano_obra_horas, costo_mano_obra, 
        costo_total, observaciones 
    }) {
        const result = await pool.query(
            `UPDATE aplicaciones 
             SET fecha_aplicacion = $1, fecha_programada = $2, producto_comercial = $3, 
                 ingrediente_activo = $4, funcion = $5, problema_erradicar = $6, 
                 dosis = $7, metodo_aplicacion = $8, volumen_agua_l = $9, 
                 costo_insumo = $10, mano_obra_horas = $11, costo_mano_obra = $12, 
                 costo_total = $13, observaciones = $14, updated_at = CURRENT_TIMESTAMP
             WHERE id = $15 
             RETURNING *`,
            [fecha_aplicacion, fecha_programada, producto_comercial, 
             ingrediente_activo, funcion, problema_erradicar, dosis, metodo_aplicacion,
             volumen_agua_l, costo_insumo, mano_obra_horas, costo_mano_obra, 
             costo_total, observaciones, id]
        );
        return result.rows[0];
    }

    // Eliminar aplicación
    static async delete(id) {
        const result = await pool.query(
            `DELETE FROM aplicaciones WHERE id = $1 RETURNING id`,
            [id]
        );
        return result.rows[0];
    }

    // Obtener estadísticas
    static async getStats() {
        const result = await pool.query(`
            SELECT 
                COUNT(*) as total,
                COUNT(CASE WHEN realizado = true THEN 1 END) as realizadas,
                COUNT(CASE WHEN realizado = false THEN 1 END) as pendientes,
                ROUND(AVG(costo_total), 2) as costo_promedio
            FROM aplicaciones
        `);
        return result.rows[0];
    }
}

module.exports = Aplicacion;