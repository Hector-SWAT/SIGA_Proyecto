// backend/src/models/registro.model.js
const { pool } = require('../config/database');

class RegistroSemanal {
    // Obtener todos los registros
    static async findAll(ciclo_id = null) {
        let query = `
            SELECT rs.*, 
                   c.nombre as cultivo_nombre,
                   cp.nombre as ciclo_nombre,
                   i.nombre as invernadero_nombre,
                   u.nombre as registrado_por_nombre
            FROM registros_semanales rs
            LEFT JOIN ciclos_produccion cp ON rs.ciclo_id = cp.id
            LEFT JOIN cultivos c ON cp.cultivo_id = c.id
            LEFT JOIN invernaderos i ON cp.invernadero_id = i.id
            LEFT JOIN usuarios u ON rs.registrado_por = u.id
        `;
        const params = [];

        if (ciclo_id) {
            query += ' WHERE rs.ciclo_id = $1';
            params.push(ciclo_id);
        }

        query += ' ORDER BY rs.fecha_registro DESC';
        const result = await pool.query(query, params);
        return result.rows;
    }

    // Obtener registro por ID
    static async findById(id) {
        const result = await pool.query(
            `SELECT rs.*, 
                    c.nombre as cultivo_nombre,
                    cp.nombre as ciclo_nombre,
                    u.nombre as registrado_por_nombre
             FROM registros_semanales rs
             LEFT JOIN ciclos_produccion cp ON rs.ciclo_id = cp.id
             LEFT JOIN cultivos c ON cp.cultivo_id = c.id
             LEFT JOIN usuarios u ON rs.registrado_por = u.id
             WHERE rs.id = $1`,
            [id]
        );
        return result.rows[0];
    }

    // Obtener alertas activas
    static async findAlertas() {
        const result = await pool.query(`
            SELECT rs.*, 
                   c.nombre as cultivo_nombre,
                   cp.nombre as ciclo_nombre,
                   i.nombre as invernadero_nombre
            FROM registros_semanales rs
            JOIN ciclos_produccion cp ON rs.ciclo_id = cp.id
            JOIN cultivos c ON cp.cultivo_id = c.id
            JOIN invernaderos i ON cp.invernadero_id = i.id
            WHERE rs.estado_general IN ('amarillo', 'rojo')
                OR rs.plaga_nivel IN ('alto', 'critico')
                OR rs.deficiencia_nivel IN ('alto', 'critico')
            ORDER BY rs.fecha_registro DESC
        `);
        return result.rows;
    }

    // Crear registro
    static async create({ 
        ciclo_id, fecha_registro, ph, conductividad_ec, temperatura, humedad,
        plaga_tipo, plaga_nivel, plaga_observaciones, plaga_tratamiento,
        deficiencia_tipo, deficiencia_nivel, deficiencia_observaciones, deficiencia_tratamiento,
        estado_general, observaciones, registrado_por 
    }) {
        const result = await pool.query(
            `INSERT INTO registros_semanales 
             (ciclo_id, fecha_registro, ph, conductividad_ec, temperatura, humedad,
              plaga_tipo, plaga_nivel, plaga_observaciones, plaga_tratamiento,
              deficiencia_tipo, deficiencia_nivel, deficiencia_observaciones, deficiencia_tratamiento,
              estado_general, observaciones, registrado_por) 
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17) 
             RETURNING *`,
            [ciclo_id, fecha_registro, ph, conductividad_ec, temperatura, humedad,
             plaga_tipo, plaga_nivel, plaga_observaciones, plaga_tratamiento,
             deficiencia_tipo, deficiencia_nivel, deficiencia_observaciones, deficiencia_tratamiento,
             estado_general || 'verde', observaciones, registrado_por]
        );
        return result.rows[0];
    }

    // Actualizar registro
    static async update(id, { 
        ph, conductividad_ec, temperatura, humedad,
        plaga_tipo, plaga_nivel, plaga_observaciones, plaga_tratamiento,
        deficiencia_tipo, deficiencia_nivel, deficiencia_observaciones, deficiencia_tratamiento,
        estado_general, observaciones 
    }) {
        const result = await pool.query(
            `UPDATE registros_semanales 
             SET ph = $1, conductividad_ec = $2, temperatura = $3, humedad = $4,
                 plaga_tipo = $5, plaga_nivel = $6, plaga_observaciones = $7, plaga_tratamiento = $8,
                 deficiencia_tipo = $9, deficiencia_nivel = $10, deficiencia_observaciones = $11, 
                 deficiencia_tratamiento = $12, estado_general = $13, observaciones = $14,
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $15 
             RETURNING *`,
            [ph, conductividad_ec, temperatura, humedad,
             plaga_tipo, plaga_nivel, plaga_observaciones, plaga_tratamiento,
             deficiencia_tipo, deficiencia_nivel, deficiencia_observaciones, deficiencia_tratamiento,
             estado_general, observaciones, id]
        );
        return result.rows[0];
    }

    // Eliminar registro
    static async delete(id) {
        const result = await pool.query(
            `DELETE FROM registros_semanales WHERE id = $1 RETURNING id`,
            [id]
        );
        return result.rows[0];
    }

    // Obtener estadísticas
    static async getStats() {
        const result = await pool.query(`
            SELECT 
                COUNT(*) as total,
                COUNT(CASE WHEN estado_general = 'verde' THEN 1 END) as verdes,
                COUNT(CASE WHEN estado_general = 'amarillo' THEN 1 END) as amarillos,
                COUNT(CASE WHEN estado_general = 'rojo' THEN 1 END) as rojos,
                COUNT(CASE WHEN plaga_nivel IN ('alto', 'critico') THEN 1 END) as plagas_criticas,
                COUNT(CASE WHEN deficiencia_nivel IN ('alto', 'critico') THEN 1 END) as deficiencias_criticas
            FROM registros_semanales
            WHERE fecha_registro >= date_trunc('month', CURRENT_DATE)
        `);
        return result.rows[0];
    }
}

module.exports = RegistroSemanal;