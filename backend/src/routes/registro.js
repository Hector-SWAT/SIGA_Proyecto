// backend/src/routes/registro.js
const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const { pool } = require('../config/database');

// ============================================================
// ✅ PRIMERO: RUTAS ESPECÍFICAS (sin parámetros)
// ============================================================

// GET /api/registro/alertas - Obtener alertas activas
router.get('/alertas', verifyToken, async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT * FROM vw_alertas_activas
            ORDER BY tipo_alerta DESC, fecha_registro DESC
            LIMIT 10
        `);
        res.json(result.rows);
    } catch (error) {
        console.error('Error al obtener alertas:', error);
        res.status(500).json({ error: 'Error al obtener alertas' });
    }
});

// GET /api/registro/estadisticas - Obtener estadísticas
router.get('/estadisticas', verifyToken, async (req, res) => {
    try {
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
        res.json(result.rows[0]);
    } catch (error) {
        console.error('Error al obtener estadísticas:', error);
        res.status(500).json({ error: 'Error al obtener estadísticas' });
    }
});

// ============================================================
// ✅ SEGUNDO: RUTAS CON PARÁMETROS (específicas)
// ============================================================

// GET /api/registro/ciclo/:ciclo_id - Obtener registros de un ciclo
router.get('/ciclo/:ciclo_id', verifyToken, async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT rs.*, 
                    c.nombre as cultivo_nombre,
                    cp.nombre as ciclo_nombre,
                    u.nombre as registrado_por_nombre
             FROM registros_semanales rs
             LEFT JOIN ciclos_produccion cp ON rs.ciclo_id = cp.id
             LEFT JOIN cultivos c ON cp.cultivo_id = c.id
             LEFT JOIN usuarios u ON rs.registrado_por = u.id
             WHERE rs.ciclo_id = $1 
             ORDER BY rs.fecha_registro DESC`,
            [req.params.ciclo_id]
        );
        res.json(result.rows);
    } catch (error) {
        console.error('Error al obtener registros:', error);
        res.status(500).json({ error: 'Error al obtener registros' });
    }
});

// ============================================================
// ✅ TERCERO: RUTAS PRINCIPALES (GET, POST, PUT, DELETE)
// ============================================================

// GET /api/registro - Obtener todos los registros
router.get('/', verifyToken, async (req, res) => {
    try {
        const { ciclo_id } = req.query;
        let query = `
            SELECT rs.*, 
                   c.nombre as cultivo_nombre,
                   cp.nombre as ciclo_nombre,
                   u.nombre as registrado_por_nombre
            FROM registros_semanales rs
            LEFT JOIN ciclos_produccion cp ON rs.ciclo_id = cp.id
            LEFT JOIN cultivos c ON cp.cultivo_id = c.id
            LEFT JOIN usuarios u ON rs.registrado_por = u.id
        `;
        const params = [];

        if (ciclo_id) {
            query += ' WHERE rs.ciclo_id = $1';
            params.push(ciclo_id);
        }

        query += ' ORDER BY rs.fecha_registro DESC';
        const result = await pool.query(query, params);
        res.json(result.rows);
    } catch (error) {
        console.error('Error al obtener registros:', error);
        res.status(500).json({ error: 'Error al obtener registros' });
    }
});

