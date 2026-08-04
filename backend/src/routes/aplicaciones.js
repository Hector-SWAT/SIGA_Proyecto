// backend/src/routes/aplicaciones.js
const express = require('express');
const router = express.Router();
const { verifyToken, verifyRole } = require('../middleware/auth');
const Aplicacion = require('../models/aplicacion.model');

// GET /api/aplicaciones
router.get('/', verifyToken, async (req, res) => {
    try {
        const { ciclo_id } = req.query;
        const aplicaciones = await Aplicacion.findAll(ciclo_id);
        res.json(aplicaciones);
    } catch (error) {
        console.error('Error al obtener aplicaciones:', error);
        res.status(500).json({ error: 'Error al obtener aplicaciones' });
    }
});

// GET /api/aplicaciones/pendientes
router.get('/pendientes', verifyToken, async (req, res) => {
    try {
        const aplicaciones = await Aplicacion.findPendientes();
        res.json(aplicaciones);
    } catch (error) {
        console.error('Error al obtener aplicaciones pendientes:', error);
        res.status(500).json({ error: 'Error al obtener aplicaciones pendientes' });
    }
});

// GET /api/aplicaciones/:id
router.get('/:id', verifyToken, async (req, res) => {
    try {
        const aplicacion = await Aplicacion.findById(req.params.id);
        if (!aplicacion) {
            return res.status(404).json({ error: 'Aplicación no encontrada' });
        }
        res.json(aplicacion);
    } catch (error) {
        console.error('Error al obtener aplicación:', error);
        res.status(500).json({ error: 'Error al obtener aplicación' });
    }
});

// POST /api/aplicaciones
router.post('/', verifyToken, verifyRole(['admin', 'ingeniero']), async (req, res) => {
    try {
        const { 
            ciclo_id, fecha_aplicacion, fecha_programada, producto_comercial, 
            ingrediente_activo, funcion, problema_erradicar, dosis, metodo_aplicacion,
            volumen_agua_l, costo_insumo, mano_obra_horas, costo_mano_obra, 
            costo_total, observaciones 
        } = req.body;

        if (!ciclo_id || !producto_comercial) {
            return res.status(400).json({ error: 'Ciclo y producto son requeridos' });
        }

        const aplicacion = await Aplicacion.create({
            ciclo_id, fecha_aplicacion, fecha_programada, producto_comercial, 
            ingrediente_activo, funcion, problema_erradicar, dosis, metodo_aplicacion,
            volumen_agua_l, costo_insumo, mano_obra_horas, costo_mano_obra, 
            costo_total, observaciones
        });

        res.status(201).json({
            message: 'Aplicación creada exitosamente',
            aplicacion
        });
    } catch (error) {
        console.error('Error al crear aplicación:', error);
        res.status(500).json({ error: 'Error al crear aplicación' });
    }
});

// PUT /api/aplicaciones/:id/realizar
router.put('/:id/realizar', verifyToken, async (req, res) => {
    try {
        const id = req.params.id;
        const { fecha_realizacion } = req.body;

        const aplicacion = await Aplicacion.marcarRealizada(id, fecha_realizacion, req.user.id);

        if (!aplicacion) {
            return res.status(404).json({ error: 'Aplicación no encontrada' });
        }

        res.json({
            message: 'Aplicación marcada como realizada',
            aplicacion
        });
    } catch (error) {
        console.error('Error al marcar aplicación:', error);
        res.status(500).json({ error: 'Error al marcar aplicación' });
    }
});

// PUT /api/aplicaciones/:id
router.put('/:id', verifyToken, verifyRole(['admin', 'ingeniero']), async (req, res) => {
    try {
        const id = req.params.id;
        const { 
            fecha_aplicacion, fecha_programada, producto_comercial, 
            ingrediente_activo, funcion, problema_erradicar, dosis, metodo_aplicacion,
            volumen_agua_l, costo_insumo, mano_obra_horas, costo_mano_obra, 
            costo_total, observaciones 
        } = req.body;

        const aplicacion = await Aplicacion.update(id, {
            fecha_aplicacion, fecha_programada, producto_comercial, 
            ingrediente_activo, funcion, problema_erradicar, dosis, metodo_aplicacion,
            volumen_agua_l, costo_insumo, mano_obra_horas, costo_mano_obra, 
            costo_total, observaciones
        });

        if (!aplicacion) {
            return res.status(404).json({ error: 'Aplicación no encontrada' });
        }

        res.json({
            message: 'Aplicación actualizada exitosamente',
            aplicacion
        });
    } catch (error) {
        console.error('Error al actualizar aplicación:', error);
        res.status(500).json({ error: 'Error al actualizar aplicación' });
    }
});

// DELETE /api/aplicaciones/:id
router.delete('/:id', verifyToken, verifyRole(['admin']), async (req, res) => {
    try {
        const result = await Aplicacion.delete(req.params.id);
        if (!result) {
            return res.status(404).json({ error: 'Aplicación no encontrada' });
        }
        res.json({ message: 'Aplicación eliminada exitosamente' });
    } catch (error) {
        console.error('Error al eliminar aplicación:', error);
        res.status(500).json({ error: 'Error al eliminar aplicación' });
    }
});

// GET /api/aplicaciones/estadisticas/stats
router.get('/estadisticas/stats', verifyToken, async (req, res) => {
    try {
        const stats = await Aplicacion.getStats();
        res.json(stats);
    } catch (error) {
        console.error('Error al obtener estadísticas:', error);
        res.status(500).json({ error: 'Error al obtener estadísticas' });
    }
});

module.exports = router;