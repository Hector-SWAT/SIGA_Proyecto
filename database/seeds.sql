-- ============================================================
-- SIGA - DATOS DE EJEMPLO (SEEDS)
-- ============================================================

-- ============================================================
-- 1. USUARIOS
-- ============================================================
-- Contraseña: admin123 (hash generado con bcrypt)
INSERT INTO usuarios (nombre, email, password_hash, rol, telefono) VALUES
('Ing. Yeimi Ordoñez Hernández', 'admin@siga.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.Mr/.cZxV2jHk.X4cR6VK5VXJ8VYVx8W', 'admin', '+52 123 456 7890'),
('Ing. Agrónomo', 'ingeniero@siga.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.Mr/.cZxV2jHk.X4cR6VK5VXJ8VYVx8W', 'ingeniero', '+52 987 654 3210'),
('Productor Demo', 'productor@siga.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.Mr/.cZxV2jHk.X4cR6VK5VXJ8VYVx8W', 'productor', '+52 555 123 4567'),
('Aplicador Demo', 'aplicador@siga.com', '$2a$10$N9qo8uLOickgx2ZMRZoMy.Mr/.cZxV2jHk.X4cR6VK5VXJ8VYVx8W', 'aplicador', '+52 555 987 6543');

-- ============================================================
-- 2. PRODUCTORES
-- ============================================================
INSERT INTO productores (nombre, rfc, telefono, email, direccion) VALUES
('Productor Villa Verde', 'PVV123456789', '+52 555 111 2222', 'villaverde@email.com', 'Villa Cuauhtémoc, Estado de México'),
('Productor El Paraíso', 'PEP123456789', '+52 555 333 4444', 'elparaiso@email.com', 'Toluca, Estado de México'),
('Productor La Esperanza', 'PLE123456789', '+52 555 555 6666', 'laesperanza@email.com', 'Zinacantepec, Estado de México');

-- ============================================================
-- 3. INVERNADEROS
-- ============================================================
INSERT INTO invernaderos (productor_id, nombre, ubicacion, superficie_ha, tipo, fecha_instalacion) VALUES
(1, 'Villa Verde - Microtunel 1', 'Lote 1, Villa Cuauhtémoc', 0.10, 'macrotunel', '2025-01-15'),
(1, 'Villa Verde - Microtunel 2', 'Lote 2, Villa Cuauhtémoc', 0.15, 'macrotunel', '2025-02-20'),
(2, 'El Paraíso - Invernadero A', 'Lote 3, Toluca', 0.50, 'hidroponico', '2024-11-10'),
(3, 'La Esperanza - Invernadero 1', 'Lote 4, Zinacantepec', 0.30, 'suelo', '2025-06-01');

-- ============================================================
-- 4. CULTIVOS
-- ============================================================
INSERT INTO cultivos (nombre, variedad, tipo, ciclo_dias, temporada, descripcion) VALUES
('Fresa', 'San Andreas', 'fresa', 90, 'todo_el_año', 'Variedad de fresa con alta productividad y frutos de tamaño mediano'),
('Fresa', 'Albion', 'fresa', 95, 'todo_el_año', 'Variedad de fresa con frutos grandes y dulces'),
('Jitomate', 'Aguamiel', 'jitomate', 120, 'primavera-verano', 'Jitomate saladette de alto rendimiento'),
('Jitomate', 'Cherry', 'jitomate', 100, 'primavera-verano', 'Jitomate cherry dulce y de tamaño pequeño'),
('Pepino', 'Europeo', 'pepino', 70, 'verano-otoño', 'Pepino largo y sin espinas, ideal para ensaladas'),
('Pepino', 'Americano', 'pepino', 65, 'verano-otoño', 'Pepino corto con espinas, ideal para conservas');

-- ============================================================
-- 5. CICLOS DE PRODUCCIÓN
-- ============================================================
INSERT INTO ciclos_produccion (invernadero_id, cultivo_id, nombre, fecha_inicio, fecha_fin, estado, objetivo_kg, superficie_sembrada_ha) VALUES
(1, 1, 'Ciclo Fresa San Andreas - Villa Verde', '2026-01-15', NULL, 'activo', 500, 0.10),
(2, 3, 'Ciclo Jitomate Aguamiel - Villa Verde', '2026-02-01', NULL, 'activo', 800, 0.15),
(3, 5, 'Ciclo Pepino Europeo - El Paraíso', '2026-03-01', '2026-06-30', 'finalizado', 1200, 0.50),
(4, 2, 'Ciclo Fresa Albion - La Esperanza', '2026-04-15', NULL, 'activo', 400, 0.30);

