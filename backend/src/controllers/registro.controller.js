// backend/src/controllers/registro.controller.js
const RegistroSemanal = require('../models/registro.model');

// Obtener todos los registros
const getRegistros = async (req, res) => {
    try {
        const { ciclo_id } = req.query;
        const registros = await RegistroSemanal.findAll(ciclo_id);
        res.json(registros);
    } catch (error) {
        console.error('Error al obtener registros:', error);
        res.status(500).json({ error: 'Error al obtener registros' });
    }
};

// Obtener alertas
const getAlertas = async (req, res) => {
    try {
        const alertas = await RegistroSemanal.findAlertas();
        res.json(alertas);
    } catch (error) {
        console.error('Error al obtener alertas:', error);
        res.status(500).json({ error: 'Error al obtener alertas' });
    }
};

// Obtener registro por ID
const getRegistroById = async (req, res) => {
    try {
        const registro = await RegistroSemanal.findById(req.params.id);
        if (!registro) {
            return res.status(404).json({ error: 'Registro no encontrado' });
        }
        res.json(registro);
    } catch (error) {
        console.error('Error al obtener registro:', error);
        res.status(500).json({ error: 'Error al obtener registro' });
    }
};

// Crear registro
const createRegistro = async (req, res) => {
    try {
        const { 
            ciclo_id, fecha_registro, ph, conductividad_ec, temperatura, humedad,
            plaga_tipo, plaga_nivel, plaga_observaciones, plaga_tratamiento,
            deficiencia_tipo, deficiencia_nivel, deficiencia_observaciones, deficiencia_tratamiento,
            estado_general, observaciones 
        } = req.body;

        if (!ciclo_id || !fecha_registro) {
            return res.status(400).json({ error: 'Ciclo y fecha son requeridos' });
        }

        const registro = await RegistroSemanal.create({
            ciclo_id, fecha_registro, ph, conductividad_ec, temperatura, humedad,
            plaga_tipo, plaga_nivel, plaga_observaciones, plaga_tratamiento,
            deficiencia_tipo, deficiencia_nivel, deficiencia_observaciones, deficiencia_tratamiento,
            estado_general, observaciones,
            registrado_por: req.user.id
        });

        // Verificar si hay alertas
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
        console.error('Error al guardar registro:', error);
        res.status(500).json({ error: 'Error al guardar registro' });
    }
};

// Actualizar registro
const updateRegistro = async (req, res) => {
    try {
        const id = req.params.id;
        const { 
            ph, conductividad_ec, temperatura, humedad,
            plaga_tipo, plaga_nivel, plaga_observaciones, plaga_tratamiento,
            deficiencia_tipo, deficiencia_nivel, deficiencia_observaciones, deficiencia_tratamiento,
            estado_general, observaciones 
        } = req.body;

        const registro = await RegistroSemanal.update(id, {
            ph, conductividad_ec, temperatura, humedad,
            plaga_tipo, plaga_nivel, plaga_observaciones, plaga_tratamiento,
            deficiencia_tipo, deficiencia_nivel, deficiencia_observaciones, deficiencia_tratamiento,
            estado_general, observaciones
        });

        if (!registro) {
            return res.status(404).json({ error: 'Registro no encontrado' });
        }

        res.json({
            message: 'Registro actualizado exitosamente',
            registro
        });
    } catch (error) {
        console.error('Error al actualizar registro:', error);
        res.status(500).json({ error: 'Error al actualizar registro' });
    }
};

// Eliminar registro
const deleteRegistro = async (req, res) => {
    try {
        const result = await RegistroSemanal.delete(req.params.id);
        if (!result) {
            return res.status(404).json({ error: 'Registro no encontrado' });
        }
        res.json({ message: 'Registro eliminado exitosamente' });
    } catch (error) {
        console.error('Error al eliminar registro:', error);
        res.status(500).json({ error: 'Error al eliminar registro' });
    }
};

// Obtener estadísticas
const getStats = async (req, res) => {
    try {
        const stats = await RegistroSemanal.getStats();
        res.json(stats);
    } catch (error) {
        console.error('Error al obtener estadísticas:', error);
        res.status(500).json({ error: 'Error al obtener estadísticas' });
    }
};

module.exports = {
    getRegistros,
    getAlertas,
    getRegistroById,
    createRegistro,
    updateRegistro,
    deleteRegistro,
    getStats
};