import React, { useState, useEffect } from 'react';
import { Box, Typography, Grid, Card, CardContent, Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, TextField, FormControl, InputLabel, Select, MenuItem, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import api from '../utils/api';
import toast from 'react-hot-toast';

// Colores para cada cultivo
const COLORS = {
    fresa: '#E91E63',
    jitomate: '#D32F2F',
    pepino: '#43A047',
    default: '#78909C'
};

function Produccion() {
    const [produccion, setProduccion] = useState([]);
    const [loading, setLoading] = useState(true);
    const [open, setOpen] = useState(false);
    const [editando, setEditando] = useState(null);
    const [cultivos, setCultivos] = useState([]);
    const [formData, setFormData] = useState({
        ciclo_id: '',
        fecha_cosecha: new Date().toISOString().split('T')[0],
        cantidad: '',
        unidad_medida: 'kg',
        calidad: 'primera',
        precio_venta: '',
        destino: 'venta',
        observaciones: ''
    });

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        try {
            setLoading(true);
            const [prodRes, cultivosRes] = await Promise.all([
                api.get('/produccion'),
                api.get('/cultivos')
            ]);
            setProduccion(prodRes.data);
            setCultivos(cultivosRes.data);
        } catch (error) {
            console.error('Error al cargar datos:', error);
            toast.error('Error al cargar datos');
        } finally {
            setLoading(false);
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

    const handleOpen = (item = null) => {
        if (item) {
            setEditando(item.id);
            setFormData({
                ciclo_id: item.ciclo_id || '',
                fecha_cosecha: item.fecha_cosecha || new Date().toISOString().split('T')[0],
                cantidad: item.cantidad || '',
                unidad_medida: item.unidad_medida || 'kg',
                calidad: item.calidad || 'primera',
                precio_venta: item.precio_venta || '',
                destino: item.destino || 'venta',
                observaciones: item.observaciones || ''
            });
        } else {
            setEditando(null);
            setFormData({
                ciclo_id: '',
                fecha_cosecha: new Date().toISOString().split('T')[0],
                cantidad: '',
                unidad_medida: 'kg',
                calidad: 'primera',
                precio_venta: '',
                destino: 'venta',
                observaciones: ''
            });
        }
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setEditando(null);
    };

    const handleSubmit = async () => {
        try {
            if (editando) {
                await api.put(`/produccion/${editando}`, formData);
                toast.success('Cosecha actualizada correctamente');
            } else {
                await api.post('/produccion', formData);
                toast.success('Cosecha registrada correctamente');
            }
            handleClose();
            cargarDatos();
        } catch (error) {
            console.error('Error al guardar:', error);
            toast.error('Error al guardar');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar esta cosecha?')) {
            try {
                await api.delete(`/produccion/${id}`);
                toast.success('Cosecha eliminada correctamente');
                cargarDatos();
            } catch (error) {
                console.error('Error al eliminar:', error);
                toast.error('Error al eliminar');
            }
        }
    };

    const totalKg = produccion.reduce((sum, item) => {
        if (item.unidad_medida === 'ton') return sum + item.cantidad * 1000;
        if (item.unidad_medida === 'cajas') return sum + item.cantidad * 5;
        return sum + (item.cantidad || 0);
    }, 0);

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <Typography>Cargando producción...</Typography>
            </Box>
        );
    }

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 600 }}>
                        📦 Producción
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                        Registra y controla las cosechas
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => handleOpen()}
                    sx={{ borderRadius: 2 }}
                >
                    Nueva Cosecha
                </Button>
            </Box>

            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid item xs={12} md={4}>
                    <Card sx={{ borderRadius: 3 }}>
                        <CardContent>
                            <Typography variant="subtitle2" color="textSecondary">Total Producción</Typography>
                            <Typography variant="h4" sx={{ fontWeight: 600, color: '#2e7d32' }}>
                                {totalKg.toFixed(1)} kg
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} md={4}>
                    <Card sx={{ borderRadius: 3 }}>
                        <CardContent>
                            <Typography variant="subtitle2" color="textSecondary">Cosechas Registradas</Typography>
                            <Typography variant="h4" sx={{ fontWeight: 600, color: '#1565c0' }}>
                                {produccion.length}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} md={4}>
                    <Card sx={{ borderRadius: 3 }}>
                        <CardContent>
                            <Typography variant="subtitle2" color="textSecondary">Ingreso Estimado</Typography>
                            <Typography variant="h4" sx={{ fontWeight: 600, color: '#6a1b9a' }}>
                                ${produccion.reduce((sum, p) => sum + (p.cantidad || 0) * (p.precio_venta || 0), 0).toFixed(2)}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
                <Table>
                    <TableHead>
                        <TableRow sx={{ backgroundColor: '#f5f7fa' }}>
                            <TableCell>Cultivo</TableCell>
                            <TableCell>Fecha</TableCell>
                            <TableCell align="right">Cantidad</TableCell>
                            <TableCell>Unidad</TableCell>
                            <TableCell>Calidad</TableCell>
                            <TableCell align="right">Precio</TableCell>
                            <TableCell align="right">Total</TableCell>
                            <TableCell align="center">Acciones</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {produccion.map((item) => {
                            const color = getColorByCultivo(item.cultivo_nombre);
                            return (
                                <TableRow key={item.id}>
                                    <TableCell>
                                        <Chip
                                            label={item.cultivo_nombre || 'Sin nombre'}
                                            size="small"
                                            sx={{
                                                backgroundColor: color + '20',
                                                color: color,
                                                fontWeight: 600,
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell>{item.fecha_cosecha}</TableCell>
                                    <TableCell align="right">{item.cantidad}</TableCell>
                                    <TableCell>{item.unidad_medida}</TableCell>
                                    <TableCell>
                                        <Chip
                                            label={item.calidad}
                                            size="small"
                                            sx={{
                                                backgroundColor: item.calidad === 'primera' ? '#e8f5e9' : '#fff3e0',
                                                color: item.calidad === 'primera' ? '#2e7d32' : '#e65100',
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell align="right">${item.precio_venta}</TableCell>
                                    <TableCell align="right">${((item.cantidad || 0) * (item.precio_venta || 0)).toFixed(2)}</TableCell>
                                    <TableCell align="center">
                                        <IconButton size="small" onClick={() => handleOpen(item)}>
                                            <EditIcon fontSize="small" />
                                        </IconButton>
                                        <IconButton size="small" onClick={() => handleDelete(item.id)}>
                                            <DeleteIcon fontSize="small" sx={{ color: '#e53935' }} />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
                <DialogTitle>{editando ? 'Editar Cosecha' : 'Registrar Cosecha'}</DialogTitle>
                <DialogContent>
                    <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <FormControl fullWidth>
                            <InputLabel>Cultivo</InputLabel>
                            <Select
                                value={formData.ciclo_id}
                                onChange={(e) => setFormData({ ...formData, ciclo_id: e.target.value })}
                                label="Cultivo"
                            >
                                {cultivos.map((c) => (
                                    <MenuItem key={c.id} value={c.id}>
                                        {c.nombre} - {c.variedad || 'Sin variedad'}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <TextField
                            type="date"
                            label="Fecha"
                            value={formData.fecha_cosecha}
                            onChange={(e) => setFormData({ ...formData, fecha_cosecha: e.target.value })}
                            InputLabelProps={{ shrink: true }}
                        />
                        <TextField
                            type="number"
                            label="Cantidad"
                            value={formData.cantidad}
                            onChange={(e) => setFormData({ ...formData, cantidad: e.target.value })}
                        />
                        <FormControl fullWidth>
                            <InputLabel>Unidad</InputLabel>
                            <Select
                                value={formData.unidad_medida}
                                onChange={(e) => setFormData({ ...formData, unidad_medida: e.target.value })}
                                label="Unidad"
                            >
                                <MenuItem value="kg">Kilogramos</MenuItem>
                                <MenuItem value="ton">Toneladas</MenuItem>
                                <MenuItem value="cajas">Cajas</MenuItem>
                                <MenuItem value="piezas">Piezas</MenuItem>
                            </Select>
                        </FormControl>
                        <FormControl fullWidth>
                            <InputLabel>Calidad</InputLabel>
                            <Select
                                value={formData.calidad}
                                onChange={(e) => setFormData({ ...formData, calidad: e.target.value })}
                                label="Calidad"
                            >
                                <MenuItem value="primera">Primera</MenuItem>
                                <MenuItem value="segunda">Segunda</MenuItem>
                                <MenuItem value="tercera">Tercera</MenuItem>
                            </Select>
                        </FormControl>
                        <TextField
                            type="number"
                            label="Precio por unidad"
                            value={formData.precio_venta}
                            onChange={(e) => setFormData({ ...formData, precio_venta: e.target.value })}
                        />
                        <FormControl fullWidth>
                            <InputLabel>Destino</InputLabel>
                            <Select
                                value={formData.destino}
                                onChange={(e) => setFormData({ ...formData, destino: e.target.value })}
                                label="Destino"
                            >
                                <MenuItem value="venta">Venta</MenuItem>
                                <MenuItem value="procesamiento">Procesamiento</MenuItem>
                                <MenuItem value="autoconsumo">Autoconsumo</MenuItem>
                            </Select>
                        </FormControl>
                        <TextField
                            label="Observaciones"
                            multiline
                            rows={2}
                            value={formData.observaciones}
                            onChange={(e) => setFormData({ ...formData, observaciones: e.target.value })}
                        />
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancelar</Button>
                    <Button
                        onClick={handleSubmit}
                        variant="contained"
                        disabled={!formData.ciclo_id || !formData.cantidad || !formData.precio_venta}
                    >
                        {editando ? 'Actualizar' : 'Registrar'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}

export default Produccion;