import React from 'react';
import { Box, Typography, Link } from '@mui/material';

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: 'auto',
        backgroundColor: 'transparent',
        textAlign: 'center',
      }}
    >
      <Typography variant="body2" color="textSecondary">
        © {new Date().getFullYear()} SIGA - Sistema de Información y Gestión Agrícola
        {' • '}
        <Link href="#" color="inherit" underline="hover">
          v1.0.0
        </Link>
      </Typography>
    </Box>
  );
}

export default Footer;