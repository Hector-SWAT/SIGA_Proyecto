import React, { useState } from 'react';
import {
  Box,
  Card,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Grid,
  Typography,
  Alert,
  Paper,
  Chip,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import toast from 'react-hot-toast';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import LocationOnIcon from '@mui/icons-material/LocationOn';

function FormularioCampo() {
  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      fecha: new Date().toISOString().split('T')[0],
      cultivo: '',
      invernadero: '',
      ph: '',
      ec: '',
      temperatura: '',
      humedad: '',
      plaga: '',
      nivel_plaga: '',
      deficiencia: '',
      nivel_deficiencia: '',
      estado: 'verde',
      observaciones: '',
    },
  });

  const [loading, setLoading] = useState(false);
  const [fotos, setFotos] = useState([]);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      // Simular envío
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Datos registrados:', data);
      toast.success('✅ Registro guardado correctamente');
      reset();
      setFotos([]);
    } catch (error) {
      toast.error('❌ Error al guardar el registro');
    } finally {
      setLoading(false);
    }
  };

  const handleFoto = (event) => {
    const files = Array.from(event.target.files);
    const nuevasFotos = files.map(file => ({
      name: file.name,
      url: URL.createObjectURL(file),
    }));
    setFotos([...fotos, ...nuevasFotos]);
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        📱 Registro en Campo
      </Typography>
      <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
        Completa la información del cultivo directamente desde el campo
      </Typography>

      <Paper sx={{ p: 3, borderRadius: 3 }}>
        <form onSubmit={handleSubmit(onSubmit)}>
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

            <Grid item xs={12} md={6}>
              <Controller
                name="invernadero"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth>
                    <InputLabel>Invernadero</InputLabel>
                    <Select {...field} label="Invernadero" required>
                      <MenuItem value="villa-verde">Villa Verde</MenuItem>
                      <MenuItem value="el-paraiso">El Paraíso</MenuItem>
                      <MenuItem value="la-esperanza">La Esperanza</MenuItem>
                    </Select>
                  </FormControl>
                )}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <Controller
                name="estado"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth>
                    <InputLabel>Estado del Cultivo</InputLabel>
                    <Select {...field} label="Estado del Cultivo">
                      <MenuItem value="verde">🟢 Verde - Sano</MenuItem>
                      <MenuItem value="amarillo">🟡 Amarillo - Atención</MenuItem>
                      <MenuItem value="rojo">🔴 Rojo - Crítico</MenuItem>
                    </Select>
                  </FormControl>
                )}
              />
            </Grid>

            {/* Parámetros */}
            <Grid item xs={12}>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                📊 Parámetros
              </Typography>
            </Grid>

            <Grid item xs={6} md={3}>
              <Controller
                name="ph"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    type="number"
                    label="pH"
                    step="0.1"
                  />
                )}
              />
            </Grid>

            <Grid item xs={6} md={3}>
              <Controller
                name="ec"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    type="number"
                    label="EC (μS/cm)"
                  />
                )}
              />
            </Grid>

            <Grid item xs={6} md={3}>
              <Controller
                name="temperatura"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    type="number"
                    label="Temperatura °C"
                  />
                )}
              />
            </Grid>

            <Grid item xs={6} md={3}>
              <Controller
                name="humedad"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    type="number"
                    label="Humedad %"
                  />
                )}
              />
            </Grid>

            {/* Plagas */}
            <Grid item xs={12}>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                🐛 Plagas
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <Controller
                name="plaga"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth>
                    <InputLabel>Tipo de Plaga</InputLabel>
                    <Select {...field} label="Tipo de Plaga">
                      <MenuItem value="araña-roja">Araña Roja</MenuItem>
                      <MenuItem value="caracoles">Caracoles</MenuItem>
                      <MenuItem value="pulgones">Pulgones</MenuItem>
                      <MenuItem value="mosca-blanca">Mosca Blanca</MenuItem>
                      <MenuItem value="ninguna">Ninguna</MenuItem>
                    </Select>
                  </FormControl>
                )}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <Controller
                name="nivel_plaga"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth>
                    <InputLabel>Nivel de Plaga</InputLabel>
                    <Select {...field} label="Nivel de Plaga">
                      <MenuItem value="bajo">🟢 Bajo</MenuItem>
                      <MenuItem value="medio">🟡 Medio</MenuItem>
                      <MenuItem value="alto">🔴 Alto</MenuItem>
                    </Select>
                  </FormControl>
                )}
              />
            </Grid>

            {/* Deficiencias */}
            <Grid item xs={12}>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                🌿 Deficiencias Nutricionales
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <Controller
                name="deficiencia"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth>
                    <InputLabel>Tipo de Deficiencia</InputLabel>
                    <Select {...field} label="Tipo de Deficiencia">
                      <MenuItem value="fosforo">Fósforo (hojas amoratadas)</MenuItem>
                      <MenuItem value="nitrogeno">Nitrógeno</MenuItem>
                      <MenuItem value="potasio">Potasio</MenuItem>
                      <MenuItem value="calcio">Calcio</MenuItem>
                      <MenuItem value="ninguna">Ninguna</MenuItem>
                    </Select>
                  </FormControl>
                )}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <Controller
                name="nivel_deficiencia"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth>
                    <InputLabel>Nivel de Deficiencia</InputLabel>
                    <Select {...field} label="Nivel de Deficiencia">
                      <MenuItem value="bajo">🟢 Bajo</MenuItem>
                      <MenuItem value="medio">🟡 Medio</MenuItem>
                      <MenuItem value="alto">🔴 Alto</MenuItem>
                    </Select>
                  </FormControl>
                )}
              />
            </Grid>

            {/* Fotos y Observaciones */}
            <Grid item xs={12}>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                📸 Evidencia Fotográfica
              </Typography>
              <Button
                variant="outlined"
                component="label"
                startIcon={<PhotoCameraIcon />}
                sx={{ mb: 2 }}
              >
                Tomar Foto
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
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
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
                    rows={3}
                    placeholder="Detalles adicionales del cultivo..."
                  />
                )}
              />
            </Grid>

            <Grid item xs={12}>
              <Button
                fullWidth
                type="submit"
                variant="contained"
                disabled={loading}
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

export default FormularioCampo;