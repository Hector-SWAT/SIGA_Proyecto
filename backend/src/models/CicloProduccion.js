// backend/src/models/CicloProduccion.js
const { pool } = require('../config/database');

class CicloProduccion {
    static async findAll(estado = null) {
        let query = `
            SELECT cp.*, 
                   c.nombre as cultivo_nombre, 
                   c.variedad as cultivo_variedad,
                   i.nombre as invernadero_nombre,
                   p.nombre as productor_nombre
            FROM ciclos_produccion cp
            LEFT JOIN cultivos c ON cp.cultivo_id = c.id
            LEFT JOIN invernaderos i ON cp.invernadero_id = i.id
            LEFT JOIN productores p ON i.productor_id = p.id
        `;
        const params = [];

        if (estado) {
            query += ' WHERE cp.estado = $1';
            params.push(estado);
        }

        query += ' ORDER BY cp.fecha_inicio DESC';
        const result = await pool.query(query, params);
        return result.rows;
    }

    static async findById(id) {
        const result = await pool.query(
            `SELECT cp.*, 
                    c.nombre as cultivo_nombre, 
                    c.variedad as cultivo_variedad,
                    i.nombre as invernadero_nombre,
                    p.nombre as productor_nombre
             FROM ciclos_produccion cp
             LEFT JOIN cultivos c ON cp.cultivo_id = c.id
             LEFT JOIN invernaderos i ON cp.invernadero_id = i.id
             LEFT JOIN productores p ON i.productor_id = p.id
             WHERE cp.id = $1`,
            [id]
        );
        return result.rows[0];
    }

    static async findActivos() {
        const result = await pool.query(`
            SELECT cp.*, 
                   c.nombre as cultivo_nombre, 
                   c.variedad as cultivo_variedad,
                   i.nombre as invernadero_nombre,
                   p.nombre as productor_nombre
            FROM ciclos_produccion cp
            LEFT JOIN cultivos c ON cp.cultivo_id = c.id
            LEFT JOIN invernaderos i ON cp.invernadero_id = i.id
            LEFT JOIN productores p ON i.productor_id = p.id
            WHERE cp.estado IN ('activo', 'planeado')
            ORDER BY cp.fecha_inicio DESC
        `);
        return result.rows;
    }

    static async create(data) {
        const { 
            invernadero_id, cultivo_id, nombre, fecha_inicio, fecha_fin, 
            estado, objetivo_kg, superficie_sembrada_ha, densidad_plantas, observaciones 
        } = data;

        const result = await pool.query(
            `INSERT INTO ciclos_produccion 
             (invernadero_id, cultivo_id, nombre, fecha_inicio, fecha_fin, 
              estado, objetivo_kg, superficie_sembrada_ha, densidad_plantas, observaciones) 
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) 
             RETURNING *`,
            [invernadero_id, cultivo_id, nombre, fecha_inicio, fecha_fin, 
             estado || 'activo', objetivo_kg, superficie_sembrada_ha, densidad_plantas, observaciones]
        );
        return result.rows[0];
    }

    static async update(id, data) {
        const { 
            nombre, fecha_inicio, fecha_fin, estado, objetivo_kg, 
            superficie_sembrada_ha, densidad_plantas, observaciones 
        } = data;

        const result = await pool.query(
            `UPDATE ciclos_produccion 
             SET nombre = $1, fecha_inicio = $2, fecha_fin = $3, estado = $4, 
                 objetivo_kg = $5, superficie_sembrada_ha = $6, densidad_plantas = $7, 
                 observaciones = $8, updated_at = CURRENT_TIMESTAMP
             WHERE id = $9 
             RETURNING *`,
            [nombre, fecha_inicio, fecha_fin, estado, objetivo_kg, 
             superficie_sembrada_ha, densidad_plantas, observaciones, id]
        );
        return result.rows[0];
    }

    static async delete(id) {
        const result = await pool.query(
            'UPDATE ciclos_produccion SET estado = \'cancelado\' WHERE id = $1 RETURNING id',
            [id]
        );
        return result.rows[0];
    }
}

module.exports = CicloProduccion;