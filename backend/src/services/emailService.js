// backend/src/services/emailService.js
const nodemailer = require('nodemailer');

// Configurar transporte
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: process.env.SMTP_PORT || 587,
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD
    }
});

// Enviar email con reporte
const enviarReporte = async (email, pdfBuffer, nombreReporte) => {
    try {
        const info = await transporter.sendMail({
            from: `"SIGA" <${process.env.SMTP_USER}>`,
            to: email,
            subject: `📊 Reporte SIGA - ${nombreReporte}`,
            html: `
                <h1>📊 Reporte SIGA</h1>
                <p>Adjunto encontrarás el reporte generado por el sistema SIGA.</p>
                <p><strong>Reporte:</strong> ${nombreReporte}</p>
                <p><strong>Fecha:</strong> ${new Date().toLocaleDateString()}</p>
                <br>
                <p>Saludos,</p>
                <p><strong>SIGA - Sistema de Información y Gestión Agrícola</strong></p>
            `,
            attachments: [
                {
                    filename: `${nombreReporte}.pdf`,
                    content: pdfBuffer,
                    contentType: 'application/pdf'
                }
            ]
        });

        console.log('Email enviado:', info.messageId);
        return info;
    } catch (error) {
        console.error('Error al enviar email:', error);
        throw error;
    }
};

// Enviar notificación simple
const enviarNotificacion = async (email, asunto, mensaje) => {
    try {
        const info = await transporter.sendMail({
            from: `"SIGA" <${process.env.SMTP_USER}>`,
            to: email,
            subject: asunto,
            html: `
                <h2>🔔 Notificación SIGA</h2>
                <p>${mensaje}</p>
                <br>
                <p>Saludos,</p>
                <p><strong>SIGA - Sistema de Información y Gestión Agrícola</strong></p>
            `
        });

        console.log('Notificación enviada:', info.messageId);
        return info;
    } catch (error) {
        console.error('Error al enviar notificación:', error);
        throw error;
    }
};

module.exports = {
    enviarReporte,
    enviarNotificacion
};