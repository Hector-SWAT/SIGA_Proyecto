import React, { useState, useEffect } from 'react';
import { Box, Typography, Grid, Card, CardContent, Chip, Button, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, TextField, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import api from '../utils/api';
import toast from 'react-hot-toast';

function Invernaderos() {
    const [invernaderos, setInvernaderos] = useState([]);
    const [productores, setProductores] = useState([]);
    const [loading, setLoading] = useState(true);
    const [open, setOpen] = useState(false);
    const [editando, setEditando] = useState(null);
    const [formData, setFormData] = useState({
        productor_id: '',
        nombre: '',
        ubicacion: '',
        superficie_ha: '',
        tipo: 'suelo',
        fecha_instalacion: '',
        notas: ''
    });

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        try {
            setLoading(true);
            const [invRes, prodRes] = await Promise.all([
                api.get('/invernaderos'),
                api.get('/productores')
            ]);
            setInvernaderos(invRes.data || []);
            setProductores(prodRes.data || []);
        } catch (error) {
            console.error('Error al cargar datos:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleOpen = (item = null) => {
        if (item) {
            setEditando(item.id);
            setFormData({
                productor_id: item.productor_id || '',
                nombre: item.nombre || '',
                ubicacion: item.ubicacion || '',
                superficie_ha: item.superficie_ha || '',
                tipo: item.tipo || 'suelo',
                fecha_instalacion: item.fecha_instalacion || '',
                notas: item.notas || ''
            });
        } else {
            setEditando(null);
            setFormData({
                productor_id: '',
                nombre: '',
                ubicacion: '',
                superficie_ha: '',
                tipo: 'suelo',
                fecha_instalacion: '',
                notas: ''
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
                await api.put(`/invernaderos/${editando}`, formData);
                toast.success('Invernadero actualizado correctamente');
            } else {
                await api.post('/invernaderos', formData);
                toast.success('Invernadero creado correctamente');
            }
            handleClose();
            cargarDatos();
        } catch (error) {
            console.error('Error al guardar:', error);
            toast.error('Error al guardar');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar este invernadero?')) {
            try {
                await api.delete(`/invernaderos/${id}`);
                toast.success('Invernadero eliminado correctamente');
                cargarDatos();
            } catch (error) {
                console.error('Error al eliminar:', error);
                toast.error('Error al eliminar');
            }
        }
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <Typography>Cargando invernaderos...</Typography>
            </Box>
        );
    }

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 600 }}>
                        🏠 Invernaderos
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                        Gestiona los invernaderos de los productores
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => handleOpen()}
                    sx={{ borderRadius: 2 }}
                >
                    Nuevo Invernadero
                </Button>
            </Box>

            <Grid container spacing={3}>
                {invernaderos.map((inv) => (
                    <Grid item xs={12} md={6} lg={4} key={inv.id}>
                        <Card sx={{ borderRadius: 3 }}>
                            <CardContent>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <Box>
                                        <Typography variant="h6" sx={{ fontWeight: 500 }}>
                                            {inv.nombre || 'Sin nombre'}
                                        </Typography>
                                        <Typography variant="body2" color="textSecondary">
                                            {inv.productor_nombre || 'Sin productor'}
                                        </Typography>
                                        <Box sx={{ mt: 1, display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                                            <Chip
                                                label={`${inv.superficie_ha || 0} ha`}
                                                size="small"
                                                sx={{ backgroundColor: '#e3f2fd', color: '#1565c0' }}
                                            />
                                            <Chip
                                                label={inv.tipo || 'Sin tipo'}
                                                size="small"
                                                sx={{ backgroundColor: '#e8f5e9', color: '#2e7d32' }}
                                            />
                                            {inv.estado === 'activo' && (
                                                <Chip
                                                    label="Activo"
                                                    size="small"
                                                    sx={{ backgroundColor: '#e8f5e9', color: '#2e7d32' }}
                                                />
                                            )}
                                        </Box>
                                        {inv.ubicacion && (
                                            <Typography variant="caption" color="textSecondary" display="block" sx={{ mt: 1 }}>
                                                📍 {inv.ubicacion}
                                            </Typography>
                                        )}
                                    </Box>
                                    <Box>
                                        <IconButton size="small" onClick={() => handleOpen(inv)}>
                                            <EditIcon fontSize="small" />
                                        </IconButton>
                                        <IconButton size="small" onClick={() => handleDelete(inv.id)}>
                                            <DeleteIcon fontSize="small" sx={{ color: '#e53935' }} />
                                        </IconButton>
                                    </Box>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
                <DialogTitle>{editando ? 'Editar Invernadero' : 'Nuevo Invernadero'}</DialogTitle>
                <DialogContent>
                    <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <FormControl fullWidth>
                            <InputLabel>Productor</InputLabel>
                            <Select
                                value={formData.productor_id}
                                onChange={(e) => setFormData({ ...formData, productor_id: e.target.value })}
                                label="Productor"
                                required
                            >
                                {productores.map((p) => (
                                    <MenuItem key={p.id} value={p.id}>
                                        {p.nombre}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <TextField
                            label="Nombre"
                            value={formData.nombre}
                            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                            fullWidth
                            required
                        />
                        <TextField
                            label="Ubicación"
                            value={formData.ubicacion}
                            onChange={(e) => setFormData({ ...formData, ubicacion: e.target.value })}
                            fullWidth
                        />
                        <TextField
                            label="Superficie (ha)"
                            type="number"
                            value={formData.superficie_ha}
                            onChange={(e) => setFormData({ ...formData, superficie_ha: e.target.value })}
                            fullWidth
                        />
                        <FormControl fullWidth>
                            <InputLabel>Tipo</InputLabel>
                            <Select
                                value={formData.tipo}
                                onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                                label="Tipo"
                            >
                                <MenuItem value="suelo">Suelo</MenuItem>
                                <MenuItem value="hidroponico">Hidropónico</MenuItem>
                                <MenuItem value="mixto">Mixto</MenuItem>
                                <MenuItem value="macrotunel">Macrotunel</MenuItem>
                            </Select>
                        </FormControl>
                        <TextField
                            type="date"
                            label="Fecha Instalación"
                            value={formData.fecha_instalacion}
                            onChange={(e) => setFormData({ ...formData, fecha_instalacion: e.target.value })}
                            InputLabelProps={{ shrink: true }}
                            fullWidth
                        />
                        <TextField
                            label="Notas"
                            multiline
                            rows={2}
                            value={formData.notas}
                            onChange={(e) => setFormData({ ...formData, notas: e.target.value })}
                            fullWidth
                        />
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancelar</Button>
                    <Button
                        onClick={handleSubmit}
                        variant="contained"
                        disabled={!formData.nombre || !formData.productor_id}
                    >
                        {editando ? 'Actualizar' : 'Crear'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}

export default Invernaderos;