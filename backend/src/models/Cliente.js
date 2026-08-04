// backend/src/models/Cliente.js
const { pool } = require('../config/database');

class Cliente {
    static async findAll() {
        const result = await pool.query(
            'SELECT * FROM productores WHERE activo = true ORDER BY nombre'
        );
        return result.rows;
    }

    static async findById(id) {
        const result = await pool.query(
            'SELECT * FROM productores WHERE id = $1',
            [id]
        );
        return result.rows[0];
    }

    static async create(data) {
        const { nombre, rfc, telefono, email, direccion, notas } = data;
        const result = await pool.query(
            `INSERT INTO productores (nombre, rfc, telefono, email, direccion, notas) 
             VALUES ($1, $2, $3, $4, $5, $6) 
             RETURNING *`,
            [nombre, rfc, telefono, email, direccion, notas]
        );
        return result.rows[0];
    }

    static async update(id, data) {
        const { nombre, rfc, telefono, email, direccion, notas, activo } = data;
        const result = await pool.query(
            `UPDATE productores 
             SET nombre = $1, rfc = $2, telefono = $3, email = $4, 
                 direccion = $5, notas = $6, activo = $7, updated_at = CURRENT_TIMESTAMP
             WHERE id = $8 
             RETURNING *`,
            [nombre, rfc, telefono, email, direccion, notas, activo, id]
        );
        return result.rows[0];
    }

    static async delete(id) {
        const result = await pool.query(
            'UPDATE productores SET activo = false WHERE id = $1 RETURNING id',
            [id]
        );
        return result.rows[0];
    }
}

module.exports = Cliente;