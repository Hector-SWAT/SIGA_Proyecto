// backend/src/models/Aplicacion.js
const { pool } = require('../config/database');

class Aplicacion {
    static async findAll(ciclo_id = null) {
        let query = `
            SELECT a.*, 
                   c.nombre as cultivo_nombre,
                   cp.nombre as ciclo_nombre,
                   i.nombre as invernadero_nombre
            FROM aplicaciones a
            LEFT JOIN ciclos_produccion cp ON a.ciclo_id = cp.id
            LEFT JOIN cultivos c ON cp.cultivo_id = c.id
            LEFT JOIN invernaderos i ON cp.invernadero_id = i.id
        `;
        const params = [];

        if (ciclo_id) {
            query += ' WHERE a.ciclo_id = $1';
            params.push(ciclo_id);
        }

        query += ' ORDER BY a.fecha_aplicacion DESC';
        const result = await pool.query(query, params);
        return result.rows;
    }

    static async findById(id) {
        const result = await pool.query(
            `SELECT a.*, 
                    c.nombre as cultivo_nombre,
                    cp.nombre as ciclo_nombre
             FROM aplicaciones a
             LEFT JOIN ciclos_produccion cp ON a.ciclo_id = cp.id
             LEFT JOIN cultivos c ON cp.cultivo_id = c.id
             WHERE a.id = $1`,
            [id]
        );
        return result.rows[0];
    }

    static async create(data) {
        const { 
            ciclo_id, fecha_aplicacion, fecha_programada, producto_comercial, 
            ingrediente_activo, funcion, problema_erradicar, dosis, metodo_aplicacion,
            volumen_agua_l, costo_insumo, observaciones 
        } = data;

        const result = await pool.query(
            `INSERT INTO aplicaciones 
             (ciclo_id, fecha_aplicacion, fecha_programada, producto_comercial, 
              ingrediente_activo, funcion, problema_erradicar, dosis, metodo_aplicacion,
              volumen_agua_l, costo_insumo, observaciones) 
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12) 
             RETURNING *`,
            [ciclo_id, fecha_aplicacion, fecha_programada, producto_comercial, 
             ingrediente_activo, funcion, problema_erradicar, dosis, metodo_aplicacion,
             volumen_agua_l, costo_insumo, observaciones]
        );
        return result.rows[0];
    }

    static async update(id, data) {
        const { 
            fecha_aplicacion, fecha_programada, producto_comercial, 
            ingrediente_activo, funcion, problema_erradicar, dosis, metodo_aplicacion,
            volumen_agua_l, costo_insumo, observaciones 
        } = data;

        const result = await pool.query(
            `UPDATE aplicaciones 
             SET fecha_aplicacion = $1, fecha_programada = $2, producto_comercial = $3, 
                 ingrediente_activo = $4, funcion = $5, problema_erradicar = $6, 
                 dosis = $7, metodo_aplicacion = $8, volumen_agua_l = $9, 
                 costo_insumo = $10, observaciones = $11, updated_at = CURRENT_TIMESTAMP
             WHERE id = $12 
             RETURNING *`,
            [fecha_aplicacion, fecha_programada, producto_comercial, 
             ingrediente_activo, funcion, problema_erradicar, dosis, metodo_aplicacion,
             volumen_agua_l, costo_insumo, observaciones, id]
        );
        return result.rows[0];
    }

    static async delete(id) {
        const result = await pool.query(
            'DELETE FROM aplicaciones WHERE id = $1 RETURNING id',
            [id]
        );
        return result.rows[0];
    }
}

module.exports = Aplicacion;