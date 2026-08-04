import React, { useState } from 'react';
import { Box, Typography, Grid, Card, CardContent, TextField, Button, Switch, FormControlLabel, Divider, Alert } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import toast from 'react-hot-toast';

function Configuracion() {
    const [config, setConfig] = useState({
        nombre: 'Ing. Yeimi Ordoñez Hernández',
        email: 'yeimi@invernaderos.com',
        telefono: '+52 123 456 7890',
        notificaciones: true,
        alertasWhatsApp: true,
        reportesAutomaticos: false,
    });

    const [cambiado, setCambiado] = useState(false);

    const handleChange = (campo, valor) => {
        setConfig({ ...config, [campo]: valor });
        setCambiado(true);
    };

    const handleGuardar = () => {
        toast.success('✅ Configuración guardada correctamente');
        setCambiado(false);
    };

    return (
        <Box>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
                ⚙️ Configuración
            </Typography>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
                Personaliza tu experiencia en SIGA
            </Typography>

            <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                    <Card sx={{ borderRadius: 3 }}>
                        <CardContent>
                            <Typography variant="h6" sx={{ mb: 2 }}>
                                👤 Perfil
                            </Typography>
                            <Grid container spacing={2}>
                                <Grid item xs={12}>
                                    <TextField
                                        fullWidth
                                        label="Nombre completo"
                                        value={config.nombre}
                                        onChange={(e) => handleChange('nombre', e.target.value)}
                                    />
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <TextField
                                        fullWidth
                                        label="Correo electrónico"
                                        type="email"
                                        value={config.email}
                                        onChange={(e) => handleChange('email', e.target.value)}
                                    />
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <TextField
                                        fullWidth
                                        label="Teléfono"
                                        value={config.telefono}
                                        onChange={(e) => handleChange('telefono', e.target.value)}
                                    />
                                </Grid>
                            </Grid>

                            <Divider sx={{ my: 3 }} />

                            <Typography variant="h6" sx={{ mb: 2 }}>
                                🔔 Notificaciones
                            </Typography>
                            <Grid container spacing={2}>
                                <Grid item xs={12}>
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={config.notificaciones}
                                                onChange={(e) => handleChange('notificaciones', e.target.checked)}
                                                color="primary"
                                            />
                                        }
                                        label="Activar notificaciones en el sistema"
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={config.alertasWhatsApp}
                                                onChange={(e) => handleChange('alertasWhatsApp', e.target.checked)}
                                                color="primary"
                                            />
                                        }
                                        label="Enviar alertas por WhatsApp"
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={config.reportesAutomaticos}
                                                onChange={(e) => handleChange('reportesAutomaticos', e.target.checked)}
                                                color="primary"
                                            />
                                        }
                                        label="Generar reportes automáticos semanales"
                                    />
                                </Grid>
                            </Grid>

                            {cambiado && (
                                <Alert severity="info" sx={{ mt: 2 }}>
                                    Tienes cambios sin guardar
                                </Alert>
                            )}

                            <Button
                                variant="contained"
                                startIcon={<SaveIcon />}
                                onClick={handleGuardar}
                                sx={{ mt: 3 }}
                                disabled={!cambiado}
                            >
                                Guardar Cambios
                            </Button>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Card sx={{ borderRadius: 3 }}>
                        <CardContent>
                            <Typography variant="h6" sx={{ mb: 2 }}>
                                ℹ️ Información
                            </Typography>
                            <Typography variant="body2" color="textSecondary">
                                <strong>SIGA v1.0.0</strong>
                            </Typography>
                            <Typography variant="caption" color="textSecondary" display="block" sx={{ mt: 1 }}>
                                Sistema de Información y Gestión Agrícola
                            </Typography>
                            <Divider sx={{ my: 2 }} />
                            <Typography variant="body2" color="textSecondary">
                                📊 {new Date().getFullYear()} - Todos los derechos reservados
                            </Typography>
                            <Typography variant="caption" color="textSecondary" display="block">
                                Desarrollado para optimizar el control de invernaderos
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
}

export default Configuracion;