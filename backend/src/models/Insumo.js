// backend/src/models/Insumo.js
const { pool } = require('../config/database');

class Insumo {
    static async findAll(activo = null) {
        let query = 'SELECT * FROM insumos';
        const params = [];

        if (activo !== null) {
            query += ' WHERE activo = $1';
            params.push(activo);
        }

        query += ' ORDER BY nombre';
        const result = await pool.query(query, params);
        return result.rows;
    }

    static async findById(id) {
        const result = await pool.query(
            'SELECT * FROM insumos WHERE id = $1',
            [id]
        );
        return result.rows[0];
    }

    static async create(data) {
        const { 
            nombre, tipo, ingrediente_activo, unidad_medida, costo_unitario,
            stock_actual, stock_minimo, proveedor, fecha_caducidad, ubicacion, notas 
        } = data;

        const result = await pool.query(
            `INSERT INTO insumos 
             (nombre, tipo, ingrediente_activo, unidad_medida, costo_unitario,
              stock_actual, stock_minimo, proveedor, fecha_caducidad, ubicacion, notas) 
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) 
             RETURNING *`,
            [nombre, tipo, ingrediente_activo, unidad_medida, costo_unitario,
             stock_actual, stock_minimo, proveedor, fecha_caducidad, ubicacion, notas]
        );
        return result.rows[0];
    }

    static async update(id, data) {
        const { 
            nombre, tipo, ingrediente_activo, unidad_medida, costo_unitario,
            stock_actual, stock_minimo, proveedor, fecha_caducidad, ubicacion, notas, activo 
        } = data;

        const result = await pool.query(
            `UPDATE insumos 
             SET nombre = $1, tipo = $2, ingrediente_activo = $3, unidad_medida = $4, 
                 costo_unitario = $5, stock_actual = $6, stock_minimo = $7, 
                 proveedor = $8, fecha_caducidad = $9, ubicacion = $10, notas = $11, 
                 activo = $12, updated_at = CURRENT_TIMESTAMP
             WHERE id = $13 
             RETURNING *`,
            [nombre, tipo, ingrediente_activo, unidad_medida, costo_unitario,
             stock_actual, stock_minimo, proveedor, fecha_caducidad, ubicacion, notas, activo, id]
        );
        return result.rows[0];
    }

    static async delete(id) {
        const result = await pool.query(
            'UPDATE insumos SET activo = false WHERE id = $1 RETURNING id',
            [id]
        );
        return result.rows[0];
    }

    static async actualizarStock(id, cantidad) {
        const result = await pool.query(
            `UPDATE insumos 
             SET stock_actual = stock_actual + $1, updated_at = CURRENT_TIMESTAMP
             WHERE id = $2 
             RETURNING *`,
            [cantidad, id]
        );
        return result.rows[0];
    }
}

module.exports = Insumo;