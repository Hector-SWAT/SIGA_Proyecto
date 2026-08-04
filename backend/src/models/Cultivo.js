// backend/src/models/Cultivo.js
const { pool } = require('../config/database');

class Cultivo {
    static async findAll(activo = null) {
        let query = 'SELECT * FROM cultivos';
        const params = [];

        if (activo !== null) {
            query += ' WHERE activo = $1';
            params.push(activo);
        }

        query += ' ORDER BY nombre, variedad';
        const result = await pool.query(query, params);
        return result.rows;
    }

    static async findById(id) {
        const result = await pool.query(
            'SELECT * FROM cultivos WHERE id = $1',
            [id]
        );
        return result.rows[0];
    }

    static async findByTipo(tipo) {
        const result = await pool.query(
            'SELECT * FROM cultivos WHERE tipo = $1 AND activo = true ORDER BY nombre',
            [tipo]
        );
        return result.rows;
    }

    static async create(data) {
        const { nombre, variedad, tipo, ciclo_dias, temporada, descripcion } = data;
        const result = await pool.query(
            `INSERT INTO cultivos (nombre, variedad, tipo, ciclo_dias, temporada, descripcion) 
             VALUES ($1, $2, $3, $4, $5, $6) 
             RETURNING *`,
            [nombre, variedad, tipo, ciclo_dias, temporada, descripcion]
        );
        return result.rows[0];
    }

    static async update(id, data) {
        const { nombre, variedad, tipo, ciclo_dias, temporada, descripcion, activo } = data;
        const result = await pool.query(
            `UPDATE cultivos 
             SET nombre = $1, variedad = $2, tipo = $3, ciclo_dias = $4, 
                 temporada = $5, descripcion = $6, activo = $7, updated_at = CURRENT_TIMESTAMP
             WHERE id = $8 
             RETURNING *`,
            [nombre, variedad, tipo, ciclo_dias, temporada, descripcion, activo, id]
        );
        return result.rows[0];
    }

    static async delete(id) {
        const result = await pool.query(
            'UPDATE cultivos SET activo = false WHERE id = $1 RETURNING id',
            [id]
        );
        return result.rows[0];
    }
}

module.exports = Cultivo;