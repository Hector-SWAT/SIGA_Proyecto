// backend/src/models/invernadero.model.js
const { pool } = require('../config/database');

class Invernadero {
    // Obtener todos los invernaderos
    static async findAll(activo = null) {
        let query = `
            SELECT i.*, p.nombre as productor_nombre 
            FROM invernaderos i
            LEFT JOIN productores p ON i.productor_id = p.id
        `;
        const params = [];

        if (activo !== null) {
            query += ' WHERE i.estado = $1';
            params.push(activo ? 'activo' : 'inactivo');
        }

        query += ' ORDER BY i.nombre';
        const result = await pool.query(query, params);
        return result.rows;
    }

    // Obtener invernadero por ID
    static async findById(id) {
        const result = await pool.query(
            `SELECT i.*, p.nombre as productor_nombre 
             FROM invernaderos i
             LEFT JOIN productores p ON i.productor_id = p.id
             WHERE i.id = $1`,
            [id]
        );
        return result.rows[0];
    }

    // Obtener invernaderos por productor
    static async findByProductor(productor_id) {
        const result = await pool.query(
            `SELECT * FROM invernaderos 
             WHERE productor_id = $1 AND estado = 'activo'
             ORDER BY nombre`,
            [productor_id]
        );
        return result.rows;
    }

    // Crear invernadero
    static async create({ productor_id, nombre, ubicacion, superficie_ha, tipo, fecha_instalacion, notas }) {
        const result = await pool.query(
            `INSERT INTO invernaderos (productor_id, nombre, ubicacion, superficie_ha, tipo, fecha_instalacion, notas) 
             VALUES ($1, $2, $3, $4, $5, $6, $7) 
             RETURNING *`,
            [productor_id, nombre, ubicacion, superficie_ha, tipo, fecha_instalacion, notas]
        );
        return result.rows[0];
    }

    // Actualizar invernadero
    static async update(id, { nombre, ubicacion, superficie_ha, tipo, estado, notas }) {
        const result = await pool.query(
            `UPDATE invernaderos 
             SET nombre = $1, ubicacion = $2, superficie_ha = $3, tipo = $4, 
                 estado = $5, notas = $6, updated_at = CURRENT_TIMESTAMP
             WHERE id = $7 
             RETURNING *`,
            [nombre, ubicacion, superficie_ha, tipo, estado, notas, id]
        );
        return result.rows[0];
    }

    // Eliminar invernadero (soft delete)
    static async delete(id) {
        const result = await pool.query(
            `UPDATE invernaderos 
             SET estado = 'inactivo', updated_at = CURRENT_TIMESTAMP 
             WHERE id = $1 
             RETURNING id`,
            [id]
        );
        return result.rows[0];
    }

    // Obtener estadísticas
    static async getStats() {
        const result = await pool.query(`
            SELECT 
                COUNT(*) as total,
                COUNT(CASE WHEN estado = 'activo' THEN 1 END) as activos,
                COUNT(CASE WHEN tipo = 'hidroponico' THEN 1 END) as hidroponicos,
                COUNT(CASE WHEN tipo = 'suelo' THEN 1 END) as suelo,
                COUNT(CASE WHEN tipo = 'mixto' THEN 1 END) as mixtos,
                ROUND(AVG(superficie_ha), 2) as superficie_promedio
            FROM invernaderos
        `);
        return result.rows[0];
    }
}

module.exports = Invernadero;