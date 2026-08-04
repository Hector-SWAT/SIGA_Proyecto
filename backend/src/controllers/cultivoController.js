// backend/src/controllers/cultivoController.js
const Cultivo = require('../models/Cultivo');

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
        const cultivo = await Cultivo.findById(req.params.id);
        if (!cultivo) {
            return res.status(404).json({ error: 'Cultivo no encontrado' });
        }
        res.json(cultivo);
    } catch (error) {
        console.error('Error al obtener cultivo:', error);
        res.status(500).json({ error: 'Error al obtener cultivo' });
    }
};

// Crear cultivo
const createCultivo = async (req, res) => {
    try {
        const data = req.body;
        const cultivo = await Cultivo.create(data);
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
        const { id } = req.params;
        const data = req.body;
        const cultivo = await Cultivo.update(id, data);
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
        const { id } = req.params;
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

module.exports = {
    getCultivos,
    getCultivoById,
    createCultivo,
    updateCultivo,
    deleteCultivo
};