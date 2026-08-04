// backend/src/config/database.js
require('dotenv').config();  // ✅ AGREGAR ESTA LÍNEA

const { Pool } = require('pg');

const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'siga_db',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '',
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
});

// Eventos de conexión
pool.on('connect', () => {
    console.log('✅ Conectado a PostgreSQL');
});

pool.on('error', (err) => {
    console.error('❌ Error en PostgreSQL:', err.message);
});

// Función para probar conexión
const testConnection = async () => {
    try {
        const client = await pool.connect();
        console.log('✅ Test de conexión exitoso');
        client.release();
        return true;
    } catch (error) {
        console.error('❌ Error de conexión:', error.message);
        return false;
    }
};

module.exports = {
    pool,
    testConnection
};