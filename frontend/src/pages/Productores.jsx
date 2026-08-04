import React, { useState, useEffect } from 'react';
import { Box, Typography, Grid, Card, CardContent, Chip, Button, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Paper } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import api from '../utils/api';
import toast from 'react-hot-toast';

function Productores() {
    const [productores, setProductores] = useState([]);
    const [loading, setLoading] = useState(true);
    const [open, setOpen] = useState(false);
    const [editando, setEditando] = useState(null);
    const [formData, setFormData] = useState({
        nombre: '',
        rfc: '',
        telefono: '',
        email: '',
        direccion: '',
        notas: ''
    });

    useEffect(() => {
        cargarProductores();
    }, []);

    const cargarProductores = async () => {
        try {
            setLoading(true);
            const response = await api.get('/productores');
            setProductores(response.data || []);
        } catch (error) {
            console.error('Error al cargar productores:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleOpen = (item = null) => {
        if (item) {
            setEditando(item.id);
            setFormData({
                nombre: item.nombre || '',
                rfc: item.rfc || '',
                telefono: item.telefono || '',
                email: item.email || '',
                direccion: item.direccion || '',
                notas: item.notas || ''
            });
        } else {
            setEditando(null);
            setFormData({
                nombre: '',
                rfc: '',
                telefono: '',
                email: '',
                direccion: '',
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
                await api.put(`/productores/${editando}`, formData);
                toast.success('Productor actualizado correctamente');
            } else {
                await api.post('/productores', formData);
                toast.success('Productor creado correctamente');
            }
            handleClose();
            cargarProductores();
        } catch (error) {
            console.error('Error al guardar:', error);
            toast.error('Error al guardar');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar este productor?')) {
            try {
                await api.delete(`/productores/${id}`);
                toast.success('Productor eliminado correctamente');
                cargarProductores();
            } catch (error) {
                console.error('Error al eliminar:', error);
                toast.error('Error al eliminar');
            }
        }
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <Typography>Cargando productores...</Typography>
            </Box>
        );
    }

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 600 }}>
                        👥 Productores
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                        Gestiona los productores agrícolas
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => handleOpen()}
                    sx={{ borderRadius: 2 }}
                >
                    Nuevo Productor
                </Button>
            </Box>

            <Grid container spacing={3}>
                {productores.map((productor) => (
                    <Grid item xs={12} md={6} lg={4} key={productor.id}>
                        <Card sx={{ borderRadius: 3 }}>
                            <CardContent>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <Box>
                                        <Typography variant="h6" sx={{ fontWeight: 500 }}>
                                            {productor.nombre || 'Sin nombre'}
                                        </Typography>
                                        <Typography variant="body2" color="textSecondary">
                                            {productor.rfc || 'Sin RFC'}
                                        </Typography>
                                        <Box sx={{ mt: 1 }}>
                                            {productor.telefono && (
                                                <Chip
                                                    label={`📱 ${productor.telefono}`}
                                                    size="small"
                                                    sx={{ mr: 0.5, mb: 0.5 }}
                                                />
                                            )}
                                            {productor.email && (
                                                <Chip
                                                    label={`✉️ ${productor.email}`}
                                                    size="small"
                                                    sx={{ mb: 0.5 }}
                                                />
                                            )}
                                        </Box>
                                        {productor.direccion && (
                                            <Typography variant="caption" color="textSecondary" display="block" sx={{ mt: 1 }}>
                                                📍 {productor.direccion}
                                            </Typography>
                                        )}
                                    </Box>
                                    <Box>
                                        <IconButton size="small" onClick={() => handleOpen(productor)}>
                                            <EditIcon fontSize="small" />
                                        </IconButton>
                                        <IconButton size="small" onClick={() => handleDelete(productor.id)}>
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
                <DialogTitle>{editando ? 'Editar Productor' : 'Nuevo Productor'}</DialogTitle>
                <DialogContent>
                    <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <TextField
                            label="Nombre"
                            value={formData.nombre}
                            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                            fullWidth
                            required
                        />
                        <TextField
                            label="RFC"
                            value={formData.rfc}
                            onChange={(e) => setFormData({ ...formData, rfc: e.target.value })}
                            fullWidth
                        />
                        <TextField
                            label="Teléfono"
                            value={formData.telefono}
                            onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                            fullWidth
                        />
                        <TextField
                            label="Email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            fullWidth
                        />
                        <TextField
                            label="Dirección"
                            multiline
                            rows={2}
                            value={formData.direccion}
                            onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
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
                        disabled={!formData.nombre}
                    >
                        {editando ? 'Actualizar' : 'Crear'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}

export default Productores;