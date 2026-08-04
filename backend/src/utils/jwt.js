// backend/src/utils/jwt.js
const jwt = require('jsonwebtoken');

// Generar token
const generateToken = (payload) => {
    return jwt.sign(
        payload,
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );
};

// Verificar token
const verifyToken = (token) => {
    try {
        return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        return null;
    }
};

// Decodificar token (sin verificar)
const decodeToken = (token) => {
    try {
        return jwt.decode(token);
    } catch (error) {
        return null;
    }
};

// Obtener token del header
const getTokenFromHeader = (req) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return null;
    
    const parts = authHeader.split(' ');
    if (parts.length !== 2) return null;
    
    return parts[1];
};

// Refrescar token
const refreshToken = async (oldToken) => {
    const decoded = verifyToken(oldToken);
    if (!decoded) return null;
    
    // Verificar que el usuario existe en la base de datos
    // (Esta validación se hace en el controlador)
    
    // Generar nuevo token
    return generateToken({
        id: decoded.id,
        email: decoded.email,
        rol: decoded.rol
    });
};

module.exports = {
    generateToken,
    verifyToken,
    decodeToken,
    getTokenFromHeader,
    refreshToken
};