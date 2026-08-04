import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function ProduccionChart({ data }) {
  const chartData = {
    labels: data?.labels || ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5', 'Sem 6'],
    datasets: [
      {
        label: 'Fresa',
        data: data?.fresa || [120, 150, 180, 200, 240, 280],
        borderColor: '#ff7043',
        backgroundColor: 'rgba(255, 112, 67, 0.1)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Jitomate',
        data: data?.jitomate || [80, 100, 140, 160, 190, 210],
        borderColor: '#66bb6a',
        backgroundColor: 'rgba(102, 187, 106, 0.1)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Pepino',
        data: data?.pepino || [60, 80, 100, 120, 150, 180],
        borderColor: '#42a5f5',
        backgroundColor: 'rgba(66, 165, 245, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          display: true,
          color: 'rgba(0,0,0,0.05)',
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 2 }}>
          📈 Evolución de Producción (kg)
        </Typography>
        <Line data={chartData} options={options} />
      </CardContent>
    </Card>
  );
}

export default ProduccionChart;