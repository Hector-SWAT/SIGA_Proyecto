// backend/src/controllers/produccion.controller.js
const Produccion = require('../models/produccion.model');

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

// Obtener producción por período
const getProduccionByPeriodo = async (req, res) => {
    try {
        const { inicio, fin, cultivo_id } = req.query;
        const produccion = await Produccion.getByPeriod(inicio, fin, cultivo_id);
        res.json(produccion);
    } catch (error) {
        console.error('Error al obtener produccion por período:', error);
        res.status(500).json({ error: 'Error al obtener produccion' });
    }
};

// Obtener resumen por cultivo
const getResumenPorCultivo = async (req, res) => {
    try {
        const { inicio, fin } = req.query;
        const resumen = await Produccion.getResumenPorCultivo(inicio, fin);
        res.json(resumen);
    } catch (error) {
        console.error('Error al obtener resumen:', error);
        res.status(500).json({ error: 'Error al obtener resumen' });
    }
};

// Registrar cosecha
const createProduccion = async (req, res) => {
    try {
        const { 
            ciclo_id, fecha_cosecha, cantidad, unidad_medida, 
            calidad, precio_venta, destino, cliente, observaciones 
        } = req.body;

        if (!ciclo_id || !fecha_cosecha || !cantidad) {
            return res.status(400).json({ 
                error: 'Ciclo, fecha y cantidad son requeridos' 
            });
        }

        const produccion = await Produccion.create({
            ciclo_id, fecha_cosecha, cantidad, unidad_medida, 
            calidad, precio_venta, destino, cliente, observaciones,
            registrado_por: req.user.id
        });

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
        const id = req.params.id;
        const { 
            fecha_cosecha, cantidad, unidad_medida, calidad, 
            precio_venta, destino, cliente, observaciones 
        } = req.body;

        const produccion = await Produccion.update(id, {
            fecha_cosecha, cantidad, unidad_medida, calidad, 
            precio_venta, destino, cliente, observaciones
        });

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
        const result = await Produccion.delete(req.params.id);
        if (!result) {
            return res.status(404).json({ error: 'Cosecha no encontrada' });
        }
        res.json({ message: 'Cosecha eliminada exitosamente' });
    } catch (error) {
        console.error('Error al eliminar cosecha:', error);
        res.status(500).json({ error: 'Error al eliminar cosecha' });
    }
};

// Obtener estadísticas
const getStats = async (req, res) => {
    try {
        const stats = await Produccion.getStats();
        res.json(stats);
    } catch (error) {
        console.error('Error al obtener estadísticas:', error);
        res.status(500).json({ error: 'Error al obtener estadísticas' });
    }
};

module.exports = {
    getProduccion,
    getProduccionById,
    getProduccionByPeriodo,
    getResumenPorCultivo,
    createProduccion,
    updateProduccion,
    deleteProduccion,
    getStats
};