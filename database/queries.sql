-- ============================================================
-- SIGA - CONSULTAS ÚTILES PARA REPORTES Y DASHBOARD
-- ============================================================

-- ============================================================
-- 1. REPORTES DE PRODUCCIÓN
-- ============================================================

-- Producción total por cultivo en el mes actual
SELECT 
    c.nombre AS cultivo,
    c.varied AS variedad,
    SUM(p.cantidad) AS total_kg,
    COUNT(p.id) AS num_cosechas,
    ROUND(AVG(p.precio_venta), 2) AS precio_promedio,
    SUM(p.cantidad * p.precio_venta) AS ingreso_total
FROM produccion p
JOIN ciclos_produccion cp ON p.ciclo_id = cp.id
JOIN cultivos c ON cp.cultivo_id = c.id
WHERE EXTRACT(YEAR FROM p.fecha_cosecha) = EXTRACT(YEAR FROM CURRENT_DATE)
  AND EXTRACT(MONTH FROM p.fecha_cosecha) = EXTRACT(MONTH FROM CURRENT_DATE)
GROUP BY c.nombre, c.varied
ORDER BY total_kg DESC;

-- Producción diaria de los últimos 7 días
SELECT 
    p.fecha_cosecha,
    c.nombre AS cultivo,
    SUM(p.cantidad) AS total_kg,
    COUNT(p.id) AS num_cosechas
FROM produccion p
JOIN ciclos_produccion cp ON p.ciclo_id = cp.id
JOIN cultivos c ON cp.cultivo_id = c.id
WHERE p.fecha_cosecha >= CURRENT_DATE - INTERVAL '7 days'
GROUP BY p.fecha_cosecha, c.nombre
ORDER BY p.fecha_cosecha DESC;

-- ============================================================
-- 2. REPORTES DE APLICACIONES
-- ============================================================

-- Aplicaciones pendientes (próximos 7 días)
SELECT 
    a.id,
    a.producto_comercial,
    a.funcion,
    a.fecha_programada,
    c.nombre AS cultivo,
    i.nombre AS invernadero,
    p.nombre AS productor
FROM aplicaciones a
JOIN ciclos_produccion cp ON a.ciclo_id = cp.id
JOIN cultivos c ON cp.cultivo_id = c.id
JOIN invernaderos i ON cp.invernadero_id = i.id
JOIN productores p ON i.productor_id = p.id
WHERE a.realizado = false
  AND a.fecha_programada >= CURRENT_DATE
  AND a.fecha_programada <= CURRENT_DATE + INTERVAL '7 days'
ORDER BY a.fecha_programada ASC;

-- Historial de aplicaciones por cultivo
SELECT 
    c.nombre AS cultivo,
    a.fecha_aplicacion,
    a.producto_comercial,
    a.funcion,
    a.dosis,
    a.metodo_aplicacion,
    CASE WHEN a.realizado THEN '✅ Realizado' ELSE '⏳ Pendiente' END AS estado
FROM aplicaciones a
JOIN ciclos_produccion cp ON a.ciclo_id = cp.id
JOIN cultivos c ON cp.cultivo_id = c.id
WHERE c.nombre = 'Fresa'  -- Cambiar por cultivo deseado
ORDER BY a.fecha_aplicacion DESC
LIMIT 20;

-- ============================================================
-- 3. REPORTES DE SALUD DEL CULTIVO
-- ============================================================

-- Alertas activas (plagas, deficiencias, estado crítico)
SELECT 
    c.nombre AS cultivo,
    i.nombre AS invernadero,
    p.nombre AS productor,
    rs.fecha_registro,
    rs.estado_general,
    rs.plaga_tipo,
    rs.plaga_nivel,
    rs.deficiencia_tipo,
    rs.deficiencia_nivel,
    rs.observaciones
