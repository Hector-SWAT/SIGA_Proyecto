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
  Slider,
  Paper,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import toast from 'react-hot-toast';
import { isValidPH, isValidEC, isValidTemperature, isValidHumidity } from '../../utils/validations';

function RegistroNutricion({ onSubmit, initialData = null }) {
  const { control, handleSubmit, watch, reset } = useForm({
    defaultValues: initialData || {
      fecha: new Date().toISOString().split('T')[0],
      cultivo: '',
      ph: '',
      ec: '',
      temperatura: '',
      humedad: '',
      nivel_nutricion: 'optimo',
      observaciones: '',
    },
  });

  const [loading, setLoading] = useState(false);
  const [errores, setErrores] = useState({});

  const phValue = watch('ph');
  const ecValue = watch('ec');

  const getEstadoPH = (value) => {
    const num = parseFloat(value);
    if (!num) return { color: '#757575', label: 'Sin datos' };
    if (num < 5.5) return { color: '#e53935', label: 'Ácido' };
    if (num < 6.0) return { color: '#fb8c00', label: 'Ligeramente ácido' };
    if (num <= 6.8) return { color: '#43a047', label: 'Óptimo' };
    if (num <= 7.5) return { color: '#fb8c00', label: 'Ligeramente alcalino' };
    return { color: '#e53935', label: 'Alcalino' };
  };

  const handleFormSubmit = async (data) => {
    // Validar
    const errors = {};
    if (data.ph && !isValidPH(data.ph)) errors.ph = 'pH debe estar entre 0 y 14';
    if (data.ec && !isValidEC(data.ec)) errors.ec = 'EC debe estar entre 0 y 10';
    if (data.temperatura && !isValidTemperature(data.temperatura)) errors.temperatura = 'Temperatura entre -10 y 50°C';
    if (data.humedad && !isValidHumidity(data.humedad)) errors.humedad = 'Humedad entre 0 y 100%';

    if (Object.keys(errors).length > 0) {
      setErrores(errors);
      toast.error('❌ Corrige los errores en el formulario');
      return;
    }

    setLoading(true);
    try {
      if (onSubmit) {
        await onSubmit(data);
      } else {
        // Simular envío
        await new Promise(resolve => setTimeout(resolve, 1500));
        console.log('Datos nutrición:', data);
        toast.success('✅ Registro nutricional guardado');
        reset();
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
          🧪 Nutrición y Parámetros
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

            {/* pH */}
            <Grid item xs={12} md={4}>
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
                    InputProps={{ inputProps: { min: 0, max: 14, step: 0.1 } }}
                    error={!!errores.ph}
                    helperText={errores.ph}
                  />
                )}
              />
            </Grid>

            {/* EC */}
            <Grid item xs={12} md={4}>
              <Controller
                name="ec"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    type="number"
                    label="EC (μS/cm)"
                    step="0.1"
                    error={!!errores.ec}
                    helperText={errores.ec}
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <Controller
                name="nivel_nutricion"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth>
                    <InputLabel>Nivel Nutricional</InputLabel>
                    <Select {...field} label="Nivel Nutricional">
                      <MenuItem value="optimo">🟢 Óptimo</MenuItem>
                      <MenuItem value="deficiente">🟡 Deficiente</MenuItem>
                      <MenuItem value="critico">🔴 Crítico</MenuItem>
                    </Select>
                  </FormControl>
                )}
              />
            </Grid>

            {/* Temperatura y Humedad */}
            <Grid item xs={12} md={6}>
              <Controller
                name="temperatura"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    type="number"
                    label="Temperatura °C"
                    step="0.1"
                    error={!!errores.temperatura}
                    helperText={errores.temperatura}
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <Controller
                name="humedad"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    type="number"
                    label="Humedad %"
                    step="0.1"
                    error={!!errores.humedad}
                    helperText={errores.humedad}
                  />
                )}
              />
            </Grid>

            {/* Resumen de parámetros */}
            {(phValue || ecValue) && (
              <Grid item xs={12}>
                <Paper sx={{ p: 2, backgroundColor: '#f5f7fa', borderRadius: 2 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    📊 Resumen de parámetros
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                    {phValue && (
                      <Chip
                        label={`pH: ${phValue} - ${getEstadoPH(phValue).label}`}
                        sx={{
                          backgroundColor: getEstadoPH(phValue).color + '20',
                          color: getEstadoPH(phValue).color,
                        }}
                      />
                    )}
                    {ecValue && (
                      <Chip
                        label={`EC: ${ecValue} μS/cm`}
                        sx={{ backgroundColor: '#e3f2fd', color: '#1565c0' }}
                      />
                    )}
                  </Box>
                </Paper>
              </Grid>
            )}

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
                    placeholder="Detalles adicionales sobre nutrición..."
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
                {loading ? 'Guardando...' : '💾 Guardar Registro Nutricional'}
              </Button>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  );
}

export default RegistroNutricion;