// backend/src/routes/cultivos.js
const express = require('express');
const router = express.Router();
const { verifyToken, verifyRole } = require('../middleware/auth');
const Cultivo = require('../models/cultivo.model');

// GET /api/cultivos - Obtener todos los cultivos
router.get('/', verifyToken, async (req, res) => {
    try {
        const { activo } = req.query;
        const cultivos = await Cultivo.findAll(activo !== undefined ? activo === 'true' : null);
        res.json(cultivos);
    } catch (error) {
        console.error('Error al obtener cultivos:', error);
        res.status(500).json({ error: 'Error al obtener cultivos' });
    }
});

// GET /api/cultivos/:id - Obtener cultivo por ID
router.get('/:id', verifyToken, async (req, res) => {
    try {
        const cultivo = await Cultivo.findById(parseInt(req.params.id));
        if (!cultivo) {
            return res.status(404).json({ error: 'Cultivo no encontrado' });
        }
        res.json(cultivo);
    } catch (error) {
        console.error('Error al obtener cultivo:', error);
        res.status(500).json({ error: 'Error al obtener cultivo' });
    }
});

// GET /api/cultivos/tipo/:tipo - Obtener cultivos por tipo
router.get('/tipo/:tipo', verifyToken, async (req, res) => {
    try {
        const cultivos = await Cultivo.findByTipo(req.params.tipo);
        res.json(cultivos);
    } catch (error) {
        console.error('Error al obtener cultivos por tipo:', error);
        res.status(500).json({ error: 'Error al obtener cultivos' });
    }
});

// POST /api/cultivos - Crear cultivo (solo admin e ingeniero)
router.post('/', verifyToken, verifyRole(['admin', 'ingeniero']), async (req, res) => {
    try {
        const { nombre, variedad, tipo, ciclo_dias, temporada, descripcion } = req.body;

        if (!nombre || !tipo || !ciclo_dias) {
            return res.status(400).json({
                error: 'Nombre, tipo y ciclo de días son requeridos'
            });
        }

        const cultivo = await Cultivo.create({
            nombre,
            variedad,
            tipo,
            ciclo_dias,
            temporada,
            descripcion
        });

        res.status(201).json({
            message: 'Cultivo creado exitosamente',
            cultivo
        });
    } catch (error) {
        console.error('Error al crear cultivo:', error);
        res.status(500).json({ error: 'Error al crear cultivo' });
    }
});

// PUT /api/cultivos/:id - Actualizar cultivo
router.put('/:id', verifyToken, verifyRole(['admin', 'ingeniero']), async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { nombre, variedad, tipo, ciclo_dias, temporada, descripcion, activo } = req.body;

        const cultivo = await Cultivo.update(id, {
            nombre,
            variedad,
            tipo,
            ciclo_dias,
            temporada,
            descripcion,
            activo
        });

        if (!cultivo) {
            return res.status(404).json({ error: 'Cultivo no encontrado' });
        }

        res.json({
            message: 'Cultivo actualizado exitosamente',
            cultivo
        });
    } catch (error) {
        console.error('Error al actualizar cultivo:', error);
        res.status(500).json({ error: 'Error al actualizar cultivo' });
    }
});

// DELETE /api/cultivos/:id - Eliminar cultivo (soft delete)
router.delete('/:id', verifyToken, verifyRole(['admin']), async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const result = await Cultivo.delete(id);

        if (!result) {
            return res.status(404).json({ error: 'Cultivo no encontrado' });
        }

        res.json({ message: 'Cultivo eliminado exitosamente' });
    } catch (error) {
        console.error('Error al eliminar cultivo:', error);
        res.status(500).json({ error: 'Error al eliminar cultivo' });
    }
});

// GET /api/cultivos/estadisticas/stats - Estadísticas de cultivos
router.get('/estadisticas/stats', verifyToken, async (req, res) => {
    try {
        const stats = await Cultivo.getStats();
        res.json(stats);
    } catch (error) {
        console.error('Error al obtener estadísticas:', error);
        res.status(500).json({ error: 'Error al obtener estadísticas' });
    }
});

module.exports = router;