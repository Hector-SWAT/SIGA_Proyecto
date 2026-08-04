import React, { useState } from 'react';
import { Box, Typography, Grid, Card, CardContent, Button, FormControl, InputLabel, Select, MenuItem, TextField, Chip, Paper, CircularProgress } from '@mui/material';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DownloadIcon from '@mui/icons-material/Download';
import api from '../utils/api';
import toast from 'react-hot-toast';

function Reportes() {
    const [loading, setLoading] = useState(false);
    const [filtros, setFiltros] = useState({
        cultivo: '',
        fecha_inicio: '',
        fecha_fin: '',
    });

    const reportesDisponibles = [
        { id: 'produccion', nombre: 'Producción por Cultivo', icon: '📊', descripcion: 'Resumen de producción por cultivo' },
        { id: 'aplicaciones', nombre: 'Aplicaciones Realizadas', icon: '🧪', descripcion: 'Historial de aplicaciones' },
        { id: 'financiero', nombre: 'Resumen Financiero', icon: '💰', descripcion: 'Análisis de costos e ingresos' },
        { id: 'alertas', nombre: 'Alertas y Problemas', icon: '🚨', descripcion: 'Alertas activas en el sistema' },
    ];

    const handleGenerar = async (tipo) => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (filtros.cultivo) params.append('cultivo', filtros.cultivo);
            if (filtros.fecha_inicio) params.append('fecha_inicio', filtros.fecha_inicio);
            if (filtros.fecha_fin) params.append('fecha_fin', filtros.fecha_fin);

            let url = '';
            switch (tipo) {
                case 'produccion':
                    url = `/reportes/produccion?${params.toString()}`;
                    break;
                case 'aplicaciones':
                    url = `/reportes/aplicaciones?${params.toString()}`;
                    break;
                case 'financiero':
                    url = `/reportes/financiero${filtros.cultivo ? `?cultivo=${filtros.cultivo}` : ''}`;
                    break;
                case 'alertas':
                    url = '/reportes/alertas';
                    break;
                default:
                    toast.error('Tipo de reporte no válido');
                    return;
            }

            // Hacer la petición para descargar el PDF
            const response = await api.get(url, {
                responseType: 'blob'
            });

            // Crear URL para descargar el archivo
            const blob = new Blob([response.data], { type: 'application/pdf' });
            const downloadUrl = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = downloadUrl;
            link.download = `reporte_${tipo}_${new Date().toISOString().split('T')[0]}.pdf`;
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(downloadUrl);

            toast.success(`📄 Reporte de ${tipo} descargado correctamente`);
        } catch (error) {
            console.error('Error al generar reporte:', error);
            if (error.response?.status === 404) {
                toast.error('No hay datos para generar este reporte');
            } else {
                toast.error('❌ Error al generar el reporte');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
                📄 Reportes
            </Typography>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
                Genera y descarga reportes de tus cultivos en formato PDF
            </Typography>

            <Paper sx={{ p: 3, borderRadius: 3, mb: 3 }}>
                <Typography variant="h6" sx={{ mb: 2 }}>
                    🔍 Filtros
                </Typography>
                <Grid container spacing={2}>
                    <Grid item xs={12} md={3}>
                        <FormControl fullWidth size="small">
                            <InputLabel>Cultivo</InputLabel>
                            <Select
                                value={filtros.cultivo}
                                onChange={(e) => setFiltros({ ...filtros, cultivo: e.target.value })}
                                label="Cultivo"
                            >
                                <MenuItem value="">Todos</MenuItem>
                                <MenuItem value="Fresa">🍓 Fresa</MenuItem>
                                <MenuItem value="Jitomate">🍅 Jitomate</MenuItem>
                                <MenuItem value="Pepino">🥒 Pepino</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <TextField
                            fullWidth
                            type="date"
                            size="small"
                            label="Fecha Inicio"
                            value={filtros.fecha_inicio}
                            onChange={(e) => setFiltros({ ...filtros, fecha_inicio: e.target.value })}
                            InputLabelProps={{ shrink: true }}
                        />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <TextField
                            fullWidth
                            type="date"
                            size="small"
                            label="Fecha Fin"
                            value={filtros.fecha_fin}
                            onChange={(e) => setFiltros({ ...filtros, fecha_fin: e.target.value })}
                            InputLabelProps={{ shrink: true }}
                        />
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <Button
                            fullWidth
                            variant="outlined"
                            onClick={() => toast.success('Filtros aplicados')}
                            sx={{ height: '40px' }}
                        >
                            Aplicar Filtros
                        </Button>
                    </Grid>
                </Grid>
            </Paper>

            <Grid container spacing={3}>
                {reportesDisponibles.map((reporte) => (
                    <Grid item xs={12} md={6} key={reporte.id}>
                        <Card sx={{ borderRadius: 3 }}>
                            <CardContent>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Box>
                                        <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 500 }}>
                                            {reporte.icon} {reporte.nombre}
                                        </Typography>
                                        <Typography variant="caption" color="textSecondary">
                                            {reporte.descripcion}
                                        </Typography>
                                        <Box sx={{ mt: 1 }}>
                                            <Chip
                                                label="PDF"
                                                size="small"
                                                sx={{ backgroundColor: '#ffcdd2', color: '#c62828' }}
                                            />
                                        </Box>
                                    </Box>
                                    <Button
                                        variant="contained"
                                        size="small"
                                        startIcon={<DownloadIcon />}
                                        onClick={() => handleGenerar(reporte.id)}
                                        disabled={loading}
                                        sx={{
                                            borderRadius: 2,
                                            backgroundColor: '#d32f2f',
                                            '&:hover': { backgroundColor: '#b71c1c' }
                                        }}
                                    >
                                        {loading ? <CircularProgress size={20} color="inherit" /> : 'Descargar PDF'}
                                    </Button>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
}

export default Reportes;