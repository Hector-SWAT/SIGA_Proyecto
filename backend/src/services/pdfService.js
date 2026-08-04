// backend/src/services/pdfService.js
const PDFDocument = require('pdfkit');

const generarReporteProduccion = (data, filtros = {}) => {
    return new Promise((resolve, reject) => {
        try {
            const doc = new PDFDocument({ margin: 50, size: 'A4' });
            const chunks = [];

            doc.on('data', chunk => chunks.push(chunk));
            doc.on('end', () => resolve(Buffer.concat(chunks)));

            // Encabezado
            doc.fontSize(20).font('Helvetica-Bold')
                .text('📊 SIGA - Reporte de Producción', { align: 'center' });
            doc.moveDown();

            // Filtros
            doc.fontSize(10).font('Helvetica')
                .text(`Cultivo: ${filtros.cultivo || 'Todos'}`, { align: 'center' })
                .text(`Período: ${filtros.fecha_inicio || 'Inicio'} - ${filtros.fecha_fin || 'Actual'}`, { align: 'center' })
                .text(`Fecha: ${new Date().toLocaleDateString()}`, { align: 'center' });
            doc.moveDown();

            // Tabla
            const tableTop = doc.y + 10;
            let y = tableTop;

            // Encabezados de tabla
            doc.fontSize(9).font('Helvetica-Bold');
            const col1 = 50, col2 = 130, col3 = 220, col4 = 310, col5 = 400, col6 = 490;

            doc.text('Cultivo', col1, y);
            doc.text('Variedad', col2, y);
            doc.text('Total (kg)', col3, y, { align: 'right' });
            doc.text('Cosechas', col4, y, { align: 'right' });
            doc.text('Precio Prom.', col5, y, { align: 'right' });
            doc.text('Ingreso Total', col6, y, { align: 'right' });

            y += 15;
            doc.moveTo(50, y).lineTo(550, y).stroke();
            y += 10;

            // Datos
            doc.fontSize(8).font('Helvetica');
            data.forEach(row => {
                if (y > 700) {
                    doc.addPage();
                    y = 50;
                    // Repetir encabezados
                    doc.fontSize(9).font('Helvetica-Bold');
                    doc.text('Cultivo', col1, y);
                    doc.text('Variedad', col2, y);
                    doc.text('Total (kg)', col3, y, { align: 'right' });
                    doc.text('Cosechas', col4, y, { align: 'right' });
                    doc.text('Precio Prom.', col5, y, { align: 'right' });
                    doc.text('Ingreso Total', col6, y, { align: 'right' });
                    y += 15;
                    doc.moveTo(50, y).lineTo(550, y).stroke();
                    y += 10;
                    doc.fontSize(8).font('Helvetica');
                }

                doc.text(row.cultivo || '-', col1, y);
                doc.text(row.variedad || '-', col2, y);
                doc.text((row.total_kg || 0).toFixed(2), col3, y, { align: 'right' });
                doc.text(String(row.num_cosechas || 0), col4, y, { align: 'right' });
                doc.text('$' + (row.precio_promedio || 0).toFixed(2), col5, y, { align: 'right' });
                doc.text('$' + (row.ingreso_total || 0).toFixed(2), col6, y, { align: 'right' });
                y += 18;
            });

            // Totales
            const totalKg = data.reduce((sum, r) => sum + (r.total_kg || 0), 0);
            const totalIngresos = data.reduce((sum, r) => sum + (r.ingreso_total || 0), 0);

            y += 10;
            doc.moveTo(50, y).lineTo(550, y).stroke();
            y += 12;
            doc.fontSize(10).font('Helvetica-Bold');
            doc.text('TOTALES', 50, y);
            doc.text(totalKg.toFixed(2), col3, y, { align: 'right' });
            doc.text('$' + totalIngresos.toFixed(2), col6, y, { align: 'right' });

            // Footer
            doc.fontSize(8).font('Helvetica');
            doc.text('SIGA - Sistema de Información y Gestión Agrícola', 50, 750, { align: 'center' });
            doc.text(`Generado: ${new Date().toLocaleString()}`, 50, 765, { align: 'center' });

            doc.end();
        } catch (error) {
            reject(error);
        }
    });
};

