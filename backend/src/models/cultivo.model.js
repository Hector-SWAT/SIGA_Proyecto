// backend/src/models/cultivo.model.js
const { pool } = require('../config/database');

class Cultivo {
    // Obtener todos los cultivos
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

    // Obtener cultivo por ID
    static async findById(id) {
        const result = await pool.query(
            'SELECT * FROM cultivos WHERE id = $1',
            [id]
        );
        return result.rows[0];
    }

    // Obtener cultivos por tipo
    static async findByTipo(tipo) {
        const result = await pool.query(
            `SELECT * FROM cultivos 
             WHERE tipo = $1 AND activo = true 
             ORDER BY nombre`,
            [tipo]
        );
        return result.rows;
    }

    // Obtener cultivos por nombre
    static async findByNombre(nombre) {
        const result = await pool.query(
            `SELECT * FROM cultivos 
             WHERE LOWER(nombre) LIKE LOWER($1) AND activo = true`,
            [`%${nombre}%`]
        );
        return result.rows;
    }

    // Crear cultivo
    static async create({ nombre, variedad, tipo, ciclo_dias, temporada, descripcion }) {
        const result = await pool.query(
            `INSERT INTO cultivos (nombre, variedad, tipo, ciclo_dias, temporada, descripcion) 
             VALUES ($1, $2, $3, $4, $5, $6) 
             RETURNING *`,
            [nombre, variedad, tipo, ciclo_dias, temporada, descripcion]
        );
        return result.rows[0];
    }

    // Actualizar cultivo
    static async update(id, { nombre, variedad, tipo, ciclo_dias, temporada, descripcion, activo }) {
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

    // Eliminar cultivo (soft delete)
    static async delete(id) {
        const result = await pool.query(
            `UPDATE cultivos 
             SET activo = false, updated_at = CURRENT_TIMESTAMP 
             WHERE id = $1 
             RETURNING id`,
            [id]
        );
        return result.rows[0];
    }

    // Obtener estadísticas de cultivos
    static async getStats() {
        const result = await pool.query(`
            SELECT 
                COUNT(*) as total,
                COUNT(CASE WHEN activo = true THEN 1 END) as activos,
                COUNT(CASE WHEN tipo = 'fresa' THEN 1 END) as fresa,
                COUNT(CASE WHEN tipo = 'jitomate' THEN 1 END) as jitomate,
                COUNT(CASE WHEN tipo = 'pepino' THEN 1 END) as pepino
            FROM cultivos
        `);
        return result.rows[0];
    }

    // Obtener cultivos con ciclos activos
    static async getCultivosConCiclosActivos() {
        const result = await pool.query(`
            SELECT DISTINCT c.*
            FROM cultivos c
            JOIN ciclos_produccion cp ON c.id = cp.cultivo_id
            WHERE cp.estado = 'activo' AND c.activo = true
            ORDER BY c.nombre
        `);
        return result.rows;
    }
}

module.exports = Cultivo;