// backend/src/models/Usuario.js
const { pool } = require('../config/database');
require('dotenv').config(); 

class Usuario {
    static async findAll() {
        const result = await pool.query(
            `SELECT id, nombre, email, rol, telefono, activo, created_at, updated_at 
             FROM usuarios 
             ORDER BY id`
        );
        return result.rows;
    }

    static async findById(id) {
        const result = await pool.query(
            `SELECT id, nombre, email, rol, telefono, activo, created_at, updated_at 
             FROM usuarios 
             WHERE id = $1`,
            [id]
        );
        return result.rows[0];
    }

    static async findByEmail(email) {
        const result = await pool.query(
            'SELECT * FROM usuarios WHERE email = $1',
            [email]
        );
        return result.rows[0];
    }

    static async create(data) {
        const { nombre, email, password_hash, rol, telefono } = data;
        const result = await pool.query(
            `INSERT INTO usuarios (nombre, email, password_hash, rol, telefono) 
             VALUES ($1, $2, $3, $4, $5) 
             RETURNING id, nombre, email, rol, telefono, created_at`,
            [nombre, email, password_hash, rol || 'productor', telefono]
        );
        return result.rows[0];
    }

    static async update(id, data) {
        const { nombre, email, rol, telefono, activo } = data;
        const result = await pool.query(
            `UPDATE usuarios 
             SET nombre = $1, email = $2, rol = $3, telefono = $4, activo = $5, updated_at = CURRENT_TIMESTAMP
             WHERE id = $6 
             RETURNING id, nombre, email, rol, telefono, activo`,
            [nombre, email, rol, telefono, activo, id]
        );
        return result.rows[0];
    }

    static async delete(id) {
        const result = await pool.query(
            'UPDATE usuarios SET activo = false WHERE id = $1 RETURNING id',
            [id]
        );
        return result.rows[0];
    }

    static async updateLastAccess(id) {
        await pool.query(
            'UPDATE usuarios SET ultimo_acceso = CURRENT_TIMESTAMP WHERE id = $1',
            [id]
        );
    }

    static async updatePassword(id, password_hash) {
        await pool.query(
            'UPDATE usuarios SET password_hash = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2',
            [password_hash, id]
        );
    }
}

module.exports = Usuario;