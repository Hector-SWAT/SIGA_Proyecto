import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { List, ListItem, ListItemIcon, ListItemText, ListItemButton, Divider, Box, Typography, Avatar, Chip, IconButton } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AgricultureIcon from '@mui/icons-material/Agriculture';
import GrassIcon from '@mui/icons-material/Grass';
import DescriptionIcon from '@mui/icons-material/Description';
import SettingsIcon from '@mui/icons-material/Settings';
import CropIcon from '@mui/icons-material/Crop';
import InventoryIcon from '@mui/icons-material/Inventory';
import PeopleIcon from '@mui/icons-material/People';
import GreenhouseIcon from '@mui/icons-material/Grass';
import LogoutIcon from '@mui/icons-material/Logout';
import toast from 'react-hot-toast';

const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
    { text: 'Registro en Campo', icon: <GrassIcon />, path: '/registro-campo' },
    { text: 'Cultivos', icon: <CropIcon />, path: '/cultivos' },
    { text: 'Producción', icon: <AgricultureIcon />, path: '/produccion' },
    { text: 'Productores', icon: <PeopleIcon />, path: '/productores' },
    { text: 'Invernaderos', icon: <GreenhouseIcon />, path: '/invernaderos' },
    { text: 'Reportes', icon: <DescriptionIcon />, path: '/reportes' },
    { text: 'Configuración', icon: <SettingsIcon />, path: '/configuracion' },
];

function Sidebar() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || '{"nombre":"Usuario"}');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        toast.success('Sesión cerrada correctamente');
        navigate('/login');
    };

    return (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Perfil */}
            <Box sx={{ p: 2, textAlign: 'center', borderBottom: '1px solid #eee' }}>
                <Avatar sx={{ width: 64, height: 64, mx: 'auto', mb: 1, bgcolor: '#2e7d32', fontSize: '1.5rem' }}>
                    {user?.nombre?.charAt(0) || 'U'}
                </Avatar>
                <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>{user?.nombre || 'Usuario'}</Typography>
                <Typography variant="caption" color="textSecondary">Ingeniero Agrónomo</Typography>
                <Chip label="Activo" size="small" sx={{ mt: 1, backgroundColor: '#e8f5e9', color: '#2e7d32', fontSize: '0.7rem' }} />
            </Box>

            {/* Menú */}
            <List sx={{ flex: 1, px: 1, pt: 1 }}>
                {menuItems.map((item) => (
                    <ListItem key={item.text} disablePadding>
                        <ListItemButton
                            component={NavLink}
                            to={item.path}
                            sx={{
                                borderRadius: 2,
                                mb: 0.5,
                                py: 1.2,
                                '&.active': {
                                    backgroundColor: '#e8f5e9',
                                    color: '#2e7d32',
                                    '& .MuiListItemIcon-root': { color: '#2e7d32' }
                                },
                                '&:hover': { backgroundColor: '#f5f5f5' }
                            }}
                        >
                            <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}>
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText primary={item.text} primaryTypographyProps={{ fontSize: '0.9rem' }} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>

            <Divider />

            {/* Cerrar Sesión */}
            <Box sx={{ p: 1 }}>
                <ListItem disablePadding>
                    <ListItemButton
                        onClick={handleLogout}
                        sx={{
                            borderRadius: 2,
                            py: 1.2,
                            '&:hover': { backgroundColor: '#ffebee' }
                        }}
                    >
                        <ListItemIcon sx={{ minWidth: 40, color: '#e53935' }}>
                            <LogoutIcon />
                        </ListItemIcon>
                        <ListItemText primary="Cerrar Sesión" primaryTypographyProps={{ fontSize: '0.9rem', color: '#e53935' }} />
                    </ListItemButton>
                </ListItem>
            </Box>

            {/* Versión */}
            <Box sx={{ p: 2, textAlign: 'center', borderTop: '1px solid #eee' }}>
                <Typography variant="caption" color="textSecondary">SIGA v1.0.0</Typography>
            </Box>
        </Box>
    );
}

export default Sidebar;