const generarReporteAplicaciones = (data, filtros = {}) => {
    return new Promise((resolve, reject) => {
        try {
            const doc = new PDFDocument({ margin: 50, size: 'A4' });
            const chunks = [];

            doc.on('data', chunk => chunks.push(chunk));
            doc.on('end', () => resolve(Buffer.concat(chunks)));

            doc.fontSize(20).font('Helvetica-Bold')
                .text('🧪 SIGA - Reporte de Aplicaciones', { align: 'center' });
            doc.moveDown();

            doc.fontSize(10).font('Helvetica')
                .text(`Cultivo: ${filtros.cultivo || 'Todos'}`, { align: 'center' })
                .text(`Período: ${filtros.fecha_inicio || 'Inicio'} - ${filtros.fecha_fin || 'Actual'}`, { align: 'center' })
                .text(`Fecha: ${new Date().toLocaleDateString()}`, { align: 'center' });
            doc.moveDown();

            let y = doc.y + 10;

            doc.fontSize(9).font('Helvetica-Bold');
            const col1 = 50, col2 = 120, col3 = 220, col4 = 310, col5 = 400, col6 = 490;

            doc.text('Cultivo', col1, y);
            doc.text('Producto', col2, y);
            doc.text('Función', col3, y);
            doc.text('Dosis', col4, y);
            doc.text('Fecha', col5, y);
            doc.text('Estado', col6, y);

            y += 15;
            doc.moveTo(50, y).lineTo(550, y).stroke();
            y += 10;

            doc.fontSize(8).font('Helvetica');
            data.forEach(row => {
                if (y > 700) {
                    doc.addPage();
                    y = 50;
                    doc.fontSize(9).font('Helvetica-Bold');
                    doc.text('Cultivo', col1, y);
                    doc.text('Producto', col2, y);
                    doc.text('Función', col3, y);
                    doc.text('Dosis', col4, y);
                    doc.text('Fecha', col5, y);
                    doc.text('Estado', col6, y);
                    y += 15;
                    doc.moveTo(50, y).lineTo(550, y).stroke();
                    y += 10;
                    doc.fontSize(8).font('Helvetica');
                }

                doc.text(row.cultivo_nombre || '-', col1, y);
                doc.text(row.producto_comercial || '-', col2, y);
                doc.text(row.funcion || '-', col3, y);
                doc.text(row.dosis || '-', col4, y);
                doc.text(row.fecha_aplicacion ? new Date(row.fecha_aplicacion).toLocaleDateString() : '-', col5, y);
                doc.text(row.realizado ? '✅ Realizado' : '⏳ Pendiente', col6, y);
                y += 16;
            });

            doc.fontSize(8).font('Helvetica');
            doc.text('SIGA - Sistema de Información y Gestión Agrícola', 50, 750, { align: 'center' });
            doc.text(`Generado: ${new Date().toLocaleString()}`, 50, 765, { align: 'center' });

            doc.end();
        } catch (error) {
            reject(error);
        }
    });
};

