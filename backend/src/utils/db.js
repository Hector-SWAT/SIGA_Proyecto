// backend/src/utils/db.js
const { pool } = require('../config/database');

// Ejecutar consulta con parámetros
const query = async (text, params) => {
    try {
        const start = Date.now();
        const result = await pool.query(text, params);
        const duration = Date.now() - start;
        
        if (process.env.NODE_ENV === 'development') {
            console.log('📊 Query ejecutada:', { text, duration, rows: result.rowCount });
        }
        
        return result;
    } catch (error) {
        console.error('❌ Error en query:', error);
        throw error;
    }
};

// Obtener una transacción
const transaction = async (callback) => {
    const client = await pool.connect();
    
    try {
        await client.query('BEGIN');
        const result = await callback(client);
        await client.query('COMMIT');
        return result;
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }
};

// Verificar conexión
const testConnection = async () => {
    try {
        const client = await pool.connect();
        const result = await client.query('SELECT NOW() as now');
        client.release();
        return {
            connected: true,
            timestamp: result.rows[0].now
        };
    } catch (error) {
        return {
            connected: false,
            error: error.message
        };
    }
};

// Obtener estadísticas de la base de datos
const getDbStats = async () => {
    try {
        const result = await pool.query(`
            SELECT 
                (SELECT COUNT(*) FROM usuarios) as usuarios,
                (SELECT COUNT(*) FROM productores) as productores,
                (SELECT COUNT(*) FROM invernaderos) as invernaderos,
                (SELECT COUNT(*) FROM cultivos) as cultivos,
                (SELECT COUNT(*) FROM ciclos_produccion) as ciclos,
                (SELECT COUNT(*) FROM produccion) as produccion,
                (SELECT COUNT(*) FROM aplicaciones) as aplicaciones,
                pg_database_size(current_database()) as size_bytes
        `);
        return result.rows[0];
    } catch (error) {
        console.error('Error al obtener estadísticas:', error);
        throw error;
    }
};

module.exports = {
    query,
    transaction,
    testConnection,
    getDbStats,
    pool
};