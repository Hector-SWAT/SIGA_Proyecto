import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  IconButton,
  Tooltip,
  Button,
} from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AccessAlarmIcon from '@mui/icons-material/AccessAlarm';
import { formatDate, isTodayDate, daysFrom } from '../../utils/helpers';
import toast from 'react-hot-toast';

function ProximasApps({ aplicaciones = [] }) {
  const [notified, setNotified] = useState(new Set());

  const handleNotificar = (id) => {
    setNotified(prev => new Set(prev).add(id));
    toast.success('📲 Recordatorio enviado por WhatsApp');
  };

  const appsPendientes = aplicaciones.filter(a => !a.realizada);
  const appsRealizadas = aplicaciones.filter(a => a.realizada);

  return (
    <Card sx={{ borderRadius: 3, height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CalendarTodayIcon sx={{ color: '#2e7d32' }} />
            Próximas Aplicaciones
          </Typography>
          <Chip
            label={`${appsPendientes.length} pendientes`}
            size="small"
            sx={{
              backgroundColor: '#e3f2fd',
              color: '#1565c0',
            }}
          />
        </Box>

        {appsPendientes.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 3 }}>
            <CheckCircleIcon sx={{ color: '#43a047', fontSize: 48, mb: 1 }} />
            <Typography variant="body2" color="success.main">
              ✅ No hay aplicaciones pendientes
            </Typography>
            <Typography variant="caption" color="textSecondary">
              Todas las aplicaciones están al día
            </Typography>
          </Box>
        ) : (
          appsPendientes.map((app) => {
            const diasFaltan = daysFrom(app.fecha);
            const esHoy = isTodayDate(app.fecha);
            const esUrgente = diasFaltan !== null && diasFaltan <= 2 && !esHoy;
            const estaNotificado = notified.has(app.id);

            return (
              <Box
                key={app.id}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  p: 1.5,
                  mb: 1,
                  borderRadius: 2,
                  backgroundColor: esHoy ? '#e8f5e9' : esUrgente ? '#fff3e0' : '#fafafa',
                  borderLeft: `4px solid ${esHoy ? '#43a047' : esUrgente ? '#fb8c00' : '#e0e0e0'}`,
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    transform: 'translateX(4px)',
                  },
                }}
              >
                <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {app.cultivo}
                    </Typography>
                    {esHoy && (
                      <Chip
                        label="HOY"
                        size="small"
                        sx={{
                          backgroundColor: '#43a047',
                          color: 'white',
                          height: 18,
                          fontSize: '0.6rem',
                          fontWeight: 700,
                        }}
                      />
                    )}
                    {esUrgente && !esHoy && (
                      <Chip
                        label={`${diasFaltan} días`}
                        size="small"
                        sx={{
                          backgroundColor: '#fb8c00',
                          color: 'white',
                          height: 18,
                          fontSize: '0.6rem',
                          fontWeight: 700,
                        }}
                      />
                    )}
                  </Box>
                  <Typography variant="body2" color="textSecondary" sx={{ fontSize: '0.85rem' }}>
                    {app.producto} • {formatDate(app.fecha)}
                  </Typography>
                  {app.invernadero && (
                    <Typography variant="caption" color="textSecondary">
                      📍 {app.invernadero}
                    </Typography>
                  )}
                </Box>

                <Box sx={{ display: 'flex', gap: 0.5 }}>
                  <Tooltip title={esHoy ? "Aplicación para hoy" : "Recordatorio por WhatsApp"}>
                    <IconButton
                      size="small"
                      onClick={() => handleNotificar(app.id)}
                      disabled={estaNotificado || esHoy}
                      sx={{
                        color: esHoy ? '#43a047' : estaNotificado ? '#43a047' : '#fb8c00',
                        '&:hover': {
                          backgroundColor: estaNotificado ? '#e8f5e9' : '#fff3e0',
                        },
                      }}
                    >
                      {esHoy ? (
                        <AccessAlarmIcon fontSize="small" />
                      ) : estaNotificado ? (
                        <CheckCircleIcon fontSize="small" color="success" />
                      ) : (
                        <NotificationsActiveIcon fontSize="small" />
                      )}
                    </IconButton>
                  </Tooltip>
                </Box>
              </Box>
            );
          })
        )}

        {appsPendientes.length > 3 && (
          <Button size="small" sx={{ mt: 1 }}>
            Ver todas las aplicaciones
          </Button>
        )}

        {appsRealizadas.length > 0 && (
          <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid #eee' }}>
            <Typography variant="caption" color="textSecondary">
              ✅ {appsRealizadas.length} aplicaciones realizadas
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

export default ProximasApps;