-- ============================================================
-- 6. REGISTROS SEMANALES (Ejemplo)
-- ============================================================
INSERT INTO registros_semanales (ciclo_id, fecha_registro, ph, conductividad_ec, temperatura, humedad, plaga_tipo, plaga_nivel, plaga_observaciones, deficiencia_tipo, deficiencia_nivel, estado_general, observaciones) VALUES
(1, '2026-07-01', 6.2, 1.8, 22.5, 65, 'Araña Roja', 'medio', 'Presencia en hojas inferiores', NULL, NULL, 'amarillo', 'Iniciar control con Avolant'),
(1, '2026-07-08', 6.5, 2.0, 23.0, 60, 'Araña Roja', 'bajo', 'Control efectivo', NULL, NULL, 'verde', 'Cultivo recuperándose'),
(2, '2026-07-01', 6.8, 2.2, 24.0, 55, NULL, NULL, NULL, 'Fósforo', 'medio', 'amarillo', 'Hojas amoratadas en plantas jóvenes'),
(2, '2026-07-08', 6.7, 2.1, 23.5, 58, NULL, NULL, NULL, 'Fósforo', 'bajo', 'verde', 'Aplicación de Fosfacel 800 completada'),
(3, '2026-06-15', 6.0, 1.5, 21.0, 70, 'Caracoles', 'alto', 'Afectando plantas jóvenes', NULL, NULL, 'rojo', 'Aplicación urgente de Tapps´o');

-- ============================================================
-- 7. APLICACIONES (RECETAS)
-- ============================================================
INSERT INTO aplicaciones (ciclo_id, fecha_aplicacion, fecha_programada, producto_comercial, ingrediente_activo, funcion, problema_erradicar, dosis, metodo_aplicacion, volumen_agua_l, costo_insumo, realizado, fecha_realizacion, observaciones) VALUES
(1, '2026-07-02', '2026-07-01', 'Avolant', 'Fenpyroximate', 'acaricida', 'Araña Roja', '1ml/L', 'asperjado', 200, 350.00, true, '2026-07-02', 'Aplicación al atardecer'),
(1, '2026-07-09', '2026-07-08', 'Ultrabin', 'Azoxystrobin', 'fungicida', 'Problema fúngico', '1ml/L', 'asperjado', 200, 280.00, true, '2026-07-09', 'Aplicación preventiva'),
(2, '2026-07-03', '2026-07-02', 'Fosfacel 800', 'Fertilizante orgánico', 'fertilizante', 'Deficiencia de Fósforo', '1gr/L', 'asperjado', 300, 400.00, true, '2026-07-03', 'Aplicación foliar'),
(2, '2026-07-05', '2026-07-04', 'Promesol 5x', 'ECCA Carborxy', 'acondicionador', 'Compactación de suelo', '750 ml/1000mtrs', 'riego', 500, 550.00, false, NULL, 'Programada para riego'),
(3, '2026-06-16', '2026-06-15', 'Tapps´o', 'Metaldehido', 'molusquicida', 'Caracoles', '3-5 grs/planta', 'fisico', NULL, 200.00, true, '2026-06-16', 'Aplicación directa al suelo');

-- ============================================================
-- 8. PRODUCCIÓN (COSECHAS)
-- ============================================================
INSERT INTO produccion (ciclo_id, fecha_cosecha, cantidad, unidad_medida, calidad, precio_venta, destino, observaciones) VALUES
(1, '2026-07-15', 120, 'cajas', 'primera', 180, 'venta', 'Cosecha de calidad excelente'),
(1, '2026-07-22', 95, 'cajas', 'primera', 180, 'venta', 'Cosecha ligeramente menor'),
(2, '2026-07-20', 2.5, 'ton', 'primera', 850, 'venta', 'Primera cosecha de jitomate'),
(3, '2026-06-30', 1.8, 'ton', 'segunda', 600, 'venta', 'Cosecha final del ciclo'),
(4, '2026-07-10', 80, 'cajas', 'primera', 190, 'venta', 'Inicio de cosecha de fresa Albion');

