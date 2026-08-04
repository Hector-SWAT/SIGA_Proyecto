// backend/src/utils/helpers.js
const { format, parseISO, differenceInDays, isToday, isYesterday } = require('date-fns');

// Formatear fecha
const formatDate = (date, formatStr = 'dd/MM/yyyy') => {
    if (!date) return '-';
    try {
        const parsed = typeof date === 'string' ? parseISO(date) : date;
        return format(parsed, formatStr);
    } catch (error) {
        return date;
    }
};

// Formatear moneda
const formatCurrency = (amount) => {
    if (!amount && amount !== 0) return '-';
    return new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: 'MXN',
        minimumFractionDigits: 2,
    }).format(amount);
};

// Formatear número
const formatNumber = (number, decimals = 1) => {
    if (!number && number !== 0) return '-';
    return new Intl.NumberFormat('es-MX', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    }).format(number);
};

// Calcular días desde
const daysFrom = (date) => {
    if (!date) return null;
    const parsed = typeof date === 'string' ? parseISO(date) : date;
    return differenceInDays(new Date(), parsed);
};

// Capitalizar
const capitalize = (str) => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
};

// Truncar texto
const truncate = (text, length = 50) => {
    if (!text) return '';
    if (text.length <= length) return text;
    return text.substring(0, length) + '...';
};

// Generar ID único
const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Validar si es hoy
const isTodayDate = (date) => {
    if (!date) return false;
    const parsed = typeof date === 'string' ? parseISO(date) : date;
    return isToday(parsed);
};

// Obtener color según estado
const getEstadoColor = (estado) => {
    const colors = {
        verde: '#43a047',
        amarillo: '#fb8c00',
        rojo: '#e53935',
        activo: '#43a047',
        inactivo: '#e53935',
        mantenimiento: '#fb8c00',
        finalizado: '#1565c0',
        cancelado: '#757575'
    };
    return colors[estado] || '#757575';
};

module.exports = {
    formatDate,
    formatCurrency,
    formatNumber,
    daysFrom,
    capitalize,
    truncate,
    generateId,
    isTodayDate,
    getEstadoColor
};