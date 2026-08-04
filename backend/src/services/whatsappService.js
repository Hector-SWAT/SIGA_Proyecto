// backend/src/services/whatsappService.js
const twilio = require('twilio');

// Configurar cliente Twilio
const client = twilio(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_AUTH_TOKEN
);

// Enviar mensaje por WhatsApp
const enviarWhatsApp = async (numero, mensaje) => {
    try {
        const message = await client.messages.create({
            body: mensaje,
            from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER}`,
            to: `whatsapp:${numero}`
        });

        console.log('WhatsApp enviado:', message.sid);
        return message;
    } catch (error) {
        console.error('Error al enviar WhatsApp:', error);
        throw error;
    }
};

// Enviar alerta de plaga
const enviarAlertaPlaga = async (numero, datos) => {
    const mensaje = `
🚨 ALERTA DE PLAGA - SIGA
🌱 Cultivo: ${datos.cultivo}
🏠 Invernadero: ${datos.invernadero}
🐛 Plaga: ${datos.plaga}
📊 Nivel: ${datos.nivel.toUpperCase()}
📅 Fecha: ${new Date().toLocaleDateString()}
📍 Ubicación: ${datos.ubicacion || 'No especificada'}

⚠️ Se recomienda actuar inmediatamente.
    `;

    return await enviarWhatsApp(numero, mensaje);
};

// Enviar recordatorio de aplicación
const enviarRecordatorioAplicacion = async (numero, datos) => {
    const mensaje = `
📋 RECORDATORIO DE APLICACIÓN - SIGA
🌱 Cultivo: ${datos.cultivo}
🧪 Producto: ${datos.producto}
📅 Fecha programada: ${new Date(datos.fecha).toLocaleDateString()}
🏠 Invernadero: ${datos.invernadero || 'No especificado'}

💡 No olvides realizar la aplicación.
    `;

    return await enviarWhatsApp(numero, mensaje);
};

// Enviar reporte semanal
const enviarReporteSemanal = async (numero, datos) => {
    const mensaje = `
📊 REPORTE SEMANAL - SIGA
📅 Semana: ${datos.semana}

📈 Producción: ${datos.produccion_total || 0} kg
🌱 Cultivos activos: ${datos.cultivos_activos || 0}
🚨 Alertas: ${datos.alertas || 0}
📋 Aplicaciones: ${datos.aplicaciones || 0}

✅ Resumen completo disponible en el sistema.
    `;

    return await enviarWhatsApp(numero, mensaje);
};

module.exports = {
    enviarWhatsApp,
    enviarAlertaPlaga,
    enviarRecordatorioAplicacion,
    enviarReporteSemanal
};