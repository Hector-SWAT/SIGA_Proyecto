// backend/src/utils/constants.js

// Roles de usuario
const ROLES = {
    ADMIN: 'admin',
    INGENIERO: 'ingeniero',
    PRODUCTOR: 'productor',
    APLICADOR: 'aplicador'
};

// Estados de cultivo
const ESTADOS_CULTIVO = {
    VERDE: 'verde',
    AMARILLO: 'amarillo',
    ROJO: 'rojo'
};

// Niveles de severidad
const NIVELES = {
    BAJO: 'bajo',
    MEDIO: 'medio',
    ALTO: 'alto',
    CRITICO: 'critico'
};

// Tipos de cultivo
const TIPOS_CULTIVO = {
    FRESA: 'fresa',
    JITOMATE: 'jitomate',
    PEPINO: 'pepino',
    OTRO: 'otro'
};

// Unidades de medida
const UNIDADES = {
    KG: 'kg',
    TON: 'ton',
    CAJAS: 'cajas',
    PIEZAS: 'piezas',
    LITROS: 'l',
    MILILITROS: 'ml',
    GRAMOS: 'g'
};

// Calidades de producto
const CALIDADES = {
    PRIMERA: 'primera',
    SEGUNDA: 'segunda',
    TERCERA: 'tercera',
    INDUSTRIAL: 'industrial'
};

// Métodos de aplicación
const METODOS_APLICACION = {
    ASPERJADO: 'asperjado',
    DRENCH: 'drench',
    FISICO: 'fisico',
    RIEGO: 'riego',
    FOLIAR: 'foliar'
};

// Funciones de aplicación
const FUNCIONES_APLICACION = {
    FUNGICIDA: 'fungicida',
    ACARICIDA: 'acaricida',
    INSECTICIDA: 'insecticida',
    FERTILIZANTE: 'fertilizante',
    MOLUSQUICIDA: 'molusquicida',
    ACONDICIONADOR: 'acondicionador',
    OTRO: 'otro'
};

// Estados de ciclo
const ESTADOS_CICLO = {
    PLANEADO: 'planeado',
    ACTIVO: 'activo',
    FINALIZADO: 'finalizado',
    CANCELADO: 'cancelado'
};

// Estados de invernadero
const ESTADOS_INVERNADERO = {
    ACTIVO: 'activo',
    MANTENIMIENTO: 'mantenimiento',
    INACTIVO: 'inactivo'
};

// Tipos de notificación
const TIPOS_NOTIFICACION = {
    ALERTA: 'alerta',
    RECORDATORIO: 'recordatorio',
    REPORTE: 'reporte',
    INFORMACION: 'informacion',
    SISTEMA: 'sistema'
};

// Prioridades de notificación
const PRIORIDADES_NOTIFICACION = {
    BAJA: 'baja',
    MEDIA: 'media',
    ALTA: 'alta',
    CRITICA: 'critica'
};

// Mensajes de respuesta
const MENSAJES = {
    CREADO: 'Creado exitosamente',
    ACTUALIZADO: 'Actualizado exitosamente',
    ELIMINADO: 'Eliminado exitosamente',
    NO_ENCONTRADO: 'No encontrado',
    ERROR: 'Error al procesar la solicitud'
};

module.exports = {
    ROLES,
    ESTADOS_CULTIVO,
    NIVELES,
    TIPOS_CULTIVO,
    UNIDADES,
    CALIDADES,
    METODOS_APLICACION,
    FUNCIONES_APLICACION,
    ESTADOS_CICLO,
    ESTADOS_INVERNADERO,
    TIPOS_NOTIFICACION,
    PRIORIDADES_NOTIFICACION,
    MENSAJES
};