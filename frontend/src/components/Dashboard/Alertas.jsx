import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  IconButton,
  Collapse,
  Button,
} from '@mui/material';
import WarningIcon from '@mui/icons-material/Warning';
import ErrorIcon from '@mui/icons-material/Error';
import InfoIcon from '@mui/icons-material/Info';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { formatDate } from '../../utils/helpers';

function Alertas({ alertas = [] }) {
  const [expanded, setExpanded] = useState(false);

  const getNivelColor = (nivel) => {
    const colors = {
      alto: '#e53935',
      medio: '#fb8c00',
      bajo: '#43a047',
    };
    return colors[nivel] || '#757575';
  };

  const getNivelIcon = (nivel) => {
    switch (nivel) {
      case 'alto':
        return <ErrorIcon sx={{ color: '#e53935' }} />;
      case 'medio':
        return <WarningIcon sx={{ color: '#fb8c00' }} />;
      case 'bajo':
        return <InfoIcon sx={{ color: '#43a047' }} />;
      default:
        return <InfoIcon sx={{ color: '#757575' }} />;
    }
  };

  const getSeverityLabel = (nivel) => {
    const labels = {
      alto: 'CRÍTICO',
      medio: 'ATENCIÓN',
      bajo: 'MONITOREO',
    };
    return labels[nivel] || 'DESCONOCIDO';
  };

  const alertasActivas = alertas.filter(a => a.resuelto !== true);
  const alertasResueltas = alertas.filter(a => a.resuelto === true);

  return (
    <Card sx={{ borderRadius: 3, height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <WarningIcon sx={{ color: '#fb8c00' }} />
            Alertas
          </Typography>
          <Chip
            label={`${alertasActivas.length} activas`}
            size="small"
            sx={{
              backgroundColor: alertasActivas.length > 0 ? '#ffcdd2' : '#e8f5e9',
              color: alertasActivas.length > 0 ? '#c62828' : '#2e7d32',
            }}
          />
        </Box>

        {alertasActivas.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 3 }}>
            <CheckCircleIcon sx={{ color: '#43a047', fontSize: 48, mb: 1 }} />
            <Typography variant="body2" color="success.main">
              ✅ Sin alertas activas
            </Typography>
            <Typography variant="caption" color="textSecondary">
              Todos los cultivos están en buen estado
            </Typography>
          </Box>
        ) : (
          alertasActivas.slice(0, expanded ? undefined : 3).map((alerta) => (
            <Box
              key={alerta.id}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                p: 1.5,
                mb: 1,
                borderRadius: 2,
                backgroundColor: '#fafafa',
                borderLeft: `4px solid ${getNivelColor(alerta.nivel)}`,
                transition: 'all 0.2s ease',
                '&:hover': {
                  backgroundColor: '#f5f5f5',
                  transform: 'translateX(4px)',
                },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flex: 1 }}>
                {getNivelIcon(alerta.nivel)}
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {alerta.cultivo}
                  </Typography>
                  <Typography variant="caption" color="textSecondary" display="block">
                    {alerta.problema}
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    {formatDate(alerta.fecha)}
                  </Typography>
                </Box>
              </Box>
              <Chip
                label={getSeverityLabel(alerta.nivel)}
                size="small"
                sx={{
                  backgroundColor: getNivelColor(alerta.nivel),
                  color: 'white',
                  fontWeight: 600,
                  fontSize: '0.65rem',
                  height: 20,
                }}
              />
            </Box>
          ))
        )}

        {alertasActivas.length > 3 && (
          <Button
            fullWidth
            size="small"
            onClick={() => setExpanded(!expanded)}
            endIcon={expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
            sx={{ mt: 1 }}
          >
            {expanded ? 'Ver menos' : `Ver ${alertasActivas.length - 3} más`}
          </Button>
        )}

        {alertasResueltas.length > 0 && (
          <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid #eee' }}>
            <Typography variant="caption" color="textSecondary">
              ✅ {alertasResueltas.length} alertas resueltas
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

export default Alertas;