import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Grid, Card, CardContent, Chip } from '@mui/material';
import { Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend } from 'chart.js';
import api from '../utils/api';
import PeopleIcon from '@mui/icons-material/People';
import GreenhouseIcon from '@mui/icons-material/Grass';
import AgricultureIcon from '@mui/icons-material/Agriculture';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

// Colores para cada cultivo
const COLORS = {
    fresa: '#E91E63',      // Rosa fresa
    jitomate: '#D32F2F',   // Rojo tomate
    pepino: '#43A047',     // Verde pepino
    default: '#78909C'
};

const CHART_COLORS = ['#E91E63', '#D32F2F', '#43A047', '#FFB300', '#1976D2'];

function Dashboard() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [resumen, setResumen] = useState(null);
    const [produccion, setProduccion] = useState([]);
    const [alertas, setAlertas] = useState([]);
    const [ciclos, setCiclos] = useState([]);

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        try {
            setLoading(true);
            const [resumenRes, produccionRes, alertasRes, ciclosRes] = await Promise.all([
                api.get('/dashboard/resumen'),
                api.get('/dashboard/produccion-por-cultivo'),
                api.get('/dashboard/alertas'),
                api.get('/dashboard/ciclos-activos')
            ]);

            setResumen(resumenRes.data);
            setProduccion(produccionRes.data);
            setAlertas(alertasRes.data);
            setCiclos(ciclosRes.data);
        } catch (error) {
            console.error('Error al cargar datos:', error);
        } finally {
            setLoading(false);
        }
    };

    const getColorByCultivo = (nombre) => {
        if (!nombre) return COLORS.default;
        const lower = nombre.toLowerCase();
        if (lower.includes('fresa')) return COLORS.fresa;
        if (lower.includes('jitomate') || lower.includes('tomate')) return COLORS.jitomate;
        if (lower.includes('pepino')) return COLORS.pepino;
        return COLORS.default;
    };

    const handleNavigate = (path) => {
        navigate(path);
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <Typography>Cargando datos...</Typography>
            </Box>
        );
    }

    const cultivoColors = produccion.map(p => getColorByCultivo(p.cultivo));

    const barChartData = {
        labels: produccion.map(p => p.cultivo || 'Sin nombre'),
        datasets: [{
            label: 'Producción (kg)',
            data: produccion.map(p => p.total_kg || 0),
            backgroundColor: cultivoColors.length > 0 ? cultivoColors : CHART_COLORS,
            borderRadius: 8,
        }]
    };

    const doughnutData = {
        labels: produccion.map(p => p.cultivo || 'Sin nombre'),
        datasets: [{
            data: produccion.map(p => p.total_kg || 0),
            backgroundColor: cultivoColors.length > 0 ? cultivoColors : CHART_COLORS,
            borderWidth: 2,
            borderColor: '#ffffff',
        }]
    };

    const metricCards = [
        {
            title: 'Productores',
            value: resumen?.total_productores || 0,
            icon: <PeopleIcon sx={{ fontSize: 32 }} />,
            color: '#e8f5e9',
            iconColor: '#2e7d32',
            path: '/productores'
        },
        {
            title: 'Invernaderos Activos',
            value: resumen?.invernaderos_activos || 0,
            icon: <GreenhouseIcon sx={{ fontSize: 32 }} />,
            color: '#e3f2fd',
            iconColor: '#1565c0',
            path: '/invernaderos'
        },
        {
            title: 'Cultivos Activos',
            value: resumen?.cultivos_activos || 0,
            icon: <AgricultureIcon sx={{ fontSize: 32 }} />,
            color: '#fff3e0',
            iconColor: '#e65100',
            path: '/cultivos'
        },
        {
            title: 'Producción del Mes',
            value: `${resumen?.produccion_mes || 0} kg`,
            icon: <TrendingUpIcon sx={{ fontSize: 32 }} />,
            color: '#f3e5f5',
            iconColor: '#6a1b9a',
            path: '/produccion'
        }
    ];

    return (
        <Box>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
                📊 Dashboard
            </Typography>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
                Resumen general de tus invernaderos y cultivos
            </Typography>

            <Grid container spacing={3} sx={{ mb: 3 }}>
                {metricCards.map((item, index) => (
                    <Grid item xs={12} sm={6} md={3} key={index}>
                        <Card
                            sx={{
                                borderRadius: 3,
                                cursor: 'pointer',
                                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                                '&:hover': {
                                    transform: 'translateY(-4px)',
                                    boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                                }
                            }}
                            onClick={() => handleNavigate(item.path)}
                        >
                            <CardContent>
                                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                    <Box>
                                        <Typography variant="subtitle2" color="textSecondary">
                                            {item.title}
                                        </Typography>
                                        <Typography variant="h4" sx={{ fontWeight: 600, color: item.iconColor }}>
                                            {item.value}
                                        </Typography>
                                    </Box>
                                    <Box
                                        sx={{
                                            backgroundColor: item.color,
                                            borderRadius: 2,
                                            p: 1.5,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: item.iconColor,
                                        }}
                                    >
                                        {item.icon}
                                    </Box>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                    <Card sx={{ borderRadius: 3, p: 2 }}>
                        <Typography variant="h6" sx={{ mb: 2 }}>Producción por Cultivo</Typography>
                        {produccion.length > 0 ? (
                            <Bar
                                data={barChartData}
                                options={{
                                    responsive: true,
                                    plugins: { legend: { display: false } },
                                    scales: {
                                        y: { beginAtZero: true }
                                    }
                                }}
                            />
                        ) : (
                            <Typography color="textSecondary" sx={{ py: 4, textAlign: 'center' }}>
                                No hay datos de producción disponibles
                            </Typography>
                        )}
                    </Card>
                </Grid>
                <Grid item xs={12} md={4}>
                    <Card sx={{ borderRadius: 3, p: 2 }}>
                        <Typography variant="h6" sx={{ mb: 2 }}>Distribución</Typography>
                        {produccion.length > 0 ? (
                            <Doughnut
                                data={doughnutData}
                                options={{
                                    responsive: true,
                                    plugins: {
                                        legend: {
                                            position: 'bottom',
                                            labels: {
                                                usePointStyle: true,
                                                padding: 20,
                                            }
                                        }
                                    }
                                }}
                            />
                        ) : (
                            <Typography color="textSecondary" sx={{ py: 4, textAlign: 'center' }}>
                                Sin datos
                            </Typography>
                        )}
                    </Card>
                </Grid>
            </Grid>

            <Grid container spacing={3} sx={{ mt: 2 }}>
                <Grid item xs={12} md={6}>
                    <Card sx={{ borderRadius: 3, p: 2 }}>
                        <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                            🚨 Alertas Activas
                            {alertas.length > 0 && (
                                <Chip label={alertas.length} size="small" color="error" />
                            )}
                        </Typography>
                        {alertas.length > 0 ? (
                            alertas.slice(0, 5).map((alerta, index) => (
                                <Box key={index} sx={{ p: 1.5, borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Box>
                                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                            {alerta.cultivo || 'Sin cultivo'}
                                        </Typography>
                                        <Typography variant="caption" color="textSecondary">
                                            {alerta.plaga_tipo || alerta.deficiencia_tipo || 'Alerta'}
                                        </Typography>
                                    </Box>
                                    <Chip
                                        label={alerta.tipo_alerta || 'ALERTA'}
                                        size="small"
                                        sx={{
                                            backgroundColor: alerta.estado_general === 'rojo' ? '#ffcdd2' : '#fff3e0',
                                            color: alerta.estado_general === 'rojo' ? '#c62828' : '#e65100',
                                            fontWeight: 600,
                                            fontSize: '0.65rem',
                                        }}
                                    />
                                </Box>
                            ))
                        ) : (
                            <Typography color="textSecondary" sx={{ py: 3, textAlign: 'center' }}>
                                ✅ Sin alertas activas
                            </Typography>
                        )}
                    </Card>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Card sx={{ borderRadius: 3, p: 2 }}>
                        <Typography variant="h6" sx={{ mb: 2 }}>🌱 Ciclos Activos</Typography>
                        {ciclos.length > 0 ? (
                            ciclos.slice(0, 5).map((ciclo, index) => (
                                <Box key={index} sx={{ p: 1.5, borderBottom: '1px solid #eee' }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                            {ciclo.cultivo || 'Sin cultivo'}
                                        </Typography>
                                        <Chip
                                            label={`${ciclo.porcentaje_avance || 0}%`}
                                            size="small"
                                            sx={{
                                                backgroundColor: getColorByCultivo(ciclo.cultivo) + '20',
                                                color: getColorByCultivo(ciclo.cultivo),
                                                fontWeight: 600,
                                            }}
                                        />
                                    </Box>
                                    <Typography variant="caption" color="textSecondary">
                                        {ciclo.invernadero || 'Invernadero'} • {ciclo.productor || 'Productor'}
                                    </Typography>
                                    <Box sx={{ mt: 0.5 }}>
                                        <Chip
                                            label={ciclo.estado || 'Activo'}
                                            size="small"
                                            sx={{ backgroundColor: '#e8f5e9', color: '#2e7d32', fontSize: '0.6rem' }}
                                        />
                                    </Box>
                                </Box>
                            ))
                        ) : (
                            <Typography color="textSecondary" sx={{ py: 3, textAlign: 'center' }}>
                                No hay ciclos activos
                            </Typography>
                        )}
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
}

export default Dashboard;