FROM registros_semanales rs
JOIN ciclos_produccion cp ON rs.ciclo_id = cp.id
JOIN cultivos c ON cp.cultivo_id = c.id
JOIN invernaderos i ON cp.invernadero_id = i.id
JOIN productores p ON i.productor_id = p.id
WHERE cp.estado = 'activo'
  AND (
    rs.estado_general IN ('amarillo', 'rojo')
    OR rs.plaga_nivel IN ('alto', 'critico')
    OR rs.deficiencia_nivel IN ('alto', 'critico')
  )
ORDER BY rs.fecha_registro DESC;

-- Evolución de parámetros por cultivo (últimos 30 días)
SELECT 
    rs.fecha_registro,
    rs.ph,
    rs.conductividad_ec,
    rs.temperatura,
    rs.humedad,
    rs.estado_general
FROM registros_semanales rs
JOIN ciclos_produccion cp ON rs.ciclo_id = cp.id
JOIN cultivos c ON cp.cultivo_id = c.id
WHERE c.nombre = 'Fresa'  -- Cambiar por cultivo deseado
  AND rs.fecha_registro >= CURRENT_DATE - INTERVAL '30 days'
ORDER BY rs.fecha_registro ASC;

-- ============================================================
-- 4. REPORTES FINANCIEROS
-- ============================================================

-- Resumen financiero por ciclo de producción
SELECT 
    cp.id AS ciclo_id,
    cp.nombre AS ciclo_nombre,
    c.nombre AS cultivo,
    i.nombre AS invernadero,
    COALESCE(SUM(p.cantidad * p.precio_venta), 0) AS ingreso_total,
    COALESCE(SUM(cs.monto), 0) AS costo_total,
    COALESCE(SUM(p.cantidad * p.precio_venta), 0) - COALESCE(SUM(cs.monto), 0) AS utilidad,
    CASE 
        WHEN COALESCE(SUM(cs.monto), 0) = 0 THEN 0
        ELSE ROUND(((COALESCE(SUM(p.cantidad * p.precio_venta), 0) - COALESCE(SUM(cs.monto), 0)) / SUM(cs.monto)) * 100, 2)
    END AS rentabilidad_porcentaje
FROM ciclos_produccion cp
JOIN cultivos c ON cp.cultivo_id = c.id
JOIN invernaderos i ON cp.invernadero_id = i.id
LEFT JOIN produccion p ON cp.id = p.ciclo_id
LEFT JOIN costos cs ON cp.id = cs.ciclo_id
WHERE cp.estado IN ('finalizado', 'activo')
GROUP BY cp.id, cp.nombre, c.nombre, i.nombre
ORDER BY utilidad DESC;

-- Costos por categoría en el mes actual
SELECT 
    categoria,
    SUM(monto) AS total,
    COUNT(*) AS num_transacciones
FROM costos
WHERE EXTRACT(YEAR FROM fecha) = EXTRACT(YEAR FROM CURRENT_DATE)
  AND EXTRACT(MONTH FROM fecha) = EXTRACT(MONTH FROM CURRENT_DATE)
GROUP BY categoria
ORDER BY total DESC;

-- ============================================================
-- 5. REPORTES POR PRODUCTOR
-- ============================================================

-- Resumen por productor
SELECT 
    pr.nombre AS productor,
    COUNT(DISTINCT i.id) AS num_invernaderos,
    COUNT(DISTINCT cp.id) AS num_ciclos,
    COALESCE(SUM(p.cantidad), 0) AS total_produccion_kg,
    COALESCE(SUM(p.cantidad * p.precio_venta), 0) AS ingreso_total
FROM productores pr
LEFT JOIN invernaderos i ON pr.id = i.productor_id
LEFT JOIN ciclos_produccion cp ON i.id = cp.invernadero_id
LEFT JOIN produccion p ON cp.id = p.ciclo_id
WHERE cp.estado != 'cancelado' OR cp.estado IS NULL
GROUP BY pr.id, pr.nombre
ORDER BY ingreso_total DESC;