// POST /api/registro - Registrar en campo
router.post('/', verifyToken, async (req, res) => {
    try {
        const {
            ciclo_id,
            fecha_registro,
            ph,
            conductividad_ec,
            temperatura,
            humedad,
            plaga_tipo,
            plaga_nivel,
            plaga_observaciones,
            plaga_tratamiento,
            deficiencia_tipo,
            deficiencia_nivel,
            deficiencia_observaciones,
            deficiencia_tratamiento,
            estado_general,
            observaciones
        } = req.body;

        // Validar campos requeridos
        if (!ciclo_id || !fecha_registro) {
            return res.status(400).json({
                error: 'Ciclo y fecha son requeridos'
            });
        }

        // Insertar registro
        const result = await pool.query(
            `INSERT INTO registros_semanales (
                ciclo_id, fecha_registro, ph, conductividad_ec, temperatura, humedad,
                plaga_tipo, plaga_nivel, plaga_observaciones, plaga_tratamiento,
                deficiencia_tipo, deficiencia_nivel, deficiencia_observaciones, deficiencia_tratamiento,
                estado_general, observaciones, registrado_por
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)
            RETURNING *`,
            [
                ciclo_id, fecha_registro, ph, conductividad_ec, temperatura, humedad,
                plaga_tipo, plaga_nivel, plaga_observaciones, plaga_tratamiento,
                deficiencia_tipo, deficiencia_nivel, deficiencia_observaciones, deficiencia_tratamiento,
                estado_general || 'verde', observaciones, req.user.id
            ]
        );

        // Verificar si hay alertas
        const registro = result.rows[0];
        if (registro.estado_general === 'rojo' || 
            registro.estado_general === 'amarillo' ||
            registro.plaga_nivel === 'alto' ||
            registro.plaga_nivel === 'critico' ||
            registro.deficiencia_nivel === 'alto' ||
            registro.deficiencia_nivel === 'critico') {
            
            console.log('🚨 ALERTA DETECTADA:', {
                id: registro.id,
                estado: registro.estado_general,
                plaga: registro.plaga_tipo,
                nivel: registro.plaga_nivel
            });
        }

        res.status(201).json({
            message: 'Registro guardado exitosamente',
            registro
        });
    } catch (error) {
        console.error('Error al registrar en campo:', error);
        res.status(500).json({ error: 'Error al guardar registro' });
    }
});

// GET /api/registro/:id - Obtener registro por ID
router.get('/:id', verifyToken, async (req, res) => {
    try {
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
            [req.params.id]
        );
        
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Registro no encontrado' });
        }
        
        res.json(result.rows[0]);
    } catch (error) {
        console.error('Error al obtener registro:', error);
        res.status(500).json({ error: 'Error al obtener registro' });
    }
});

// PUT /api/registro/:id - Actualizar registro
router.put('/:id', verifyToken, async (req, res) => {
    try {
        const id = req.params.id;
        const {
            ph, conductividad_ec, temperatura, humedad,
            plaga_tipo, plaga_nivel, plaga_observaciones, plaga_tratamiento,
            deficiencia_tipo, deficiencia_nivel, deficiencia_observaciones, deficiencia_tratamiento,
            estado_general, observaciones
        } = req.body;

        const result = await pool.query(
            `UPDATE registros_semanales 
             SET ph = $1, conductividad_ec = $2, temperatura = $3, humedad = $4,
                 plaga_tipo = $5, plaga_nivel = $6, plaga_observaciones = $7, plaga_tratamiento = $8,
                 deficiencia_tipo = $9, deficiencia_nivel = $10, deficiencia_observaciones = $11, 
                 deficiencia_tratamiento = $12, estado_general = $13, observaciones = $14,
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $15
             RETURNING *`,
            [
                ph, conductividad_ec, temperatura, humedad,
                plaga_tipo, plaga_nivel, plaga_observaciones, plaga_tratamiento,
                deficiencia_tipo, deficiencia_nivel, deficiencia_observaciones, deficiencia_tratamiento,
                estado_general, observaciones, id
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Registro no encontrado' });
        }

        res.json({
            message: 'Registro actualizado exitosamente',
            registro: result.rows[0]
        });
    } catch (error) {
        console.error('Error al actualizar registro:', error);
        res.status(500).json({ error: 'Error al actualizar registro' });
    }
});

// DELETE /api/registro/:id - Eliminar registro
router.delete('/:id', verifyToken, async (req, res) => {
    try {
        const result = await pool.query(
            `DELETE FROM registros_semanales WHERE id = $1 RETURNING id`,
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Registro no encontrado' });
        }

        res.json({ message: 'Registro eliminado exitosamente' });
    } catch (error) {
        console.error('Error al eliminar registro:', error);
        res.status(500).json({ error: 'Error al eliminar registro' });
    }
});

module.exports = router;