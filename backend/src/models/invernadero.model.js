// backend/src/models/invernadero.model.js
const { pool } = require('../config/database');

class Invernadero {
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

    static async create(data) {
        const { productor_id, nombre, ubicacion, superficie_ha, tipo, fecha_instalacion, notas } = data;
        const result = await pool.query(
            `INSERT INTO invernaderos 
             (productor_id, nombre, ubicacion, superficie_ha, tipo, fecha_instalacion, notas) 
             VALUES ($1, $2, $3, $4, $5, $6, $7) 
             RETURNING *`,
            [productor_id, nombre, ubicacion, superficie_ha, tipo, fecha_instalacion, notas]
        );
        return result.rows[0];
    }

    static async update(id, data) {
        const { nombre, ubicacion, superficie_ha, tipo, estado, notas } = data;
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

    static async delete(id) {
        const result = await pool.query(
            'UPDATE invernaderos SET estado = \'inactivo\' WHERE id = $1 RETURNING id',
            [id]
        );
        return result.rows[0];
    }
}

module.exports = Invernadero;