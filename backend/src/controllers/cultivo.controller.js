// backend/src/controllers/cultivo.controller.js
const Cultivo = require('../models/cultivo.model');

// Obtener todos los cultivos
const getCultivos = async (req, res) => {
    try {
        const { activo } = req.query;
        const cultivos = await Cultivo.findAll(activo !== undefined ? activo === 'true' : null);
        res.json(cultivos);
    } catch (error) {
        console.error('Error al obtener cultivos:', error);
        res.status(500).json({ error: 'Error al obtener cultivos' });
    }
};

// Obtener cultivo por ID
const getCultivoById = async (req, res) => {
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
};

// Obtener cultivos por tipo
const getCultivosByTipo = async (req, res) => {
    try {
        const cultivos = await Cultivo.findByTipo(req.params.tipo);
        res.json(cultivos);
    } catch (error) {
        console.error('Error al obtener cultivos por tipo:', error);
        res.status(500).json({ error: 'Error al obtener cultivos' });
    }
};

// Crear cultivo
const createCultivo = async (req, res) => {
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
};

// Actualizar cultivo
const updateCultivo = async (req, res) => {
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
};

// Eliminar cultivo
const deleteCultivo = async (req, res) => {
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
};

// Obtener estadísticas
const getStats = async (req, res) => {
    try {
        const stats = await Cultivo.getStats();
        res.json(stats);
    } catch (error) {
        console.error('Error al obtener estadísticas:', error);
        res.status(500).json({ error: 'Error al obtener estadísticas' });
    }
};

module.exports = {
    getCultivos,
    getCultivoById,
    getCultivosByTipo,
    createCultivo,
    updateCultivo,
    deleteCultivo,
    getStats
};