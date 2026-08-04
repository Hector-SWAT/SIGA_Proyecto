// backend/src/models/usuario.model.js
const { pool } = require('../config/database');
require('dotenv').config(); 

class Usuario {
    // Obtener todos los usuarios
    static async findAll() {
        const result = await pool.query(
            `SELECT id, nombre, email, rol, telefono, activo, created_at, updated_at 
             FROM usuarios 
             ORDER BY id`
        );
        return result.rows;
    }

    // Obtener usuario por ID
    static async findById(id) {
        const result = await pool.query(
            `SELECT id, nombre, email, rol, telefono, activo, created_at, updated_at 
             FROM usuarios 
             WHERE id = $1`,
            [id]
        );
        return result.rows[0];
    }

    // Obtener usuario por email
    static async findByEmail(email) {
        const result = await pool.query(
            `SELECT * FROM usuarios WHERE email = $1`,
            [email]
        );
        return result.rows[0];
    }

    // Crear usuario
    static async create({ nombre, email, password_hash, rol, telefono }) {
        const result = await pool.query(
            `INSERT INTO usuarios (nombre, email, password_hash, rol, telefono) 
             VALUES ($1, $2, $3, $4, $5) 
             RETURNING id, nombre, email, rol, telefono, created_at`,
            [nombre, email, password_hash, rol || 'productor', telefono]
        );
        return result.rows[0];
    }

    // Actualizar usuario
    static async update(id, { nombre, email, rol, telefono, activo }) {
        const result = await pool.query(
            `UPDATE usuarios 
             SET nombre = $1, email = $2, rol = $3, telefono = $4, activo = $5, updated_at = CURRENT_TIMESTAMP
             WHERE id = $6 
             RETURNING id, nombre, email, rol, telefono, activo`,
            [nombre, email, rol, telefono, activo, id]
        );
        return result.rows[0];
    }

    // Eliminar usuario (soft delete)
    static async delete(id) {
        const result = await pool.query(
            `UPDATE usuarios 
             SET activo = false, updated_at = CURRENT_TIMESTAMP 
             WHERE id = $1 
             RETURNING id`,
            [id]
        );
        return result.rows[0];
    }

    // Actualizar último acceso
    static async updateLastAccess(id) {
        await pool.query(
            `UPDATE usuarios 
             SET ultimo_acceso = CURRENT_TIMESTAMP 
             WHERE id = $1`,
            [id]
        );
    }

    // Actualizar contraseña
    static async updatePassword(id, password_hash) {
        await pool.query(
            `UPDATE usuarios 
             SET password_hash = $1, updated_at = CURRENT_TIMESTAMP 
             WHERE id = $2`,
            [password_hash, id]
        );
    }

    // Obtener estadísticas de usuarios
    static async getStats() {
        const result = await pool.query(`
            SELECT 
                COUNT(*) as total,
                COUNT(CASE WHEN activo = true THEN 1 END) as activos,
                COUNT(CASE WHEN rol = 'admin' THEN 1 END) as admins,
                COUNT(CASE WHEN rol = 'ingeniero' THEN 1 END) as ingenieros,
                COUNT(CASE WHEN rol = 'productor' THEN 1 END) as productores,
                COUNT(CASE WHEN rol = 'aplicador' THEN 1 END) as aplicadores
            FROM usuarios
        `);
        return result.rows[0];
    }
}

module.exports = Usuario;