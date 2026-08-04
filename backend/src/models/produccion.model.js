// backend/src/models/produccion.model.js
const { pool } = require('../config/database');

class Produccion {
    // Obtener todas las cosechas
    static async findAll(ciclo_id = null) {
        let query = `
            SELECT p.*, 
                   c.nombre as cultivo_nombre,
                   cp.nombre as ciclo_nombre,
                   i.nombre as invernadero_nombre
            FROM produccion p
            LEFT JOIN ciclos_produccion cp ON p.ciclo_id = cp.id
            LEFT JOIN cultivos c ON cp.cultivo_id = c.id
            LEFT JOIN invernaderos i ON cp.invernadero_id = i.id
        `;
        const params = [];

        if (ciclo_id) {
            query += ' WHERE p.ciclo_id = $1';
            params.push(ciclo_id);
        }

        query += ' ORDER BY p.fecha_cosecha DESC';
        const result = await pool.query(query, params);
        return result.rows;
    }

    // Obtener producción por ID
    static async findById(id) {
        const result = await pool.query(
            `SELECT p.*, 
                    c.nombre as cultivo_nombre,
                    cp.nombre as ciclo_nombre
             FROM produccion p
             LEFT JOIN ciclos_produccion cp ON p.ciclo_id = cp.id
             LEFT JOIN cultivos c ON cp.cultivo_id = c.id
             WHERE p.id = $1`,
            [id]
        );
        return result.rows[0];
    }

    // Registrar cosecha
    static async create({ 
        ciclo_id, fecha_cosecha, cantidad, unidad_medida, 
        calidad, precio_venta, destino, cliente, observaciones, registrado_por 
    }) {
        const result = await pool.query(
            `INSERT INTO produccion 
             (ciclo_id, fecha_cosecha, cantidad, unidad_medida, 
              calidad, precio_venta, destino, cliente, observaciones, registrado_por) 
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) 
             RETURNING *`,
            [ciclo_id, fecha_cosecha, cantidad, unidad_medida || 'kg', 
             calidad || 'primera', precio_venta, destino || 'venta', cliente, observaciones, registrado_por]
        );
        return result.rows[0];
    }

    // Actualizar cosecha
    static async update(id, { 
        fecha_cosecha, cantidad, unidad_medida, calidad, 
        precio_venta, destino, cliente, observaciones 
    }) {
        const result = await pool.query(
            `UPDATE produccion 
             SET fecha_cosecha = $1, cantidad = $2, unidad_medida = $3, calidad = $4, 
                 precio_venta = $5, destino = $6, cliente = $7, observaciones = $8,
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $9 
             RETURNING *`,
            [fecha_cosecha, cantidad, unidad_medida, calidad, 
             precio_venta, destino, cliente, observaciones, id]
        );
        return result.rows[0];
    }

    // Eliminar cosecha
    static async delete(id) {
        const result = await pool.query(
            `DELETE FROM produccion WHERE id = $1 RETURNING id`,
            [id]
        );
        return result.rows[0];
    }

    // Obtener producción por período
    static async getByPeriod(fecha_inicio, fecha_fin, cultivo_id = null) {
        let query = `
            SELECT p.*, 
                   c.nombre as cultivo_nombre,
                   cp.nombre as ciclo_nombre
            FROM produccion p
            JOIN ciclos_produccion cp ON p.ciclo_id = cp.id
            JOIN cultivos c ON cp.cultivo_id = c.id
            WHERE p.fecha_cosecha BETWEEN $1 AND $2
        `;
        const params = [fecha_inicio, fecha_fin];

        if (cultivo_id) {
            query += ' AND cp.cultivo_id = $3';
            params.push(cultivo_id);
        }

        query += ' ORDER BY p.fecha_cosecha DESC';
        const result = await pool.query(query, params);
        return result.rows;
    }

    // Obtener resumen por cultivo
    static async getResumenPorCultivo(fecha_inicio, fecha_fin) {
        const result = await pool.query(`
            SELECT 
                c.nombre as cultivo,
                COUNT(p.id) as num_cosechas,
                SUM(p.cantidad) as total_kg,
                ROUND(AVG(p.precio_venta), 2) as precio_promedio,
                SUM(p.cantidad * p.precio_venta) as ingreso_total
            FROM produccion p
            JOIN ciclos_produccion cp ON p.ciclo_id = cp.id
            JOIN cultivos c ON cp.cultivo_id = c.id
            WHERE p.fecha_cosecha BETWEEN $1 AND $2
            GROUP BY c.nombre
            ORDER BY total_kg DESC
        `, [fecha_inicio, fecha_fin]);
        return result.rows;
    }

    // Obtener estadísticas
    static async getStats() {
        const result = await pool.query(`
            SELECT 
                COUNT(*) as total_cosechas,
                SUM(cantidad) as total_kg,
                ROUND(AVG(cantidad), 2) as promedio_cosecha,
                COUNT(DISTINCT ciclo_id) as ciclos_activos,
                SUM(cantidad * precio_venta) as ingreso_total
            FROM produccion
            WHERE fecha_cosecha >= date_trunc('month', CURRENT_DATE)
        `);
        return result.rows[0];
    }
}

module.exports = Produccion;