const generarReporteFinanciero = (data) => {
    return new Promise((resolve, reject) => {
        try {
            const doc = new PDFDocument({ margin: 50, size: 'A4' });
            const chunks = [];

            doc.on('data', chunk => chunks.push(chunk));
            doc.on('end', () => resolve(Buffer.concat(chunks)));

            doc.fontSize(20).font('Helvetica-Bold')
                .text('💰 SIGA - Reporte Financiero', { align: 'center' });
            doc.moveDown();

            doc.fontSize(10).font('Helvetica')
                .text(`Fecha: ${new Date().toLocaleDateString()}`, { align: 'center' });
            doc.moveDown();

            let y = doc.y + 10;

            doc.fontSize(9).font('Helvetica-Bold');
            const col1 = 50, col2 = 180, col3 = 300, col4 = 420, col5 = 490;

            doc.text('Cultivo', col1, y);
            doc.text('Ingreso Total', col2, y, { align: 'right' });
            doc.text('Costo Total', col3, y, { align: 'right' });
            doc.text('Utilidad', col4, y, { align: 'right' });
            doc.text('Rentabilidad %', col5, y, { align: 'right' });

            y += 15;
            doc.moveTo(50, y).lineTo(550, y).stroke();
            y += 10;

            doc.fontSize(8).font('Helvetica');
            data.forEach(row => {
                if (y > 700) {
                    doc.addPage();
                    y = 50;
                    doc.fontSize(9).font('Helvetica-Bold');
                    doc.text('Cultivo', col1, y);
                    doc.text('Ingreso Total', col2, y, { align: 'right' });
                    doc.text('Costo Total', col3, y, { align: 'right' });
                    doc.text('Utilidad', col4, y, { align: 'right' });
                    doc.text('Rentabilidad %', col5, y, { align: 'right' });
                    y += 15;
                    doc.moveTo(50, y).lineTo(550, y).stroke();
                    y += 10;
                    doc.fontSize(8).font('Helvetica');
                }

                doc.text(row.cultivo || '-', col1, y);
                doc.text('$' + (row.ingreso_total || 0).toFixed(2), col2, y, { align: 'right' });
                doc.text('$' + (row.costo_total || 0).toFixed(2), col3, y, { align: 'right' });
                doc.text('$' + (row.utilidad || 0).toFixed(2), col4, y, { align: 'right' });
                doc.text((row.rentabilidad || 0).toFixed(2) + '%', col5, y, { align: 'right' });
                y += 16;
            });

            doc.fontSize(8).font('Helvetica');
            doc.text('SIGA - Sistema de Información y Gestión Agrícola', 50, 750, { align: 'center' });
            doc.text(`Generado: ${new Date().toLocaleString()}`, 50, 765, { align: 'center' });

            doc.end();
        } catch (error) {
            reject(error);
        }
    });
};

const generarReporteAlertas = (data) => {
    return new Promise((resolve, reject) => {
        try {
            const doc = new PDFDocument({ margin: 50, size: 'A4' });
            const chunks = [];

            doc.on('data', chunk => chunks.push(chunk));
            doc.on('end', () => resolve(Buffer.concat(chunks)));

            doc.fontSize(20).font('Helvetica-Bold')
                .text('🚨 SIGA - Reporte de Alertas', { align: 'center' });
            doc.moveDown();

            doc.fontSize(10).font('Helvetica')
                .text(`Fecha: ${new Date().toLocaleDateString()}`, { align: 'center' });
            doc.moveDown();

            let y = doc.y + 10;

            doc.fontSize(9).font('Helvetica-Bold');
            const col1 = 50, col2 = 170, col3 = 290, col4 = 410, col5 = 490;

            doc.text('Cultivo', col1, y);
            doc.text('Problema', col2, y);
            doc.text('Tipo', col3, y);
            doc.text('Fecha', col4, y);
            doc.text('Estado', col5, y);

            y += 15;
            doc.moveTo(50, y).lineTo(550, y).stroke();
            y += 10;

            doc.fontSize(8).font('Helvetica');
            data.forEach(row => {
                if (y > 700) {
                    doc.addPage();
                    y = 50;
                    doc.fontSize(9).font('Helvetica-Bold');
                    doc.text('Cultivo', col1, y);
                    doc.text('Problema', col2, y);
                    doc.text('Tipo', col3, y);
                    doc.text('Fecha', col4, y);
                    doc.text('Estado', col5, y);
                    y += 15;
                    doc.moveTo(50, y).lineTo(550, y).stroke();
                    y += 10;
                    doc.fontSize(8).font('Helvetica');
                }

                doc.text(row.cultivo || '-', col1, y);
                doc.text(row.plaga_tipo || row.deficiencia_tipo || '-', col2, y);
                doc.text(row.tipo_alerta || '-', col3, y);
                doc.text(row.fecha_registro ? new Date(row.fecha_registro).toLocaleDateString() : '-', col4, y);
                doc.text(row.estado_general || '-', col5, y);
                y += 16;
            });

            doc.fontSize(8).font('Helvetica');
            doc.text('SIGA - Sistema de Información y Gestión Agrícola', 50, 750, { align: 'center' });
            doc.text(`Generado: ${new Date().toLocaleString()}`, 50, 765, { align: 'center' });

            doc.end();
        } catch (error) {
            reject(error);
        }
    });
};

module.exports = {
    generarReporteProduccion,
    generarReporteAplicaciones,
    generarReporteFinanciero,
    generarReporteAlertas
};