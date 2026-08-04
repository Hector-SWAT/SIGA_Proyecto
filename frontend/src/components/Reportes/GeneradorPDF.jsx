import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Chip,
  LinearProgress,
  Alert,
  Paper,
} from '@mui/material';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DownloadIcon from '@mui/icons-material/Download';
import PrintIcon from '@mui/icons-material/Print';
import EmailIcon from '@mui/icons-material/Email';
import toast from 'react-hot-toast';

function GeneradorPDF({ 
  titulo = 'Generar Reporte',
  datos = null,
  onGenerate,
  onDownload,
  onEmail,
}) {
  const [config, setConfig] = useState({
    formato: 'A4',
    orientacion: 'vertical',
    incluirGraficos: true,
    incluirTablas: true,
    incluirResumen: true,
    plantilla: 'moderna',
  });

  const [generando, setGenerando] = useState(false);
  const [progreso, setProgreso] = useState(0);

  // Tipos de reportes predefinidos
  const templates = {
    produccion: {
      nombre: 'Reporte de Producción',
      descripcion: 'Resumen detallado de producción por cultivo y período',
      icon: '📊',
    },
    aplicaciones: {
      nombre: 'Reporte de Aplicaciones',
      descripcion: 'Historial de aplicaciones y tratamientos realizados',
      icon: '🧪',
    },
    financiero: {
      nombre: 'Reporte Financiero',
      descripcion: 'Análisis de costos, ingresos y rentabilidad',
      icon: '💰',
    },
    plagas: {
      nombre: 'Reporte de Plagas',
      descripcion: 'Monitoreo y seguimiento de plagas y enfermedades',
      icon: '🐛',
    },
    estado: {
      nombre: 'Reporte de Estado',
      descripcion: 'Estado general de cultivos e invernaderos',
      icon: '🌱',
    },
  };

  const handleGenerate = async () => {
    setGenerando(true);
    setProgreso(0);

    try {
      // Simular generación de PDF
      for (let i = 0; i <= 100; i += 10) {
        await new Promise(resolve => setTimeout(resolve, 300));
        setProgreso(i);
      }

      if (onGenerate) {
        await onGenerate(config);
      }
      
      toast.success('✅ Reporte generado correctamente');
    } catch (error) {
      toast.error('❌ Error al generar el reporte');
    } finally {
      setGenerando(false);
      setProgreso(0);
    }
  };

  const handleDownload = () => {
    if (onDownload) {
      onDownload();
      toast.success('📥 Reporte descargado');
    } else {
      toast.success('📥 Simulando descarga...');
    }
  };

  const handleEmail = () => {
    if (onEmail) {
      onEmail();
      toast.success('📧 Reporte enviado por email');
    } else {
      toast.success('📧 Simulando envío...');
    }
  };

  return (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
          <PictureAsPdfIcon sx={{ color: '#d32f2f' }} />
          {titulo}
        </Typography>

        {/* Plantillas */}
        <Typography variant="subtitle2" gutterBottom>
          📄 Tipo de Reporte
        </Typography>
        <Grid container spacing={2} sx={{ mb: 3 }}>
          {Object.entries(templates).map(([key, template]) => (
            <Grid item xs={6} sm={4} md={2.4} key={key}>
              <Paper
                sx={{
                  p: 1.5,
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  backgroundColor: config.plantilla === key ? '#e8f5e9' : 'transparent',
                  border: config.plantilla === key ? '2px solid #2e7d32' : '1px solid #e0e0e0',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  },
                }}
                onClick={() => setConfig({ ...config, plantilla: key })}
              >
                <Typography variant="h4">{template.icon}</Typography>
                <Typography variant="caption" color="textSecondary" display="block">
                  {template.nombre}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Configuración */}
        <Typography variant="subtitle2" gutterBottom>
          ⚙️ Configuración
        </Typography>
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} md={4}>
            <FormControl fullWidth size="small">
              <InputLabel>Formato</InputLabel>
              <Select
                value={config.formato}
                onChange={(e) => setConfig({ ...config, formato: e.target.value })}
                label="Formato"
              >
                <MenuItem value="A4">A4 (210 x 297 mm)</MenuItem>
                <MenuItem value="A3">A3 (297 x 420 mm)</MenuItem>
                <MenuItem value="Carta">Carta (215.9 x 279.4 mm)</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={4}>
            <FormControl fullWidth size="small">
              <InputLabel>Orientación</InputLabel>
              <Select
                value={config.orientacion}
                onChange={(e) => setConfig({ ...config, orientacion: e.target.value })}
                label="Orientación"
              >
                <MenuItem value="vertical">📄 Vertical</MenuItem>
                <MenuItem value="horizontal">📄 Horizontal</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              size="small"
              label="Título personalizado"
              placeholder="Mi reporte..."
            />
          </Grid>
        </Grid>

        {/* Opciones */}
        <Typography variant="subtitle2" gutterBottom>
          📑 Contenido
        </Typography>
        <Grid container spacing={1} sx={{ mb: 3 }}>
          <Grid item xs={12} md={4}>
            <Chip
              label="📊 Incluir Gráficos"
              variant={config.incluirGraficos ? "filled" : "outlined"}
              onClick={() => setConfig({ ...config, incluirGraficos: !config.incluirGraficos })}
              sx={{
                backgroundColor: config.incluirGraficos ? '#e8f5e9' : 'transparent',
                color: config.incluirGraficos ? '#2e7d32' : '#757575',
                cursor: 'pointer',
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Chip
              label="📋 Incluir Tablas"
              variant={config.incluirTablas ? "filled" : "outlined"}
              onClick={() => setConfig({ ...config, incluirTablas: !config.incluirTablas })}
              sx={{
                backgroundColor: config.incluirTablas ? '#e8f5e9' : 'transparent',
                color: config.incluirTablas ? '#2e7d32' : '#757575',
                cursor: 'pointer',
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Chip
              label="📝 Incluir Resumen"
              variant={config.incluirResumen ? "filled" : "outlined"}
              onClick={() => setConfig({ ...config, incluirResumen: !config.incluirResumen })}
              sx={{
                backgroundColor: config.incluirResumen ? '#e8f5e9' : 'transparent',
                color: config.incluirResumen ? '#2e7d32' : '#757575',
                cursor: 'pointer',
              }}
            />
          </Grid>
        </Grid>

        {/* Barra de progreso */}
        {generando && (
          <Box sx={{ mb: 2 }}>
            <Typography variant="caption" color="textSecondary">
              Generando reporte... {progreso}%
            </Typography>
            <LinearProgress
              variant="determinate"
              value={progreso}
              sx={{ 
                height: 8, 
                borderRadius: 4,
                backgroundColor: '#e0e0e0',
                '& .MuiLinearProgress-bar': {
                  backgroundColor: '#2e7d32',
                  borderRadius: 4,
                },
              }}
            />
          </Box>
        )}

        {/* Acciones */}
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            onClick={handleGenerate}
            disabled={generando}
            startIcon={<PictureAsPdfIcon />}
            sx={{
              borderRadius: 2,
              backgroundColor: '#d32f2f',
              '&:hover': { backgroundColor: '#b71c1c' },
              '&:disabled': { backgroundColor: '#ccc' },
            }}
          >
            {generando ? 'Generando...' : 'Generar PDF'}
          </Button>

          <Button
            variant="outlined"
            onClick={handleDownload}
            disabled={generando}
            startIcon={<DownloadIcon />}
            sx={{ borderRadius: 2 }}
          >
            Descargar
          </Button>

          <Button
            variant="outlined"
            onClick={handleEmail}
            disabled={generando}
            startIcon={<EmailIcon />}
            sx={{ borderRadius: 2 }}
          >
            Enviar por Email
          </Button>

          <Button
            variant="outlined"
            onClick={() => window.print()}
            startIcon={<PrintIcon />}
            sx={{ borderRadius: 2 }}
          >
            Imprimir
          </Button>
        </Box>

        <Alert severity="info" sx={{ mt: 2 }}>
          💡 El reporte se generará en formato PDF con los filtros y configuración seleccionados.
        </Alert>
      </CardContent>
    </Card>
  );
}

export default GeneradorPDF;