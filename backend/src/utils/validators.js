// backend/src/utils/validators.js

// Validar email
const isValidEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

// Validar teléfono (México)
const isValidPhone = (phone) => {
    const regex = /^(\+52)?\s?(\d{2,3})?\s?\d{7,10}$/;
    return regex.test(phone);
};

// Validar RFC
const isValidRFC = (rfc) => {
    const regex = /^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/;
    return regex.test(rfc.toUpperCase());
};

// Validar número positivo
const isPositiveNumber = (value) => {
    return !isNaN(parseFloat(value)) && parseFloat(value) > 0;
};

// Validar rango
const isInRange = (value, min, max) => {
    const num = parseFloat(value);
    return !isNaN(num) && num >= min && num <= max;
};

// Validar pH
const isValidPH = (value) => {
    return isInRange(value, 0, 14);
};

// Validar temperatura
const isValidTemperature = (value) => {
    return isInRange(value, -10, 50);
};

// Validar humedad
const isValidHumidity = (value) => {
    return isInRange(value, 0, 100);
};

// Validar campos requeridos
const validateRequired = (fields, required) => {
    const errors = {};
    required.forEach(field => {
        if (!fields[field] && fields[field] !== 0) {
            errors[field] = 'Este campo es requerido';
        }
    });
    return errors;
};

module.exports = {
    isValidEmail,
    isValidPhone,
    isValidRFC,
    isPositiveNumber,
    isInRange,
    isValidPH,
    isValidTemperature,
    isValidHumidity,
    validateRequired
};