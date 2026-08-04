// backend/src/models/Costo.js
const { pool } = require('../config/database');

class Costo {
    static async findAll(ciclo_id = null) {
        let query = 'SELECT * FROM costos';
        const params = [];

        if (ciclo_id) {
            query += ' WHERE ciclo_id = $1';
            params.push(ciclo_id);
        }

        query += ' ORDER BY fecha DESC';
        const result = await pool.query(query, params);
        return result.rows;
    }

    static async findById(id) {
        const result = await pool.query(
            'SELECT * FROM costos WHERE id = $1',
            [id]
        );
        return result.rows[0];
    }

    static async create(data) {
        const { ciclo_id, concepto, categoria, monto, fecha, observaciones } = data;
        const result = await pool.query(
            `INSERT INTO costos (ciclo_id, concepto, categoria, monto, fecha, observaciones) 
             VALUES ($1, $2, $3, $4, $5, $6) 
             RETURNING *`,
            [ciclo_id, concepto, categoria, monto, fecha, observaciones]
        );
        return result.rows[0];
    }

    static async update(id, data) {
        const { concepto, categoria, monto, fecha, observaciones } = data;
        const result = await pool.query(
            `UPDATE costos 
             SET concepto = $1, categoria = $2, monto = $3, fecha = $4, 
                 observaciones = $5, updated_at = CURRENT_TIMESTAMP
             WHERE id = $6 
             RETURNING *`,
            [concepto, categoria, monto, fecha, observaciones, id]
        );
        return result.rows[0];
    }

    static async delete(id) {
        const result = await pool.query(
            'DELETE FROM costos WHERE id = $1 RETURNING id',
            [id]
        );
        return result.rows[0];
    }
}

module.exports = Costo;