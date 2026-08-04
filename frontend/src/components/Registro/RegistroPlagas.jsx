import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Chip,
  Alert,
  Paper,
  IconButton,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import toast from 'react-hot-toast';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';

function RegistroPlagas({ onSubmit, initialData = null }) {
  const { control, handleSubmit, reset, setValue, watch } = useForm({
    defaultValues: initialData || {
      fecha: new Date().toISOString().split('T')[0],
      cultivo: '',
      plaga_tipo: '',
      nivel: 'bajo',
      afectacion: '',
      tratamiento: '',
      observaciones: '',
    },
  });

  const [loading, setLoading] = useState(false);
  const [plagasRegistradas, setPlagasRegistradas] = useState([]);
  const [fotos, setFotos] = useState([]);

  const plagaTipo = watch('plaga_tipo');

  const plagasComunes = {
    fresa: ['Araña Roja', 'Caracoles', 'Pulgones', 'Trips', 'Mosca Blanca'],
    jitomate: ['Mosca Blanca', 'Trips', 'Pulgones', 'Minador', 'Gusano Cogollero'],
    pepino: ['Mosca Blanca', 'Araña Roja', 'Pulgones', 'Trips', 'Minador'],
  };

  const getPlagasPorCultivo = (cultivo) => {
    return plagasComunes[cultivo] || [];
  };

  const handleAgregarPlaga = () => {
    const nuevaPlaga = {
      id: Date.now(),
      plaga: plagaTipo,
      nivel: watch('nivel'),
      afectacion: watch('afectacion'),
      tratamiento: watch('tratamiento'),
    };
    if (nuevaPlaga.plaga) {
      setPlagasRegistradas([...plagasRegistradas, nuevaPlaga]);
      setValue('plaga_tipo', '');
      setValue('nivel', 'bajo');
      setValue('afectacion', '');
      setValue('tratamiento', '');
      toast.success('🦟 Plaga agregada al registro');
    }
  };

  const handleEliminarPlaga = (id) => {
    setPlagasRegistradas(plagasRegistradas.filter(p => p.id !== id));
  };

  const handleFoto = (event) => {
    const files = Array.from(event.target.files);
    const nuevasFotos = files.map(file => ({
      name: file.name,
      url: URL.createObjectURL(file),
    }));
    setFotos([...fotos, ...nuevasFotos]);
  };

  const handleFormSubmit = async (data) => {
    if (plagasRegistradas.length === 0) {
      toast.warning('⚠️ Agrega al menos una plaga');
      return;
    }

    setLoading(true);
    try {
      const registroCompleto = {
        ...data,
        plagas: plagasRegistradas,
        fotos: fotos,
      };

      if (onSubmit) {
        await onSubmit(registroCompleto);
      } else {
        await new Promise(resolve => setTimeout(resolve, 1500));
        console.log('Registro plagas:', registroCompleto);
        toast.success('✅ Registro de plagas guardado');
        reset();
        setPlagasRegistradas([]);
        setFotos([]);
      }
    } catch (error) {
      toast.error('❌ Error al guardar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
          🐛 Registro de Plagas
        </Typography>

        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Controller
                name="fecha"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    type="date"
                    label="Fecha"
                    InputLabelProps={{ shrink: true }}
                    required
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <Controller
                name="cultivo"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth>
                    <InputLabel>Cultivo</InputLabel>
                    <Select {...field} label="Cultivo" required>
                      <MenuItem value="fresa">🍓 Fresa San Andreas</MenuItem>
                      <MenuItem value="jitomate">🍅 Jitomate Aguamiel</MenuItem>
                      <MenuItem value="pepino">🥒 Pepino Europeo</MenuItem>
                    </Select>
                  </FormControl>
                )}
              />
            </Grid>

            {/* Agregar plaga */}
            <Grid item xs={12}>
              <Paper sx={{ p: 2, backgroundColor: '#f5f7fa', borderRadius: 2 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Agregar Plaga
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={3}>
                    <Controller
                      name="plaga_tipo"
                      control={control}
                      render={({ field }) => (
                        <FormControl fullWidth size="small">
                          <InputLabel>Tipo de Plaga</InputLabel>
                          <Select {...field} label="Tipo de Plaga">
                            {getPlagasPorCultivo(watch('cultivo')).map((plaga) => (
                              <MenuItem key={plaga} value={plaga}>{plaga}</MenuItem>
                            ))}
                            <MenuItem value="otra">Otra...</MenuItem>
                          </Select>
                        </FormControl>
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={2}>
                    <Controller
                      name="nivel"
                      control={control}
                      render={({ field }) => (
                        <FormControl fullWidth size="small">
                          <InputLabel>Nivel</InputLabel>
                          <Select {...field} label="Nivel">
                            <MenuItem value="bajo">🟢 Bajo</MenuItem>
                            <MenuItem value="medio">🟡 Medio</MenuItem>
                            <MenuItem value="alto">🔴 Alto</MenuItem>
                          </Select>
                        </FormControl>
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <Controller
                      name="afectacion"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          size="small"
                          label="% Afectación"
                          type="number"
                          InputProps={{ inputProps: { min: 0, max: 100 } }}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <Controller
                      name="tratamiento"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          size="small"
                          label="Tratamiento sugerido"
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={1}>
                    <Button
                      fullWidth
                      variant="contained"
                      onClick={handleAgregarPlaga}
                      disabled={!plagaTipo}
                      sx={{ height: '100%' }}
                    >
                      <AddIcon />
                    </Button>
                  </Grid>
                </Grid>
              </Paper>
            </Grid>

            {/* Lista de plagas registradas */}
            {plagasRegistradas.length > 0 && (
              <Grid item xs={12}>
                <Typography variant="subtitle2" gutterBottom>
                  Plagas Registradas ({plagasRegistradas.length})
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {plagasRegistradas.map((plaga) => (
                    <Chip
                      key={plaga.id}
                      label={`${plaga.plaga} - ${plaga.nivel} ${plaga.afectacion ? `(${plaga.afectacion}%)` : ''}`}
                      onDelete={() => handleEliminarPlaga(plaga.id)}
                      sx={{
                        backgroundColor: plaga.nivel === 'alto' ? '#ffcdd2' :
                                        plaga.nivel === 'medio' ? '#fff3e0' : '#e8f5e9',
                        color: plaga.nivel === 'alto' ? '#c62828' :
                               plaga.nivel === 'medio' ? '#e65100' : '#2e7d32',
                      }}
                    />
                  ))}
                </Box>
              </Grid>
            )}

            {/* Fotos */}
            <Grid item xs={12}>
              <Button
                variant="outlined"
                component="label"
                startIcon={<PhotoCameraIcon />}
                sx={{ mb: 1 }}
              >
                Tomar Foto de Plaga
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  capture="environment"
                  onChange={handleFoto}
                  hidden
                />
              </Button>
              {fotos.length > 0 && (
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {fotos.map((foto, index) => (
                    <Chip
                      key={index}
                      label={foto.name}
                      onDelete={() => setFotos(fotos.filter((_, i) => i !== index))}
                    />
                  ))}
                </Box>
              )}
            </Grid>

            <Grid item xs={12}>
              <Controller
                name="observaciones"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Observaciones"
                    multiline
                    rows={2}
                    placeholder="Detalles adicionales sobre las plagas..."
                  />
                )}
              />
            </Grid>

            {plagasRegistradas.length > 0 && (
              <Grid item xs={12}>
                <Alert severity="info" sx={{ mb: 2 }}>
                  🚨 Se recomienda actuar rápidamente si el nivel es ALTO
                </Alert>
              </Grid>
            )}

            <Grid item xs={12}>
              <Button
                fullWidth
                type="submit"
                variant="contained"
                disabled={loading || plagasRegistradas.length === 0}
                sx={{
                  py: 1.5,
                  borderRadius: 2,
                  backgroundColor: '#2e7d32',
                  '&:hover': { backgroundColor: '#1b5e20' },
                  '&:disabled': { backgroundColor: '#ccc' },
                }}
              >
                {loading ? 'Guardando...' : '💾 Guardar Registro de Plagas'}
              </Button>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  );
}

export default RegistroPlagas;