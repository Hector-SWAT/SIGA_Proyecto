import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Toaster } from 'react-hot-toast';
import Layout from './components/Common/Layout';
import Dashboard from './pages/Dashboard';
import RegistroCampo from './pages/RegistroCampo';
import Reportes from './pages/Reportes';
import Login from './pages/Login';
import Cultivos from './pages/Cultivos';
import Produccion from './pages/Produccion';
import Configuracion from './pages/Configuracion';
import Productores from './pages/Productores';
import Invernaderos from './pages/Invernaderos';

const theme = createTheme({
    palette: {
        primary: { main: '#2e7d32', light: '#4caf50', dark: '#1b5e20' },
        secondary: { main: '#ff6f00', light: '#ffa726', dark: '#e65100' },
        background: { default: '#f5f7fa' },
    },
    typography: {
        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
        h4: { fontWeight: 600 },
        h5: { fontWeight: 500 },
        h6: { fontWeight: 500 },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: { textTransform: 'none', borderRadius: 8 },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: { borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.08)' },
            },
        },
    },
});

function App() {
    const isAuthenticated = localStorage.getItem('token');

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Toaster position="top-right" toastOptions={{ duration: 4000, style: { borderRadius: '8px', padding: '16px' } }} />
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={isAuthenticated ? <Layout /> : <Navigate to="/login" replace />}>
                    <Route index element={<Dashboard />} />
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="registro-campo" element={<RegistroCampo />} />
                    <Route path="reportes" element={<Reportes />} />
                    <Route path="cultivos" element={<Cultivos />} />
                    <Route path="produccion" element={<Produccion />} />
                    <Route path="configuracion" element={<Configuracion />} />
                    <Route path="productores" element={<Productores />} />
                    <Route path="invernaderos" element={<Invernaderos />} />
                </Route>
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </ThemeProvider>
    );
}

export default App;