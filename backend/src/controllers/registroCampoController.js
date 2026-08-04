// backend/src/controllers/registroCampoController.js
const RegistroSemanal = require('../models/RegistroSemanal');

// Registrar en campo
const registrarCampo = async (req, res) => {
    try {
        const data = req.body;
        data.registrado_por = req.user.id;

        // Validar campos requeridos
        if (!data.ciclo_id || !data.fecha_registro) {
            return res.status(400).json({
                error: 'Ciclo y fecha son requeridos'
            });
        }

        const registro = await RegistroSemanal.create(data);

        // Verificar alertas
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
};

// Obtener registros de campo
const getRegistrosCampo = async (req, res) => {
    try {
        const { ciclo_id } = req.query;
        const registros = await RegistroSemanal.findAll(ciclo_id);
        res.json(registros);
    } catch (error) {
        console.error('Error al obtener registros:', error);
        res.status(500).json({ error: 'Error al obtener registros' });
    }
};

// Obtener registro por ID
const getRegistroCampoById = async (req, res) => {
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

// Actualizar registro de campo
const updateRegistroCampo = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;
        const registro = await RegistroSemanal.update(id, data);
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

// Eliminar registro de campo
const deleteRegistroCampo = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await RegistroSemanal.delete(id);
        if (!result) {
            return res.status(404).json({ error: 'Registro no encontrado' });
        }
        res.json({ message: 'Registro eliminado exitosamente' });
    } catch (error) {
        console.error('Error al eliminar registro:', error);
        res.status(500).json({ error: 'Error al eliminar registro' });
    }
};

module.exports = {
    registrarCampo,
    getRegistrosCampo,
    getRegistroCampoById,
    updateRegistroCampo,
    deleteRegistroCampo
};