-- ============================================================
-- 9. INSUMOS
-- ============================================================
INSERT INTO insumos (nombre, tipo, ingrediente_activo, unidad_medida, costo_unitario, stock_actual, stock_minimo, proveedor, ubicacion) VALUES
('Avolant', 'acaricida', 'Fenpyroximate', 'l', 350.00, 5, 2, 'Agroquímicos del Valle', 'Almacén A'),
('Ultrabin', 'fungicida', 'Azoxystrobin', 'l', 280.00, 8, 3, 'Agroquímicos del Valle', 'Almacén A'),
('Fosfacel 800', 'fertilizante', 'Fertilizante orgánico', 'kg', 400.00, 10, 5, 'Fertilizantes Naturales', 'Almacén B'),
('Promesol 5x', 'acondicionador', 'ECCA Carborxy', 'l', 550.00, 4, 2, 'Innovación Agrícola', 'Almacén B'),
('Tapps´o', 'plaguicida', 'Metaldehido', 'kg', 200.00, 3, 1, 'Control de Plagas', 'Almacén A'),
('CaBo Zinc', 'fertilizante', 'Fertilizante', 'l', 250.00, 6, 3, 'Nutrientes Orgánicos', 'Almacén B');

-- ============================================================
-- 10. COSTOS
-- ============================================================
INSERT INTO costos (ciclo_id, concepto, categoria, monto, fecha, observaciones) VALUES
(1, 'Compra de insumos - Avolant', 'insumos', 350.00, '2026-07-01', 'Compra de 1L de Avolant'),
(1, 'Mano de obra - Aplicación', 'mano_obra', 200.00, '2026-07-02', 'Pago a aplicador'),
(2, 'Compra de insumos - Fosfacel 800', 'insumos', 400.00, '2026-07-03', 'Compra de 1kg de Fosfacel 800'),
(2, 'Mano de obra - Aplicación', 'mano_obra', 250.00, '2026-07-03', 'Pago a aplicador'),
(3, 'Compra de insumos - Tapps´o', 'insumos', 200.00, '2026-06-16', 'Compra de 1kg de Tapps´o'),
(4, 'Insumos generales', 'insumos', 500.00, '2026-07-01', 'Compra mensual de insumos');

-- ============================================================
-- 11. NOTIFICACIONES
-- ============================================================
INSERT INTO notificaciones (usuario_id, tipo, titulo, mensaje, prioridad) VALUES
(1, 'alerta', '🚨 Alerta de Plaga - Fresa', 'Se detectó Araña Roja en el cultivo de Fresa San Andreas. Nivel: MEDIO', 'alta'),
(1, 'alerta', '⚠️ Deficiencia Nutricional', 'Deficiencia de Fósforo detectada en Jitomate Aguamiel', 'media'),
(1, 'recordatorio', '📋 Aplicación Programada', 'Aplicación de Promesol 5x programada para mañana', 'media'),
(2, 'informacion', '📊 Reporte Semanal', 'Reporte semanal de producción disponible', 'baja');

-- ============================================================
-- 12. CONFIGURACIÓN
-- ============================================================
INSERT INTO configuracion (clave, valor, tipo, descripcion) VALUES
('sistema_nombre', 'SIGA', 'string', 'Nombre del sistema'),
('sistema_version', '1.0.0', 'string', 'Versión del sistema'),
('notificaciones_whatsapp', 'true', 'boolean', 'Activar notificaciones por WhatsApp'),
('reportes_automaticos', 'false', 'boolean', 'Generar reportes automáticos'),
('whatsapp_numero_default', '+521234567890', 'string', 'Número por defecto para WhatsApp'),
('idioma', 'es', 'string', 'Idioma del sistema'),
('zona_horaria', 'America/Mexico_City', 'string', 'Zona horaria del sistema');

-- ============================================================
-- 13. ACTIVIDADES (Auditoría)
-- ============================================================
INSERT INTO actividades (usuario_id, accion, entidad, detalles) VALUES
(1, 'login', 'usuario', '{"email": "admin@siga.com"}'),
(1, 'insert', 'registros_semanales', '{"ciclo_id": 1}'),
(1, 'update', 'aplicaciones', '{"aplicacion_id": 1, "status": "realizado"}');

-- ============================================================
-- VERIFICAR DATOS INSERTADOS
-- ============================================================
SELECT '✅ Seeds insertados correctamente' AS resultado;
SELECT COUNT(*) AS total_usuarios FROM usuarios;
SELECT COUNT(*) AS total_productores FROM productores;
SELECT COUNT(*) AS total_invernaderos FROM invernaderos;
SELECT COUNT(*) AS total_cultivos FROM cultivos;
SELECT COUNT(*) AS total_ciclos FROM ciclos_produccion;