-- ============================================================
-- 6. REPORTES DE RENDIMIENTO
-- ============================================================

-- Rendimiento por invernadero (kg/ha)
SELECT 
    i.nombre AS invernadero,
    c.nombre AS cultivo,
    cp.id AS ciclo_id,
    cp.fecha_inicio,
    cp.fecha_fin,
    get_produccion_total_ciclo(cp.id) AS total_kg,
    cp.superficie_sembrada_ha AS superficie_ha,
    get_rendimiento_ha(cp.id) AS kg_por_ha,
    cp.objetivo_kg,
    ROUND((get_produccion_total_ciclo(cp.id) / NULLIF(cp.objetivo_kg, 0) * 100), 2) AS porcentaje_cumplimiento
FROM ciclos_produccion cp
JOIN cultivos c ON cp.cultivo_id = c.id
JOIN invernaderos i ON cp.invernadero_id = i.id
WHERE cp.estado IN ('finalizado', 'activo')
ORDER BY kg_por_ha DESC;

-- ============================================================
-- 7. ESTADÍSTICAS DEL DASHBOARD
-- ============================================================

-- Métricas principales del dashboard
SELECT 
    (SELECT COUNT(*) FROM productores WHERE activo = true) AS total_productores,
    (SELECT COUNT(*) FROM invernaderos WHERE estado = 'activo') AS invernaderos_activos,
    (SELECT COUNT(*) FROM ciclos_produccion WHERE estado = 'activo') AS ciclos_activos,
    (SELECT COALESCE(SUM(cantidad), 0) FROM produccion WHERE fecha_cosecha >= date_trunc('month', CURRENT_DATE)) AS produccion_mes,
    (SELECT COALESCE(SUM(cantidad * precio_venta), 0) FROM produccion WHERE fecha_cosecha >= date_trunc('month', CURRENT_DATE)) AS ingreso_mes,
    (SELECT COALESCE(SUM(monto), 0) FROM costos WHERE fecha >= date_trunc('month', CURRENT_DATE)) AS costo_mes,
    (SELECT COUNT(*) FROM registros_semanales WHERE estado_general IN ('amarillo', 'rojo') AND fecha_registro >= date_trunc('month', CURRENT_DATE)) AS alertas_activas;

-- Producción por cultivo (último mes)
SELECT 
    c.nombre AS cultivo,
    COALESCE(SUM(p.cantidad), 0) AS total_kg,
    COUNT(p.id) AS num_cosechas
FROM cultivos c
LEFT JOIN ciclos_produccion cp ON c.id = cp.cultivo_id
LEFT JOIN produccion p ON cp.id = p.ciclo_id AND p.fecha_cosecha >= date_trunc('month', CURRENT_DATE)
GROUP BY c.nombre
ORDER BY total_kg DESC;

-- Últimas actividades realizadas
SELECT 
    a.accion,
    a.entidad,
    a.detalles,
    u.nombre AS usuario,
    a.created_at
FROM actividades a
LEFT JOIN usuarios u ON a.usuario_id = u.id
ORDER BY a.created_at DESC
LIMIT 10;

-- ============================================================
-- 8. LIMPIEZA Y MANTENIMIENTO
-- ============================================================

-- Eliminar sesiones expiradas (más de 30 días)
DELETE FROM sesiones WHERE fecha_inicio < CURRENT_DATE - INTERVAL '30 days';

-- Eliminar notificaciones leídas de más de 30 días
DELETE FROM notificaciones WHERE leida = true AND fecha_envio < CURRENT_DATE - INTERVAL '30 days';

-- Actualizar estado de ciclos finalizados (automático)
UPDATE ciclos_produccion 
SET estado = 'finalizado' 
WHERE estado = 'activo' 
  AND fecha_fin IS NOT NULL 
  AND fecha_fin < CURRENT_DATE;