// Validar email
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Validar teléfono (México)
export const isValidPhone = (phone) => {
  const regex = /^(\+52)?\s?(\d{2,3})?\s?\d{7,10}$/;
  return regex.test(phone);
};

// Validar RFC (México)
export const isValidRFC = (rfc) => {
  const regex = /^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/;
  return regex.test(rfc.toUpperCase());
};

// Validar número
export const isValidNumber = (value) => {
  return !isNaN(parseFloat(value)) && isFinite(value);
};

// Validar entero positivo
export const isValidPositiveInteger = (value) => {
  return Number.isInteger(Number(value)) && Number(value) > 0;
};

// Validar rango
export const isInRange = (value, min, max) => {
  const num = parseFloat(value);
  return !isNaN(num) && num >= min && num <= max;
};

// Validar pH
export const isValidPH = (value) => {
  return isInRange(value, 0, 14);
};

// Validar temperatura (rango agrícola)
export const isValidTemperature = (value) => {
  return isInRange(value, -10, 50);
};

// Validar humedad
export const isValidHumidity = (value) => {
  return isInRange(value, 0, 100);
};

// Validar EC (conductividad)
export const isValidEC = (value) => {
  return isInRange(value, 0, 10);
};

// Validar campos requeridos
export const validateRequired = (fields) => {
  const errors = {};
  Object.keys(fields).forEach((key) => {
    if (!fields[key] && typeof fields[key] !== 'boolean') {
      errors[key] = 'Este campo es requerido';
    }
  });
  return errors;
};