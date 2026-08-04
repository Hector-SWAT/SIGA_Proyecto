import React, { useState } from 'react';
import {
  Box,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Chip,
  Paper,
  IconButton,
  Collapse,
} from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import ClearIcon from '@mui/icons-material/Clear';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { formatDate } from '../../utils/helpers';

function FiltrosReportes({ onFilter, onClear, initialValues = {} }) {
  const [filtros, setFiltros] = useState({
    cultivo: initialValues.cultivo || '',
    tipo: initialValues.tipo || '',
    fechaInicio: initialValues.fechaInicio || '',
    fechaFin: initialValues.fechaFin || '',
    calidad: initialValues.calidad || '',
    invernadero: initialValues.invernadero || '',
  });

  const [expandido, setExpandido] = useState(false);
  const [filtrosActivos, setFiltrosActivos] = useState(0);

  const handleChange = (campo, valor) => {
    const nuevosFiltros = { ...filtros, [campo]: valor };
    setFiltros(nuevosFiltros);
    
    const activos = Object.values(nuevosFiltros).filter(v => v !== '').length;
    setFiltrosActivos(activos);
  };

  const handleSubmit = () => {
    if (onFilter) {
      onFilter(filtros);
    }
  };

  const handleClear = () => {
    const vacios = {
      cultivo: '',
      tipo: '',
      fechaInicio: '',
      fechaFin: '',
      calidad: '',
      invernadero: '',
    };
    setFiltros(vacios);
    setFiltrosActivos(0);
    if (onClear) {
      onClear();
    }
  };

  return (
    <Paper sx={{ p: 2, borderRadius: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <FilterListIcon sx={{ color: '#2e7d32' }} />
          <Typography variant="h6">Filtros</Typography>
          {filtrosActivos > 0 && (
            <Chip
              label={`${filtrosActivos} activos`}
              size="small"
              sx={{ backgroundColor: '#e8f5e9', color: '#2e7d32' }}
            />
          )}
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          {filtrosActivos > 0 && (
            <Button size="small" onClick={handleClear} startIcon={<ClearIcon />}>
              Limpiar
            </Button>
          )}
          <IconButton size="small" onClick={() => setExpandido(!expandido)}>
            {expandido ? <ExpandLessIcon /> : <ExpandMoreIcon />}
          </IconButton>
        </Box>
      </Box>

      <Collapse in={expandido}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Cultivo</InputLabel>
              <Select
                value={filtros.cultivo}
                onChange={(e) => handleChange('cultivo', e.target.value)}
                label="Cultivo"
              >
                <MenuItem value="">Todos</MenuItem>
                <MenuItem value="fresa">🍓 Fresa</MenuItem>
                <MenuItem value="jitomate">🍅 Jitomate</MenuItem>
                <MenuItem value="pepino">🥒 Pepino</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Tipo de Reporte</InputLabel>
              <Select
                value={filtros.tipo}
                onChange={(e) => handleChange('tipo', e.target.value)}
                label="Tipo de Reporte"
              >
                <MenuItem value="">Todos</MenuItem>
                <MenuItem value="produccion">Producción</MenuItem>
                <MenuItem value="aplicaciones">Aplicaciones</MenuItem>
                <MenuItem value="financiero">Financiero</MenuItem>
                <MenuItem value="plagas">Plagas</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Calidad</InputLabel>
              <Select
                value={filtros.calidad}
                onChange={(e) => handleChange('calidad', e.target.value)}
                label="Calidad"
              >
                <MenuItem value="">Todas</MenuItem>
                <MenuItem value="primera">⭐ Primera</MenuItem>
                <MenuItem value="segunda">🥈 Segunda</MenuItem>
                <MenuItem value="tercera">🥉 Tercera</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Invernadero</InputLabel>
              <Select
                value={filtros.invernadero}
                onChange={(e) => handleChange('invernadero', e.target.value)}
                label="Invernadero"
              >
                <MenuItem value="">Todos</MenuItem>
                <MenuItem value="villa-verde">Villa Verde</MenuItem>
                <MenuItem value="el-paraiso">El Paraíso</MenuItem>
                <MenuItem value="la-esperanza">La Esperanza</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              type="date"
              size="small"
              label="Fecha Inicio"
              value={filtros.fechaInicio}
              onChange={(e) => handleChange('fechaInicio', e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              type="date"
              size="small"
              label="Fecha Fin"
              value={filtros.fechaFin}
              onChange={(e) => handleChange('fechaFin', e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>

          <Grid item xs={12}>
            <Button
              fullWidth
              variant="contained"
              onClick={handleSubmit}
              sx={{ 
                borderRadius: 2,
                backgroundColor: '#2e7d32',
                '&:hover': { backgroundColor: '#1b5e20' },
              }}
            >
              Aplicar Filtros
            </Button>
          </Grid>
        </Grid>
      </Collapse>

      {/* Resumen de filtros activos */}
      {filtrosActivos > 0 && (
        <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {filtros.cultivo && (
            <Chip
              label={`Cultivo: ${filtros.cultivo}`}
              size="small"
              onDelete={() => handleChange('cultivo', '')}
            />
          )}
          {filtros.tipo && (
            <Chip
              label={`Tipo: ${filtros.tipo}`}
              size="small"
              onDelete={() => handleChange('tipo', '')}
            />
          )}
          {filtros.calidad && (
            <Chip
              label={`Calidad: ${filtros.calidad}`}
              size="small"
              onDelete={() => handleChange('calidad', '')}
            />
          )}
          {filtros.invernadero && (
            <Chip
              label={`Invernadero: ${filtros.invernadero}`}
              size="small"
              onDelete={() => handleChange('invernadero', '')}
            />
          )}
          {filtros.fechaInicio && (
            <Chip
              label={`Desde: ${formatDate(filtros.fechaInicio)}`}
              size="small"
              onDelete={() => handleChange('fechaInicio', '')}
            />
          )}
          {filtros.fechaFin && (
            <Chip
              label={`Hasta: ${formatDate(filtros.fechaFin)}`}
              size="small"
              onDelete={() => handleChange('fechaFin', '')}
            />
          )}
        </Box>
      )}
    </Paper>
  );
}

export default FiltrosReportes;