import React, { useState, useEffect } from 'react';
import { Box, Typography, Grid, Card, CardContent, Chip, Button, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, TextField, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import api from '../utils/api';
import toast from 'react-hot-toast';

// Colores para cada cultivo
const COLORS = {
    fresa: '#E91E63',      // Rosa fresa
    jitomate: '#D32F2F',   // Rojo tomate
    pepino: '#43A047',     // Verde pepino
    default: '#78909C'
};

function Cultivos() {
    const [cultivos, setCultivos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [open, setOpen] = useState(false);
    const [editando, setEditando] = useState(null);
    const [formData, setFormData] = useState({
        nombre: '',
        variedad: '',
        tipo: '',
        ciclo_dias: '',
        temporada: '',
        descripcion: ''
    });

    useEffect(() => {
        cargarCultivos();
    }, []);

    const cargarCultivos = async () => {
        try {
            setLoading(true);
            const response = await api.get('/cultivos');
            setCultivos(response.data);
        } catch (error) {
            console.error('Error al cargar cultivos:', error);
            toast.error('Error al cargar cultivos');
        } finally {
            setLoading(false);
        }
    };

    const getColorByTipo = (tipo) => {
        if (!tipo) return COLORS.default;
        const lower = tipo.toLowerCase();
        if (lower.includes('fresa')) return COLORS.fresa;
        if (lower.includes('jitomate') || lower.includes('tomate')) return COLORS.jitomate;
        if (lower.includes('pepino')) return COLORS.pepino;
        return COLORS.default;
    };

    const handleOpen = (cultivo = null) => {
        if (cultivo) {
            setEditando(cultivo.id);
            setFormData({
                nombre: cultivo.nombre || '',
                variedad: cultivo.variedad || '',
                tipo: cultivo.tipo || '',
                ciclo_dias: cultivo.ciclo_dias || '',
                temporada: cultivo.temporada || '',
                descripcion: cultivo.descripcion || ''
            });
        } else {
            setEditando(null);
            setFormData({
                nombre: '',
                variedad: '',
                tipo: '',
                ciclo_dias: '',
                temporada: '',
                descripcion: ''
            });
        }
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setEditando(null);
        setFormData({
            nombre: '',
            variedad: '',
            tipo: '',
            ciclo_dias: '',
            temporada: '',
            descripcion: ''
        });
    };

    const handleSubmit = async () => {
        try {
            if (editando) {
                await api.put(`/cultivos/${editando}`, formData);
                toast.success('Cultivo actualizado correctamente');
            } else {
                await api.post('/cultivos', formData);
                toast.success('Cultivo creado correctamente');
            }
            handleClose();
            cargarCultivos();
        } catch (error) {
            console.error('Error al guardar cultivo:', error);
            toast.error('Error al guardar cultivo');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar este cultivo?')) {
            try {
                await api.delete(`/cultivos/${id}`);
                toast.success('Cultivo eliminado correctamente');
                cargarCultivos();
            } catch (error) {
                console.error('Error al eliminar cultivo:', error);
                toast.error('Error al eliminar cultivo');
            }
        }
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <Typography>Cargando cultivos...</Typography>
            </Box>
        );
    }

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 600 }}>
                        🌱 Cultivos
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                        Gestiona los cultivos de tus invernaderos
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => handleOpen()}
                    sx={{ borderRadius: 2 }}
                >
                    Nuevo Cultivo
                </Button>
            </Box>

            <Grid container spacing={3}>
                {cultivos.map((cultivo) => {
                    const color = getColorByTipo(cultivo.tipo);
                    return (
                        <Grid item xs={12} md={4} key={cultivo.id}>
                            <Card
                                sx={{
                                    borderRadius: 3,
                                    borderLeft: `4px solid ${color}`,
                                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                                    '&:hover': {
                                        transform: 'translateY(-4px)',
                                        boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                                    }
                                }}
                            >
                                <CardContent>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <Box>
                                            <Typography variant="h6" sx={{ fontWeight: 500, color: color }}>
                                                {cultivo.nombre || 'Sin nombre'}
                                            </Typography>
                                            <Typography variant="body2" color="textSecondary">
                                                {cultivo.variedad || 'Sin variedad'}
                                            </Typography>
                                            <Box sx={{ mt: 1, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                                <Chip
                                                    label={cultivo.tipo || 'Sin tipo'}
                                                    size="small"
                                                    sx={{
                                                        backgroundColor: color + '20',
                                                        color: color,
                                                        fontWeight: 600,
                                                    }}
                                                />
                                                <Chip
                                                    label={`${cultivo.ciclo_dias || 0} días`}
                                                    size="small"
                                                    sx={{ backgroundColor: '#e3f2fd', color: '#1565c0' }}
                                                />
                                                {cultivo.activo !== false && (
                                                    <Chip
                                                        label="Activo"
                                                        size="small"
                                                        sx={{ backgroundColor: '#e8f5e9', color: '#2e7d32' }}
                                                    />
                                                )}
                                            </Box>
                                            {cultivo.temporada && (
                                                <Typography variant="caption" color="textSecondary" display="block" sx={{ mt: 1 }}>
                                                    Temporada: {cultivo.temporada}
                                                </Typography>
                                            )}
                                        </Box>
                                        <Box>
                                            <IconButton size="small" onClick={() => handleOpen(cultivo)}>
                                                <EditIcon fontSize="small" />
                                            </IconButton>
                                            <IconButton size="small" onClick={() => handleDelete(cultivo.id)}>
                                                <DeleteIcon fontSize="small" sx={{ color: '#e53935' }} />
                                            </IconButton>
                                        </Box>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    );
                })}
            </Grid>

            {/* Dialog para crear/editar */}
            <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
                <DialogTitle>
                    {editando ? 'Editar Cultivo' : 'Nuevo Cultivo'}
                </DialogTitle>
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
                            label="Variedad"
                            value={formData.variedad}
                            onChange={(e) => setFormData({ ...formData, variedad: e.target.value })}
                            fullWidth
                        />
                        <FormControl fullWidth>
                            <InputLabel>Tipo</InputLabel>
                            <Select
                                value={formData.tipo}
                                onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                                label="Tipo"
                            >
                                <MenuItem value="fresa">🍓 Fresa</MenuItem>
                                <MenuItem value="jitomate">🍅 Jitomate</MenuItem>
                                <MenuItem value="pepino">🥒 Pepino</MenuItem>
                                <MenuItem value="otro">🌱 Otro</MenuItem>
                            </Select>
                        </FormControl>
                        <TextField
                            label="Ciclo (días)"
                            type="number"
                            value={formData.ciclo_dias}
                            onChange={(e) => setFormData({ ...formData, ciclo_dias: e.target.value })}
                            fullWidth
                        />
                        <TextField
                            label="Temporada"
                            value={formData.temporada}
                            onChange={(e) => setFormData({ ...formData, temporada: e.target.value })}
                            fullWidth
                        />
                        <TextField
                            label="Descripción"
                            value={formData.descripcion}
                            onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                            fullWidth
                            multiline
                            rows={2}
                        />
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancelar</Button>
                    <Button
                        onClick={handleSubmit}
                        variant="contained"
                        disabled={!formData.nombre || !formData.tipo}
                    >
                        {editando ? 'Actualizar' : 'Crear'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}

export default Cultivos;