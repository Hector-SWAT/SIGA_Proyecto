// backend/src/controllers/produccionController.js
const Produccion = require('../models/Produccion');

// Obtener todas las cosechas
const getProduccion = async (req, res) => {
    try {
        const { ciclo_id } = req.query;
        const produccion = await Produccion.findAll(ciclo_id);
        res.json(produccion);
    } catch (error) {
        console.error('Error al obtener produccion:', error);
        res.status(500).json({ error: 'Error al obtener produccion' });
    }
};

// Obtener cosecha por ID
const getProduccionById = async (req, res) => {
    try {
        const produccion = await Produccion.findById(req.params.id);
        if (!produccion) {
            return res.status(404).json({ error: 'Cosecha no encontrada' });
        }
        res.json(produccion);
    } catch (error) {
        console.error('Error al obtener cosecha:', error);
        res.status(500).json({ error: 'Error al obtener cosecha' });
    }
};

// Registrar cosecha
const createProduccion = async (req, res) => {
    try {
        const data = req.body;
        data.registrado_por = req.user.id;
        const produccion = await Produccion.create(data);
        res.status(201).json({
            message: 'Cosecha registrada exitosamente',
            produccion
        });
    } catch (error) {
        console.error('Error al registrar cosecha:', error);
        res.status(500).json({ error: 'Error al registrar cosecha' });
    }
};

// Actualizar cosecha
const updateProduccion = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;
        const produccion = await Produccion.update(id, data);
        if (!produccion) {
            return res.status(404).json({ error: 'Cosecha no encontrada' });
        }
        res.json({
            message: 'Cosecha actualizada exitosamente',
            produccion
        });
    } catch (error) {
        console.error('Error al actualizar cosecha:', error);
        res.status(500).json({ error: 'Error al actualizar cosecha' });
    }
};

// Eliminar cosecha
const deleteProduccion = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await Produccion.delete(id);
        if (!result) {
            return res.status(404).json({ error: 'Cosecha no encontrada' });
        }
        res.json({ message: 'Cosecha eliminada exitosamente' });
    } catch (error) {
        console.error('Error al eliminar cosecha:', error);
        res.status(500).json({ error: 'Error al eliminar cosecha' });
    }
};

module.exports = {
    getProduccion,
    getProduccionById,
    createProduccion,
    updateProduccion,
    deleteProduccion
};