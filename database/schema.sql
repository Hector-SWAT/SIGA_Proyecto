-- ============================================================
-- SIGA - Sistema de Información y Gestión Agrícola
-- Base de Datos: PostgreSQL 15+
-- Autor: Ingeniero Agrónomo
-- Fecha: 2026
-- ============================================================

-- ============================================================
-- 1. EXTENSIONES
-- ============================================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- ============================================================
-- 2. TABLA DE USUARIOS
-- ============================================================
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    rol VARCHAR(20) DEFAULT 'ingeniero' CHECK (rol IN ('ingeniero', 'productor', 'aplicador', 'admin')),
    telefono VARCHAR(20),
    foto_perfil TEXT,
    activo BOOLEAN DEFAULT true,
    ultimo_acceso TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE usuarios IS 'Usuarios del sistema con diferentes roles';
COMMENT ON COLUMN usuarios.rol IS 'ingeniero: acceso total, productor: solo reportes, aplicador: registro en campo';

-- ============================================================
-- 3. TABLA DE PRODUCTORES (CLIENTES)
-- ============================================================
CREATE TABLE productores (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    rfc VARCHAR(13) UNIQUE,
    telefono VARCHAR(20),
    email VARCHAR(100),
    direccion TEXT,
    latitud DECIMAL(10,8),
    longitud DECIMAL(11,8),
    notas TEXT,
    activo BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE productores IS 'Productores agrícolas asesorados por el ingeniero';

-- ============================================================
-- 4. TABLA DE INVERNADEROS
-- ============================================================
CREATE TABLE invernaderos (
    id SERIAL PRIMARY KEY,
    productor_id INTEGER REFERENCES productores(id) ON DELETE CASCADE,
    nombre VARCHAR(100) NOT NULL,
    ubicacion TEXT,
    superficie_ha DECIMAL(10,2) CHECK (superficie_ha > 0),
    tipo VARCHAR(50) CHECK (tipo IN ('hidroponico', 'suelo', 'mixto', 'macrotunel')),
    fecha_instalacion DATE,
    estado VARCHAR(20) DEFAULT 'activo' CHECK (estado IN ('activo', 'mantenimiento', 'inactivo')),
    notas TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE invernaderos IS 'Invernaderos asociados a cada productor';

-- ============================================================
-- 5. TABLA DE CULTIVOS (CATÁLOGO)
-- ============================================================
CREATE TABLE cultivos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    variedad VARCHAR(50),
    tipo VARCHAR(20) CHECK (tipo IN ('fresa', 'jitomate', 'pepino', 'otro')),
    ciclo_dias INTEGER CHECK (ciclo_dias > 0),
    temporada VARCHAR(30),
    descripcion TEXT,
    activo BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(nombre, variedad)
);

COMMENT ON TABLE cultivos IS 'Catálogo de cultivos manejados en los invernaderos';

-- ============================================================
-- 6. TABLA DE CICLOS DE PRODUCCIÓN
-- ============================================================
CREATE TABLE ciclos_produccion (
    id SERIAL PRIMARY KEY,
    invernadero_id INTEGER REFERENCES invernaderos(id) ON DELETE CASCADE,
    cultivo_id INTEGER REFERENCES cultivos(id),
    nombre VARCHAR(100),
    fecha_inicio DATE NOT NULL,
    fecha_fin DATE,
    estado VARCHAR(20) DEFAULT 'activo' CHECK (estado IN ('planeado', 'activo', 'finalizado', 'cancelado')),
    objetivo_kg DECIMAL(10,2),
    superficie_sembrada_ha DECIMAL(10,2),
    densidad_plantas INTEGER,
    observaciones TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CHECK (fecha_fin IS NULL OR fecha_fin >= fecha_inicio)
);

COMMENT ON TABLE ciclos_produccion IS 'Ciclos de producción de cada cultivo en cada invernadero';

-- ============================================================
-- 7. TABLA DE REGISTROS SEMANALES (Nutrición, Plagas, Deficiencias)
-- ============================================================
CREATE TABLE registros_semanales (
    id SERIAL PRIMARY KEY,
    ciclo_id INTEGER REFERENCES ciclos_produccion(id) ON DELETE CASCADE,
    fecha_registro DATE NOT NULL,
    
    -- Parámetros de nutrición
    ph DECIMAL(4,2) CHECK (ph >= 0 AND ph <= 14),
    conductividad_ec DECIMAL(6,2) CHECK (conductividad_ec >= 0),
    temperatura DECIMAL(5,2),
    humedad DECIMAL(5,2) CHECK (humedad >= 0 AND humedad <= 100),
    
    -- Plagas
    plaga_tipo VARCHAR(50),
    plaga_nivel VARCHAR(20) CHECK (plaga_nivel IN ('bajo', 'medio', 'alto', 'critico')),
    plaga_observaciones TEXT,
    plaga_tratamiento TEXT,
    
    -- Deficiencias nutricionales
    deficiencia_tipo VARCHAR(50),
    deficiencia_nivel VARCHAR(20) CHECK (deficiencia_nivel IN ('bajo', 'medio', 'alto', 'critico')),
    deficiencia_observaciones TEXT,
    deficiencia_tratamiento TEXT,
    
    -- Estado del cultivo
    estado_general VARCHAR(20) DEFAULT 'verde' CHECK (estado_general IN ('verde', 'amarillo', 'rojo')),
    observaciones TEXT,
    
    -- Metadatos
    registrado_por INTEGER REFERENCES usuarios(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(ciclo_id, fecha_registro)
);

COMMENT ON TABLE registros_semanales IS 'Registros semanales de nutrición, plagas y estado del cultivo';

-- ============================================================
-- 8. TABLA DE APLICACIONES (RECETAS)
-- ============================================================
CREATE TABLE aplicaciones (
    id SERIAL PRIMARY KEY,
    ciclo_id INTEGER REFERENCES ciclos_produccion(id) ON DELETE CASCADE,
    fecha_aplicacion DATE NOT NULL,
    fecha_programada DATE,
    producto_comercial VARCHAR(100) NOT NULL,
    ingrediente_activo VARCHAR(100),
    funcion VARCHAR(50) CHECK (funcion IN ('fungicida', 'acaricida', 'insecticida', 'fertilizante', 'molusquicida', 'acondicionador', 'otro')),
    problema_erradicar VARCHAR(100),
    dosis VARCHAR(50),
    metodo_aplicacion VARCHAR(50) CHECK (metodo_aplicacion IN ('asperjado', 'drench', 'fisico', 'riego', 'foliar')),
    volumen_agua_l DECIMAL(10,2),
    costo_insumo DECIMAL(10,2),
    mano_obra_horas DECIMAL(5,2),
    costo_mano_obra DECIMAL(10,2),
    costo_total DECIMAL(10,2),
    realizado BOOLEAN DEFAULT false,
    fecha_realizacion DATE,
    observaciones TEXT,
    realizado_por INTEGER REFERENCES usuarios(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE aplicaciones IS 'Aplicaciones de insumos (recetas) realizadas en los cultivos';

-- ============================================================
-- 9. TABLA DE PRODUCCIÓN (COSECHAS)
-- ============================================================
CREATE TABLE produccion (
    id SERIAL PRIMARY KEY,
    ciclo_id INTEGER REFERENCES ciclos_produccion(id) ON DELETE CASCADE,
    fecha_cosecha DATE NOT NULL,
    cantidad DECIMAL(10,2) NOT NULL CHECK (cantidad > 0),
    unidad_medida VARCHAR(20) CHECK (unidad_medida IN ('kg', 'ton', 'cajas', 'piezas')),
    calidad VARCHAR(20) CHECK (calidad IN ('primera', 'segunda', 'tercera', 'industrial')),
    precio_venta DECIMAL(10,2) CHECK (precio_venta >= 0),
    destino VARCHAR(50) CHECK (destino IN ('venta', 'procesamiento', 'autoconsumo', 'exportacion')),
    cliente VARCHAR(100),
    observaciones TEXT,
    registrado_por INTEGER REFERENCES usuarios(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE produccion IS 'Registro de cosechas por ciclo de producción';

-- ============================================================
-- 10. TABLA DE INSUMOS (INVENTARIO)
-- ============================================================
CREATE TABLE insumos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    tipo VARCHAR(50) CHECK (tipo IN ('fertilizante', 'plaguicida', 'fungicida', 'acaricida', 'semilla', 'sustrato', 'acondicionador', 'otro')),
    ingrediente_activo VARCHAR(100),
    unidad_medida VARCHAR(20) CHECK (unidad_medida IN ('kg', 'g', 'l', 'ml', 'unidad', 'caja', 'saco')),
    costo_unitario DECIMAL(10,2) CHECK (costo_unitario >= 0),
    stock_actual DECIMAL(10,2) DEFAULT 0,
    stock_minimo DECIMAL(10,2) DEFAULT 0,
    proveedor VARCHAR(100),
    fecha_caducidad DATE,
    ubicacion VARCHAR(50),
    notas TEXT,
    activo BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE insumos IS 'Catálogo de insumos y su inventario';

-- ============================================================
-- 11. TABLA DE COSTOS (FINANCIERO)
-- ============================================================
CREATE TABLE costos (
    id SERIAL PRIMARY KEY,
    ciclo_id INTEGER REFERENCES ciclos_produccion(id) ON DELETE CASCADE,
    concepto VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) CHECK (categoria IN ('insumos', 'mano_obra', 'maquinaria', 'servicios', 'transporte', 'administrativo', 'otros')),
    monto DECIMAL(10,2) NOT NULL CHECK (monto >= 0),
    fecha DATE NOT NULL,
    comprobante TEXT,
    observaciones TEXT,
    registrado_por INTEGER REFERENCES usuarios(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE costos IS 'Registro de costos por ciclo de producción';

-- ============================================================
-- 12. TABLA DE NOTIFICACIONES
-- ============================================================
CREATE TABLE notificaciones (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER REFERENCES usuarios(id) ON DELETE CASCADE,
    tipo VARCHAR(30) CHECK (tipo IN ('alerta', 'recordatorio', 'reporte', 'informacion', 'sistema')),
    titulo VARCHAR(100) NOT NULL,
    mensaje TEXT NOT NULL,
    leida BOOLEAN DEFAULT false,
    fecha_envio TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_lectura TIMESTAMP,
    enlace VARCHAR(255),
    prioridad VARCHAR(20) DEFAULT 'media' CHECK (prioridad IN ('baja', 'media', 'alta', 'critica')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE notificaciones IS 'Notificaciones para los usuarios del sistema';

-- ============================================================
-- 13. TABLA DE CONFIGURACIÓN
-- ============================================================
CREATE TABLE configuracion (
    id SERIAL PRIMARY KEY,
    clave VARCHAR(50) UNIQUE NOT NULL,
    valor TEXT,
    tipo VARCHAR(20) CHECK (tipo IN ('string', 'number', 'boolean', 'json', 'array')),
    descripcion TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE configuracion IS 'Configuración general del sistema';

-- ============================================================
-- 14. TABLA DE ACTIVIDADES (AUDITORÍA)
-- ============================================================
CREATE TABLE actividades (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER REFERENCES usuarios(id) ON DELETE SET NULL,
    accion VARCHAR(50) NOT NULL,
    entidad VARCHAR(50),
    entidad_id INTEGER,
    detalles JSONB,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE actividades IS 'Registro de auditoría de todas las acciones en el sistema';

-- ============================================================
-- 15. TABLA DE SESIONES
-- ============================================================
CREATE TABLE sesiones (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER REFERENCES usuarios(id) ON DELETE CASCADE,
    token VARCHAR(500) NOT NULL,
    ip_address VARCHAR(45),
    user_agent TEXT,
    fecha_inicio TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_fin TIMESTAMP,
    activo BOOLEAN DEFAULT true
);

COMMENT ON TABLE sesiones IS 'Sesiones activas de los usuarios';

-- ============================================================
-- 16. TABLA DE IMÁGENES (FOTOS DE CAMPO)
-- ============================================================
CREATE TABLE imagenes (
    id SERIAL PRIMARY KEY,
    entidad VARCHAR(50) NOT NULL, -- 'registro', 'aplicacion', 'produccion', 'plaga'
    entidad_id INTEGER NOT NULL,
    url TEXT NOT NULL,
    descripcion TEXT,
    fecha_subida TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    subido_por INTEGER REFERENCES usuarios(id),
    metadata JSONB
);

COMMENT ON TABLE imagenes IS 'Imágenes asociadas a diferentes entidades del sistema';

-- ============================================================
-- ÍNDICES PARA OPTIMIZACIÓN
-- ============================================================
-- Índices para búsquedas rápidas
CREATE INDEX idx_usuarios_email ON usuarios(email);
CREATE INDEX idx_usuarios_rol ON usuarios(rol);
CREATE INDEX idx_productores_nombre ON productores(nombre);
CREATE INDEX idx_invernaderos_productor ON invernaderos(productor_id);
CREATE INDEX idx_ciclos_invernadero ON ciclos_produccion(invernadero_id);
CREATE INDEX idx_ciclos_cultivo ON ciclos_produccion(cultivo_id);
CREATE INDEX idx_ciclos_fechas ON ciclos_produccion(fecha_inicio, fecha_fin);
CREATE INDEX idx_registros_ciclo ON registros_semanales(ciclo_id);
CREATE INDEX idx_registros_fecha ON registros_semanales(fecha_registro);
CREATE INDEX idx_registros_estado ON registros_semanales(estado_general);
CREATE INDEX idx_aplicaciones_ciclo ON aplicaciones(ciclo_id);
CREATE INDEX idx_aplicaciones_fecha ON aplicaciones(fecha_aplicacion);
CREATE INDEX idx_produccion_ciclo ON produccion(ciclo_id);
CREATE INDEX idx_produccion_fecha ON produccion(fecha_cosecha);
CREATE INDEX idx_costos_ciclo ON costos(ciclo_id);
CREATE INDEX idx_notificaciones_usuario ON notificaciones(usuario_id);
CREATE INDEX idx_notificaciones_leida ON notificaciones(leida);
CREATE INDEX idx_actividades_usuario ON actividades(usuario_id);
CREATE INDEX idx_actividades_fecha ON actividades(created_at);
CREATE INDEX idx_sesiones_usuario ON sesiones(usuario_id);
CREATE INDEX idx_imagenes_entidad ON imagenes(entidad, entidad_id);

-- Índices de texto para búsquedas
CREATE INDEX idx_productores_nombre_trgm ON productores USING GIN (nombre gin_trgm_ops);
CREATE INDEX idx_invernaderos_nombre_trgm ON invernaderos USING GIN (nombre gin_trgm_ops);
CREATE INDEX idx_cultivos_nombre_trgm ON cultivos USING GIN (nombre gin_trgm_ops);

-- ============================================================
-- TRIGGERS PARA ACTUALIZAR TIMESTAMPS
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Aplicar trigger a todas las tablas con updated_at
CREATE TRIGGER update_usuarios_updated_at BEFORE UPDATE ON usuarios FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_productores_updated_at BEFORE UPDATE ON productores FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_invernaderos_updated_at BEFORE UPDATE ON invernaderos FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_cultivos_updated_at BEFORE UPDATE ON cultivos FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_ciclos_updated_at BEFORE UPDATE ON ciclos_produccion FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_registros_updated_at BEFORE UPDATE ON registros_semanales FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_aplicaciones_updated_at BEFORE UPDATE ON aplicaciones FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_produccion_updated_at BEFORE UPDATE ON produccion FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_insumos_updated_at BEFORE UPDATE ON insumos FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_costos_updated_at BEFORE UPDATE ON costos FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_configuracion_updated_at BEFORE UPDATE ON configuracion FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- FUNCIONES ÚTILES
-- ============================================================
-- Función para obtener la producción total de un ciclo
CREATE OR REPLACE FUNCTION get_produccion_total_ciclo(ciclo_id_param INTEGER)
RETURNS DECIMAL AS $$
DECLARE
    total DECIMAL;
BEGIN
    SELECT COALESCE(SUM(
        CASE 
            WHEN unidad_medida = 'ton' THEN cantidad * 1000
            WHEN unidad_medida = 'cajas' THEN cantidad * 5 -- Asumiendo 5kg por caja
            ELSE cantidad
        END
    ), 0)
    INTO total
    FROM produccion
    WHERE ciclo_id = ciclo_id_param;
    
    RETURN total;
END;
$$ LANGUAGE plpgsql;

-- Función para obtener el rendimiento por hectárea
CREATE OR REPLACE FUNCTION get_rendimiento_ha(ciclo_id_param INTEGER)
RETURNS DECIMAL AS $$
DECLARE
    total_kg DECIMAL;
    superficie_ha DECIMAL;
BEGIN
    SELECT get_produccion_total_ciclo(ciclo_id_param) INTO total_kg;
    
    SELECT cp.superficie_sembrada_ha
    INTO superficie_ha
    FROM ciclos_produccion cp
    WHERE cp.id = ciclo_id_param;
    
    IF superficie_ha IS NULL OR superficie_ha = 0 THEN
        RETURN total_kg;
    END IF;
    
    RETURN total_kg / superficie_ha;
END;
$$ LANGUAGE plpgsql;

-- ============================================================
-- VISTAS ÚTILES
-- ============================================================
-- Vista de producción por cultivo
CREATE VIEW vw_produccion_cultivo AS
SELECT 
    c.nombre AS cultivo,
    c.variedad AS variedad,
    EXTRACT(YEAR FROM p.fecha_cosecha) AS año,
    EXTRACT(MONTH FROM p.fecha_cosecha) AS mes,
    SUM(p.cantidad) AS total_kg,
    COUNT(p.id) AS numero_cosechas,
    ROUND(AVG(p.precio_venta), 2) AS precio_promedio,
    SUM(p.cantidad * p.precio_venta) AS ingreso_total
FROM produccion p
JOIN ciclos_produccion cp ON p.ciclo_id = cp.id
JOIN cultivos c ON cp.cultivo_id = c.id
GROUP BY c.nombre, c.variedad, año, mes
ORDER BY año DESC, mes DESC;

-- Vista de resumen de ciclos activos
CREATE VIEW vw_ciclos_activos AS
SELECT 
    cp.id AS ciclo_id,
    cp.nombre AS ciclo_nombre,
    c.nombre AS cultivo,
    c.variedad AS variedad,
    i.nombre AS invernadero,
    p.nombre AS productor,
    cp.fecha_inicio,
    cp.fecha_fin,
    cp.estado,
    get_produccion_total_ciclo(cp.id) AS produccion_actual_kg,
    cp.objetivo_kg,
    ROUND((get_produccion_total_ciclo(cp.id) / NULLIF(cp.objetivo_kg, 0) * 100), 2) AS porcentaje_avance
FROM ciclos_produccion cp
JOIN cultivos c ON cp.cultivo_id = c.id
JOIN invernaderos i ON cp.invernadero_id = i.id
JOIN productores p ON i.productor_id = p.id
WHERE cp.estado IN ('activo', 'planeado')
ORDER BY cp.fecha_inicio DESC;

-- Vista de alertas activas
CREATE VIEW vw_alertas_activas AS
SELECT 
    rs.id AS registro_id,
    c.nombre AS cultivo,
    i.nombre AS invernadero,
    rs.fecha_registro,
    rs.estado_general,
    rs.plaga_tipo,
    rs.plaga_nivel,
    rs.deficiencia_tipo,
    rs.deficiencia_nivel,
    CASE 
        WHEN rs.estado_general = 'rojo' THEN 'CRITICO'
        WHEN rs.estado_general = 'amarillo' THEN 'ATENCION'
        WHEN rs.plaga_nivel IN ('alto', 'critico') THEN 'ALERTA_PLAGA'
        WHEN rs.deficiencia_nivel IN ('alto', 'critico') THEN 'ALERTA_DEFICIENCIA'
        ELSE 'MONITOREO'
    END AS tipo_alerta
FROM registros_semanales rs
JOIN ciclos_produccion cp ON rs.ciclo_id = cp.id
JOIN cultivos c ON cp.cultivo_id = c.id
JOIN invernaderos i ON cp.invernadero_id = i.id
WHERE cp.estado = 'activo'
AND (
    rs.estado_general IN ('amarillo', 'rojo')
    OR rs.plaga_nivel IN ('alto', 'critico')
    OR rs.deficiencia_nivel IN ('alto', 'critico')
)
ORDER BY rs.fecha_registro DESC;