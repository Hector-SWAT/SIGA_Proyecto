import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  LinearProgress,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';
import ErrorIcon from '@mui/icons-material/Error';

function EstadoCultivos({ cultivos }) {
  const data = cultivos || [
    { nombre: 'Fresa San Andreas', estado: 'verde', progreso: 75, invernadero: 'Villa Verde' },
    { nombre: 'Jitomate Aguamiel', estado: 'amarillo', progreso: 45, invernadero: 'El Paraíso' },
    { nombre: 'Pepino Europeo', estado: 'verde', progreso: 90, invernadero: 'La Esperanza' },
  ];

  const getEstadoInfo = (estado) => {
    switch (estado) {
      case 'verde':
        return { color: '#43a047', icon: <CheckCircleIcon />, label: 'Sano' };
      case 'amarillo':
        return { color: '#fb8c00', icon: <WarningIcon />, label: 'Atención' };
      case 'rojo':
        return { color: '#e53935', icon: <ErrorIcon />, label: 'Crítico' };
      default:
        return { color: '#757575', icon: null, label: 'Desconocido' };
    }
  };

  return (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 2 }}>
          📊 Estado de Cultivos
        </Typography>

        {data.map((cultivo, index) => {
          const info = getEstadoInfo(cultivo.estado);
          return (
            <Box key={index} sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {cultivo.nombre}
                  </Typography>
                  <Chip
                    icon={info.icon}
                    label={info.label}
                    size="small"
                    sx={{
                      backgroundColor: info.color + '20',
                      color: info.color,
                      '& .MuiChip-icon': { color: info.color },
                    }}
                  />
                </Box>
                <Typography variant="caption" color="textSecondary">
                  {cultivo.invernadero}
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={cultivo.progreso}
                sx={{
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: '#e0e0e0',
                  '& .MuiLinearProgress-bar': {
                    backgroundColor: info.color,
                    borderRadius: 4,
                  },
                }}
              />
            </Box>
          );
        })}
      </CardContent>
    </Card>
  );
}

export default EstadoCultivos;