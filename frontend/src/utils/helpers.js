import { format, parseISO, differenceInDays, isToday, isYesterday } from 'date-fns';
import { es } from 'date-fns/locale';

// Formatear fecha
export const formatDate = (date, formatStr = 'dd/MM/yyyy') => {
  if (!date) return '-';
  try {
    const parsed = typeof date === 'string' ? parseISO(date) : date;
    return format(parsed, formatStr, { locale: es });
  } catch (error) {
    return date;
  }
};

// Formatear moneda
export const formatCurrency = (amount) => {
  if (!amount && amount !== 0) return '-';
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 2,
  }).format(amount);
};

// Formatear número
export const formatNumber = (number, decimals = 1) => {
  if (!number && number !== 0) return '-';
  return new Intl.NumberFormat('es-MX', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(number);
};

// Obtener color según estado
export const getEstadoColor = (estado) => {
  const colors = {
    verde: '#43a047',
    amarillo: '#fb8c00',
    rojo: '#e53935',
  };
  return colors[estado] || '#757575';
};

// Obtener nivel de severidad
export const getSeverityColor = (nivel) => {
  const colors = {
    bajo: '#43a047',
    medio: '#fb8c00',
    alto: '#e53935',
  };
  return colors[nivel] || '#757575';
};

// Calcular días desde
export const daysFrom = (date) => {
  if (!date) return null;
  const parsed = typeof date === 'string' ? parseISO(date) : date;
  return differenceInDays(new Date(), parsed);
};

// Verificar si es hoy
export const isTodayDate = (date) => {
  if (!date) return false;
  const parsed = typeof date === 'string' ? parseISO(date) : date;
  return isToday(parsed);
};

// Capitalizar
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

// Truncar texto
export const truncate = (text, length = 50) => {
  if (!text) return '';
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
};

// Generar ID único
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};