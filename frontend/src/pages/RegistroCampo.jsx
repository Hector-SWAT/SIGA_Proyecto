import React, { useState, useEffect } from 'react';
import { Box, Typography, Grid, Card, CardContent, Paper, TextField, Button, FormControl, InputLabel, Select, MenuItem, Chip, Alert } from '@mui/material';
import api from '../utils/api';
import toast from 'react-hot-toast';

// Colores para cada cultivo
const COLORS = {
    fresa: '#E91E63',
    jitomate: '#D32F2F',
    pepino: '#43A047',
    default: '#78909C'
};

function RegistroCampo() {
    const [loading, setLoading] = useState(false);
    const [ciclos, setCiclos] = useState([]);
    const [formData, setFormData] = useState({
        ciclo_id: '',
        fecha_registro: new Date().toISOString().split('T')[0],
        ph: '',
        conductividad_ec: '',
        temperatura: '',
        humedad: '',
        plaga_tipo: '',
        plaga_nivel: '',
        plaga_observaciones: '',
        deficiencia_tipo: '',
        deficiencia_nivel: '',
        deficiencia_observaciones: '',
        estado_general: 'verde',
        observaciones: ''
    });

    useEffect(() => {
        cargarCiclos();
    }, []);

    const cargarCiclos = async () => {
        try {
            const response = await api.get('/dashboard/ciclos-activos');
            setCiclos(response.data || []);
        } catch (error) {
            console.error('Error al cargar ciclos:', error);
        }
    };

    const getColorByCultivo = (nombre) => {
        if (!nombre) return COLORS.default;
        const lower = nombre.toLowerCase();
        if (lower.includes('fresa')) return COLORS.fresa;
        if (lower.includes('jitomate') || lower.includes('tomate')) return COLORS.jitomate;
        if (lower.includes('pepino')) return COLORS.pepino;
        return COLORS.default;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await api.post('/registro', formData);
            toast.success('✅ Registro guardado correctamente');
            setFormData({
                ...formData,
                ph: '',
                conductividad_ec: '',
                temperatura: '',
                humedad: '',
                plaga_tipo: '',
                plaga_nivel: '',
                plaga_observaciones: '',
                deficiencia_tipo: '',
                deficiencia_nivel: '',
                deficiencia_observaciones: '',
                observaciones: ''
            });
        } catch (error) {
            console.error('Error al guardar registro:', error);
            toast.error('❌ Error al guardar el registro');
        } finally {
            setLoading(false);
        }
    };

    const selectedCiclo = ciclos.find(c => c.ciclo_id === parseInt(formData.ciclo_id));

    return (
        <Box>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
                📱 Registro en Campo
            </Typography>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
                Registra datos directamente desde el campo
            </Typography>

            <Paper sx={{ p: 4, borderRadius: 3 }}>
                <form onSubmit={handleSubmit}>
                    <Grid container spacing={3}>
                        <Grid item xs={12} md={6}>
                            <FormControl fullWidth>
                                <InputLabel>Ciclo de Producción</InputLabel>
                                <Select
                                    value={formData.ciclo_id}
                                    onChange={(e) => setFormData({ ...formData, ciclo_id: e.target.value })}
                                    label="Ciclo de Producción"
                                    required
                                >
                                    {ciclos.map((ciclo) => (
                                        <MenuItem key={ciclo.ciclo_id} value={ciclo.ciclo_id}>
                                            {ciclo.cultivo} - {ciclo.invernadero}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <TextField
                                fullWidth
                                type="date"
                                label="Fecha"
                                value={formData.fecha_registro}
                                onChange={(e) => setFormData({ ...formData, fecha_registro: e.target.value })}
                                InputLabelProps={{ shrink: true }}
                                required
                            />
                        </Grid>

                        {selectedCiclo && (
                            <Grid item xs={12}>
                                <Alert severity="info" sx={{ mb: 2 }}>
                                    <strong>Cultivo:</strong> {selectedCiclo.cultivo} |
                                    <strong> Invernadero:</strong> {selectedCiclo.invernadero} |
                                    <strong> Productor:</strong> {selectedCiclo.productor}
                                </Alert>
                            </Grid>
                        )}

                        <Grid item xs={12}>
                            <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                                📊 Parámetros
                            </Typography>
                        </Grid>

                        <Grid item xs={6} md={3}>
                            <TextField
                                fullWidth
                                type="number"
                                label="pH"
                                value={formData.ph}
                                onChange={(e) => setFormData({ ...formData, ph: e.target.value })}
                                step="0.1"
                            />
                        </Grid>
                        <Grid item xs={6} md={3}>
                            <TextField
                                fullWidth
                                type="number"
                                label="EC (μS/cm)"
                                value={formData.conductividad_ec}
                                onChange={(e) => setFormData({ ...formData, conductividad_ec: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={6} md={3}>
                            <TextField
                                fullWidth
                                type="number"
                                label="Temperatura °C"
                                value={formData.temperatura}
                                onChange={(e) => setFormData({ ...formData, temperatura: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={6} md={3}>
                            <TextField
                                fullWidth
                                type="number"
                                label="Humedad %"
                                value={formData.humedad}
                                onChange={(e) => setFormData({ ...formData, humedad: e.target.value })}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                                🐛 Plagas
                            </Typography>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <FormControl fullWidth>
                                <InputLabel>Tipo de Plaga</InputLabel>
                                <Select
                                    value={formData.plaga_tipo}
                                    onChange={(e) => setFormData({ ...formData, plaga_tipo: e.target.value })}
                                    label="Tipo de Plaga"
                                >
                                    <MenuItem value="">Ninguna</MenuItem>
                                    <MenuItem value="Araña Roja">Araña Roja</MenuItem>
                                    <MenuItem value="Caracoles">Caracoles</MenuItem>
                                    <MenuItem value="Pulgones">Pulgones</MenuItem>
                                    <MenuItem value="Mosca Blanca">Mosca Blanca</MenuItem>
                                    <MenuItem value="Trips">Trips</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <FormControl fullWidth>
                                <InputLabel>Nivel de Plaga</InputLabel>
                                <Select
                                    value={formData.plaga_nivel}
                                    onChange={(e) => setFormData({ ...formData, plaga_nivel: e.target.value })}
                                    label="Nivel de Plaga"
                                >
                                    <MenuItem value="">Sin nivel</MenuItem>
                                    <MenuItem value="bajo">🟢 Bajo</MenuItem>
                                    <MenuItem value="medio">🟡 Medio</MenuItem>
                                    <MenuItem value="alto">🔴 Alto</MenuItem>
                                    <MenuItem value="critico">🔴 Crítico</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Observaciones de Plaga"
                                multiline
                                rows={2}
                                value={formData.plaga_observaciones}
                                onChange={(e) => setFormData({ ...formData, plaga_observaciones: e.target.value })}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                                🌿 Deficiencias Nutricionales
                            </Typography>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <FormControl fullWidth>
                                <InputLabel>Tipo de Deficiencia</InputLabel>
                                <Select
                                    value={formData.deficiencia_tipo}
                                    onChange={(e) => setFormData({ ...formData, deficiencia_tipo: e.target.value })}
                                    label="Tipo de Deficiencia"
                                >
                                    <MenuItem value="">Ninguna</MenuItem>
                                    <MenuItem value="Nitrógeno">Nitrógeno</MenuItem>
                                    <MenuItem value="Fósforo">Fósforo</MenuItem>
                                    <MenuItem value="Potasio">Potasio</MenuItem>
                                    <MenuItem value="Calcio">Calcio</MenuItem>
                                    <MenuItem value="Magnesio">Magnesio</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <FormControl fullWidth>
                                <InputLabel>Nivel de Deficiencia</InputLabel>
                                <Select
                                    value={formData.deficiencia_nivel}
                                    onChange={(e) => setFormData({ ...formData, deficiencia_nivel: e.target.value })}
                                    label="Nivel de Deficiencia"
                                >
                                    <MenuItem value="">Sin nivel</MenuItem>
                                    <MenuItem value="bajo">🟢 Bajo</MenuItem>
                                    <MenuItem value="medio">🟡 Medio</MenuItem>
                                    <MenuItem value="alto">🔴 Alto</MenuItem>
                                    <MenuItem value="critico">🔴 Crítico</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Observaciones de Deficiencia"
                                multiline
                                rows={2}
                                value={formData.deficiencia_observaciones}
                                onChange={(e) => setFormData({ ...formData, deficiencia_observaciones: e.target.value })}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                                📈 Estado del Cultivo
                            </Typography>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <FormControl fullWidth>
                                <InputLabel>Estado General</InputLabel>
                                <Select
                                    value={formData.estado_general}
                                    onChange={(e) => setFormData({ ...formData, estado_general: e.target.value })}
                                    label="Estado General"
                                >
                                    <MenuItem value="verde">🟢 Verde - Sano</MenuItem>
                                    <MenuItem value="amarillo">🟡 Amarillo - Atención</MenuItem>
                                    <MenuItem value="rojo">🔴 Rojo - Crítico</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>

                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Observaciones Generales"
                                multiline
                                rows={3}
                                value={formData.observaciones}
                                onChange={(e) => setFormData({ ...formData, observaciones: e.target.value })}
                                placeholder="Detalles adicionales del cultivo..."
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <Button
                                fullWidth
                                type="submit"
                                variant="contained"
                                disabled={loading || !formData.ciclo_id}
                                sx={{
                                    py: 1.5,
                                    borderRadius: 2,
                                    backgroundColor: '#2e7d32',
                                    '&:hover': { backgroundColor: '#1b5e20' },
                                }}
                            >
                                {loading ? 'Guardando...' : '💾 Guardar Registro'}
                            </Button>
                        </Grid>
                    </Grid>
                </form>
            </Paper>
        </Box>
    );
}

export default RegistroCampo;