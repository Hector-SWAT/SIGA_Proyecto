// backend/src/routes/usuarios.js
const express = require('express');
const router = express.Router();
const { verifyToken, verifyRole } = require('../middleware/auth');
const Usuario = require('../models/Usuario');
const bcrypt = require('bcryptjs');

// GET /api/usuarios - Obtener todos los usuarios (solo admin)
router.get('/', verifyToken, verifyRole(['admin']), async (req, res) => {
    try {
        const usuarios = await Usuario.findAll();
        res.json(usuarios);
    } catch (error) {
        console.error('Error al obtener usuarios:', error);
        res.status(500).json({ error: 'Error al obtener usuarios' });
    }
});

// GET /api/usuarios/:id - Obtener usuario por ID
router.get('/:id', verifyToken, async (req, res) => {
    try {
        const usuario = await Usuario.findById(req.params.id);
        if (!usuario) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }
        res.json(usuario);
    } catch (error) {
        console.error('Error al obtener usuario:', error);
        res.status(500).json({ error: 'Error al obtener usuario' });
    }
});

// POST /api/usuarios - Crear usuario (solo admin)
router.post('/', verifyToken, verifyRole(['admin']), async (req, res) => {
    try {
        const { nombre, email, password, rol, telefono } = req.body;

        const existingUser = await Usuario.findByEmail(email);
        if (existingUser) {
            return res.status(400).json({ error: 'El email ya está registrado' });
        }

        const salt = await bcrypt.genSalt(10);
        const password_hash = await bcrypt.hash(password, salt);

        const usuario = await Usuario.create({
            nombre,
            email,
            password_hash,
            rol,
            telefono
        });

        res.status(201).json({
            message: 'Usuario creado exitosamente',
            usuario
        });
    } catch (error) {
        console.error('Error al crear usuario:', error);
        res.status(500).json({ error: 'Error al crear usuario' });
    }
});

// PUT /api/usuarios/:id - Actualizar usuario
router.put('/:id', verifyToken, async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, email, rol, telefono, activo } = req.body;

        const usuario = await Usuario.update(id, {
            nombre,
            email,
            rol,
            telefono,
            activo
        });

        if (!usuario) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }

        res.json({
            message: 'Usuario actualizado exitosamente',
            usuario
        });
    } catch (error) {
        console.error('Error al actualizar usuario:', error);
        res.status(500).json({ error: 'Error al actualizar usuario' });
    }
});

// DELETE /api/usuarios/:id - Eliminar usuario (soft delete)
router.delete('/:id', verifyToken, verifyRole(['admin']), async (req, res) => {
    try {
        const { id } = req.params;
        const result = await Usuario.delete(id);
        if (!result) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }
        res.json({ message: 'Usuario eliminado exitosamente' });
    } catch (error) {
        console.error('Error al eliminar usuario:', error);
        res.status(500).json({ error: 'Error al eliminar usuario' });
    }
});

module.exports = router;