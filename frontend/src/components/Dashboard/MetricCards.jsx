import React from 'react';
import { Card, CardContent, Typography, Box, Chip, Skeleton } from '@mui/material';
import { TrendingUp, TrendingDown } from '@mui/icons-material';

function MetricCard({ 
  title, 
  value, 
  icon, 
  color = '#e8f5e9', 
  iconColor = '#2e7d32',
  trend,
  trendValue,
  subtitle,
  loading = false,
  onClick,
}) {
  if (loading) {
    return (
      <Card sx={{ borderRadius: 3 }}>
        <CardContent>
          <Skeleton variant="rectangular" height={80} />
        </CardContent>
      </Card>
    );
  }

  const isTrendUp = trend === 'up' || trend === 'positive';
  const isTrendDown = trend === 'down' || trend === 'negative';
  const trendColor = isTrendUp ? '#43a047' : isTrendDown ? '#e53935' : '#757575';

  return (
    <Card 
      sx={{ 
        borderRadius: 3,
        cursor: onClick ? 'pointer' : 'default',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': onClick ? {
          transform: 'translateY(-4px)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
        } : {},
      }}
      onClick={onClick}
    >
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle2" color="textSecondary" sx={{ fontWeight: 500 }}>
              {title}
            </Typography>
            <Typography 
              variant="h4" 
              sx={{ 
                fontWeight: 600, 
                mt: 0.5,
                fontSize: { xs: '1.8rem', sm: '2.2rem' },
                color: iconColor,
              }}
            >
              {value}
            </Typography>
            
            {subtitle && (
              <Typography variant="caption" color="textSecondary" display="block" sx={{ mt: 0.5 }}>
                {subtitle}
              </Typography>
            )}
            
            {(trend || trendValue) && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
                {isTrendUp && <TrendingUp sx={{ fontSize: 16, color: trendColor }} />}
                {isTrendDown && <TrendingDown sx={{ fontSize: 16, color: trendColor }} />}
                <Chip
                  label={`${isTrendUp ? '+' : ''}${trendValue || '0%'}`}
                  size="small"
                  sx={{
                    backgroundColor: trendColor + '20',
                    color: trendColor,
                    fontSize: '0.7rem',
                    height: 20,
                    fontWeight: 600,
                  }}
                />
              </Box>
            )}
          </Box>
          
          <Box
            sx={{
              backgroundColor: color,
              borderRadius: 2,
              p: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: iconColor,
              minWidth: 56,
              minHeight: 56,
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

// Variante compacta para múltiples métricas
export const CompactMetricCard = ({ title, value, icon, color = '#e8f5e9', iconColor = '#2e7d32' }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        p: 1.5,
        borderRadius: 2,
        backgroundColor: '#fafafa',
        transition: 'background-color 0.2s ease',
        '&:hover': {
          backgroundColor: '#f5f5f5',
        },
      }}
    >
      <Box
        sx={{
          backgroundColor: color,
          borderRadius: 1.5,
          p: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: iconColor,
        }}
      >
        {icon}
      </Box>
      <Box>
        <Typography variant="caption" color="textSecondary">
          {title}
        </Typography>
        <Typography variant="body1" sx={{ fontWeight: 600 }}>
          {value}
        </Typography>
      </Box>
    </Box>
  );
};

export default MetricCard;