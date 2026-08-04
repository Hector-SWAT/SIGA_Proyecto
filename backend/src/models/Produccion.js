// backend/src/models/Produccion.js
const { pool } = require('../config/database');

class Produccion {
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

    static async create(data) {
        const { 
            ciclo_id, fecha_cosecha, cantidad, unidad_medida, 
            calidad, precio_venta, destino, cliente, observaciones, registrado_por 
        } = data;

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

    static async update(id, data) {
        const { 
            fecha_cosecha, cantidad, unidad_medida, calidad, 
            precio_venta, destino, cliente, observaciones 
        } = data;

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

    static async delete(id) {
        const result = await pool.query(
            'DELETE FROM produccion WHERE id = $1 RETURNING id',
            [id]
        );
        return result.rows[0];
    }
}

module.exports = Produccion;