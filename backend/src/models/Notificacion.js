// backend/src/models/Notificacion.js
const { pool } = require('../config/database');

class Notificacion {
    static async findAll(usuario_id = null) {
        let query = 'SELECT * FROM notificaciones';
        const params = [];

        if (usuario_id) {
            query += ' WHERE usuario_id = $1';
            params.push(usuario_id);
        }

        query += ' ORDER BY fecha_envio DESC';
        const result = await pool.query(query, params);
        return result.rows;
    }

    static async findById(id) {
        const result = await pool.query(
            'SELECT * FROM notificaciones WHERE id = $1',
            [id]
        );
        return result.rows[0];
    }

    static async create(data) {
        const { usuario_id, tipo, titulo, mensaje, prioridad, enlace } = data;
        const result = await pool.query(
            `INSERT INTO notificaciones 
             (usuario_id, tipo, titulo, mensaje, prioridad, enlace) 
             VALUES ($1, $2, $3, $4, $5, $6) 
             RETURNING *`,
            [usuario_id, tipo, titulo, mensaje, prioridad || 'media', enlace]
        );
        return result.rows[0];
    }

    static async marcarLeida(id) {
        const result = await pool.query(
            `UPDATE notificaciones 
             SET leida = true, fecha_lectura = CURRENT_TIMESTAMP
             WHERE id = $1 
             RETURNING *`,
            [id]
        );
        return result.rows[0];
    }

    static async marcarTodasLeidas(usuario_id) {
        const result = await pool.query(
            `UPDATE notificaciones 
             SET leida = true, fecha_lectura = CURRENT_TIMESTAMP
             WHERE usuario_id = $1 AND leida = false
             RETURNING *`,
            [usuario_id]
        );
        return result.rows;
    }

    static async delete(id) {
        const result = await pool.query(
            'DELETE FROM notificaciones WHERE id = $1 RETURNING id',
            [id]
        );
        return result.rows[0];
    }
}

module.exports = Notificacion;