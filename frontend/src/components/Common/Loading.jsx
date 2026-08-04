import React from 'react';
import { Box, CircularProgress, Typography, LinearProgress } from '@mui/material';

function Loading({ 
  message = 'Cargando...', 
  fullPage = false, 
  size = 'medium',
  variant = 'circular' // 'circular' o 'linear'
}) {
  const content = (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        p: 4,
        width: '100%',
      }}
    >
      {variant === 'circular' ? (
        <CircularProgress 
          size={size === 'small' ? 32 : size === 'large' ? 64 : 48} 
          sx={{ color: '#2e7d32' }}
        />
      ) : (
        <LinearProgress sx={{ width: '100%', maxWidth: 400, borderRadius: 2 }} />
      )}
      
      {message && (
        <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
          {message}
        </Typography>
      )}
    </Box>
  );

  if (fullPage) {
    return (
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          backgroundColor: '#f5f7fa',
        }}
      >
        {content}
      </Box>
    );
  }

  return content;
}

// Loading overlay para tarjetas
export const LoadingOverlay = ({ message = 'Cargando...' }) => {
  return (
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(4px)',
        zIndex: 10,
        borderRadius: 2,
      }}
    >
      <CircularProgress size={40} sx={{ color: '#2e7d32' }} />
      <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
        {message}
      </Typography>
    </Box>
  );
};

// Skeleton loading para tarjetas
export const SkeletonCard = ({ count = 1 }) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {[...Array(count)].map((_, index) => (
        <Box
          key={index}
          sx={{
            p: 2,
            borderRadius: 2,
            backgroundColor: '#f5f5f5',
            animation: 'pulse 1.5s ease-in-out infinite',
            height: 80,
          }}
        />
      ))}
    </Box>
  );
};

export default Loading;