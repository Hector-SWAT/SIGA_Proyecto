import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Button,
  LinearProgress,
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { formatDate, formatCurrency, formatNumber } from '../../utils/helpers';

function ReporteProduccion({ 
  titulo = 'Reporte de Producción',
  data = null,
  loading = false,
  onDownload,
}) {
  const [reporteData, setReporteData] = useState(null);

  useEffect(() => {
    if (data) {
      setReporteData(data);
    } else {
      // Datos demo
      setReporteData({
        periodo: {
          inicio: '2026-07-01',
          fin: '2026-07-29',
        },
        resumen: {
          total_produccion: 2840,
          total_cosechas: 12,
          promedio_diario: 98.0,
          total_ingresos: 245680,
          cultivo_principal: 'Fresa',
        },
        por_cultivo: [
          { cultivo: 'Fresa', cantidad: 1200, unidad: 'kg', porcentaje: 42, color: '#ff7043' },
          { cultivo: 'Jitomate', cantidad: 890, unidad: 'kg', porcentaje: 31, color: '#66bb6a' },
          { cultivo: 'Pepino', cantidad: 750, unidad: 'kg', porcentaje: 27, color: '#42a5f5' },
        ],
        diario: [
          { fecha: '2026-07-01', fresa: 45, jitomate: 30, pepino: 25 },
          { fecha: '2026-07-08', fresa: 60, jitomate: 45, pepino: 35 },
          { fecha: '2026-07-15', fresa: 80, jitomate: 55, pepino: 42 },
          { fecha: '2026-07-22', fresa: 95, jitomate: 65, pepino: 50 },
          { fecha: '2026-07-29', fresa: 110, jitomate: 75, pepino: 58 },
        ],
        detalle_cosechas: [
          { id: 1, cultivo: 'Fresa', fecha: '2026-07-29', cantidad: 110, calidad: 'Primera', precio: 180, total: 19800 },
          { id: 2, cultivo: 'Jitomate', fecha: '2026-07-29', cantidad: 75, calidad: 'Primera', precio: 850, total: 63750 },
          { id: 3, cultivo: 'Pepino', fecha: '2026-07-29', cantidad: 58, calidad: 'Segunda', precio: 600, total: 34800 },
          { id: 4, cultivo: 'Fresa', fecha: '2026-07-28', cantidad: 95, calidad: 'Primera', precio: 180, total: 17100 },
          { id: 5, cultivo: 'Jitomate', fecha: '2026-07-28', cantidad: 65, calidad: 'Segunda', precio: 700, total: 45500 },
        ],
        tendencias: {
          fresa: [45, 60, 80, 95, 110],
          jitomate: [30, 45, 55, 65, 75],
          pepino: [25, 35, 42, 50, 58],
        }
      });
    }
  }, [data]);

  if (loading) {
    return (
      <Card sx={{ borderRadius: 3, p: 4 }}>
        <LinearProgress />
        <Box sx={{ textAlign: 'center', mt: 2 }}>
          <Typography variant="body2" color="textSecondary">
            Cargando reporte...
          </Typography>
        </Box>
      </Card>
    );
  }

  if (!reporteData) {
    return (
      <Card sx={{ borderRadius: 3, p: 4, textAlign: 'center' }}>
        <Typography variant="body1">No hay datos disponibles</Typography>
      </Card>
    );
  }

  const { resumen, por_cultivo, diario, detalle_cosechas } = reporteData;

  return (
    <Box>
      {/* Encabezado */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            📊 {titulo}
          </Typography>
          <Typography variant="body2" color="textSecondary">
            {reporteData.periodo?.inicio && reporteData.periodo?.fin 
              ? `${formatDate(reporteData.periodo.inicio)} - ${formatDate(reporteData.periodo.fin)}`
              : 'Período actual'}
          </Typography>
        </Box>
        <Button
          variant="outlined"
          startIcon={<DownloadIcon />}
          onClick={onDownload}
          sx={{ borderRadius: 2 }}
        >
          Descargar Reporte
        </Button>
      </Box>

      {/* Resumen */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="subtitle2" color="textSecondary">Total Producción</Typography>
              <Typography variant="h4">{formatNumber(resumen.total_produccion)} kg</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="subtitle2" color="textSecondary">Total Cosechas</Typography>
              <Typography variant="h4">{resumen.total_cosechas}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="subtitle2" color="textSecondary">Promedio Diario</Typography>
              <Typography variant="h4">{formatNumber(resumen.promedio_diario)} kg</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="subtitle2" color="textSecondary">Total Ingresos</Typography>
              <Typography variant="h4">{formatCurrency(resumen.total_ingresos)}</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Gráficos */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={8}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>Evolución de Producción (kg)</Typography>
              <Line
                data={{
                  labels: diario.map(d => formatDate(d.fecha, 'dd/MM')),
                  datasets: [
                    {
                      label: 'Fresa',
                      data: diario.map(d => d.fresa),
                      borderColor: '#ff7043',
                      backgroundColor: 'rgba(255, 112, 67, 0.1)',
                      fill: true,
                      tension: 0.4,
                    },
                    {
                      label: 'Jitomate',
                      data: diario.map(d => d.jitomate),
                      borderColor: '#66bb6a',
                      backgroundColor: 'rgba(102, 187, 106, 0.1)',
                      fill: true,
                      tension: 0.4,
                    },
                    {
                      label: 'Pepino',
                      data: diario.map(d => d.pepino),
                      borderColor: '#42a5f5',
                      backgroundColor: 'rgba(66, 165, 245, 0.1)',
                      fill: true,
                      tension: 0.4,
                    },
                  ],
                }}
                options={{
                  responsive: true,
                  plugins: {
                    legend: { position: 'top' },
                  },
                  scales: {
                    y: { beginAtZero: true },
                  },
                }}
              />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>Distribución</Typography>
              <Doughnut
                data={{
                  labels: por_cultivo.map(p => p.cultivo),
                  datasets: [{
                    data: por_cultivo.map(p => p.cantidad),
                    backgroundColor: por_cultivo.map(p => p.color),
                    borderWidth: 0,
                  }],
                }}
                options={{
                  responsive: true,
                  plugins: {
                    legend: { position: 'bottom' },
                  },
                }}
              />
              <Box sx={{ mt: 2 }}>
                {por_cultivo.map((item) => (
                  <Box key={item.cultivo} sx={{ display: 'flex', justifyContent: 'space-between', py: 0.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ width: 12, height: 12, borderRadius: 2, backgroundColor: item.color }} />
                      <Typography variant="body2">{item.cultivo}</Typography>
                    </Box>
                    <Typography variant="body2" fontWeight={500}>
                      {formatNumber(item.cantidad)} kg ({item.porcentaje}%)
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tabla de detalle */}
      <Card sx={{ borderRadius: 3 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>Detalle de Cosechas</Typography>
          <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
            <Table size="small">
              <TableHead sx={{ backgroundColor: '#f5f7fa' }}>
                <TableRow>
                  <TableCell>Cultivo</TableCell>
                  <TableCell>Fecha</TableCell>
                  <TableCell align="right">Cantidad</TableCell>
                  <TableCell>Calidad</TableCell>
                  <TableCell align="right">Precio</TableCell>
                  <TableCell align="right">Total</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {detalle_cosechas.map((cosecha) => (
                  <TableRow key={cosecha.id}>
                    <TableCell>
                      <Chip
                        label={cosecha.cultivo}
                        size="small"
                        sx={{
                          backgroundColor: cosecha.cultivo === 'Fresa' ? '#fff3e0' :
                                           cosecha.cultivo === 'Jitomate' ? '#e8f5e9' : '#e3f2fd',
                        }}
                      />
                    </TableCell>
                    <TableCell>{formatDate(cosecha.fecha)}</TableCell>
                    <TableCell align="right">{formatNumber(cosecha.cantidad)} kg</TableCell>
                    <TableCell>
                      <Chip
                        label={cosecha.calidad}
                        size="small"
                        sx={{
                          backgroundColor: cosecha.calidad === 'Primera' ? '#e8f5e9' : '#fff3e0',
                          color: cosecha.calidad === 'Primera' ? '#2e7d32' : '#e65100',
                        }}
                      />
                    </TableCell>
                    <TableCell align="right">{formatCurrency(cosecha.precio)}</TableCell>
                    <TableCell align="right">{formatCurrency(cosecha.total)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
}

export default ReporteProduccion;