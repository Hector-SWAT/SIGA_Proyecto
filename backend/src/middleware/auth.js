// backend/src/middleware/auth.js
const jwt = require('jsonwebtoken');

// Verificar token JWT
const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader?.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            error: 'No se proporcionó token de autenticación',
            code: 'TOKEN_REQUIRED'
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                error: 'Token expirado',
                code: 'TOKEN_EXPIRED'
            });
        }
        return res.status(401).json({
            error: 'Token inválido',
            code: 'TOKEN_INVALID'
        });
    }
};

// Verificar roles permitidos
const verifyRole = (roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ error: 'No autenticado' });
        }

        if (!roles.includes(req.user.rol)) {
            return res.status(403).json({
                error: 'No tienes permisos para realizar esta acción',
                required: roles,
                yourRole: req.user.rol
            });
        }

        next();
    };
};

// Verificar que el usuario sea el mismo o admin
const verifySameUser = (req, res, next) => {
    const userId = parseInt(req.params.id);

    if (req.user.rol === 'admin') {
        return next();
    }

    if (req.user.id !== userId) {
        return res.status(403).json({
            error: 'No puedes acceder a los datos de otro usuario'
        });
    }

    next();
};

module.exports = {
    verifyToken,
    verifyRole,
    verifySameUser
};