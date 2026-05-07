import React from 'react';
import { Card, CardContent, Skeleton, Box, Stack } from '@mui/material';

/**
 * Skeleton que imita la estructura real de ClienteCard
 * para evitar layout shift al cargar.
 */
const ClienteCardSkeleton: React.FC<{ delayMs?: number }> = ({ delayMs = 0 }) => (
  <Card sx={{
    height: '100%',
    borderRadius: 3,
    overflow: 'hidden',
    animation: `pulse 1.5s ease-in-out ${delayMs}ms infinite`,
    '@keyframes pulse': {
      '0%, 100%': { opacity: 1 },
      '50%':      { opacity: 0.7 },
    },
  }}>
    {/* Banda superior */}
    <Skeleton variant="rectangular" height={6} animation="wave" />
    <CardContent sx={{ p: 2.5 }}>
      {/* Avatar + nombre */}
      <Box sx={{ display: 'flex', gap: 1.5, mb: 1.5 }}>
        <Skeleton variant="circular" width={48} height={48} animation="wave" />
        <Box sx={{ flexGrow: 1 }}>
          <Skeleton variant="text" width="70%" height={24} animation="wave" />
          <Skeleton variant="text" width="50%" height={16} animation="wave" />
        </Box>
        <Skeleton variant="circular" width={28} height={28} animation="wave" />
      </Box>
      {/* Filas de contacto */}
      <Stack spacing={0.75} sx={{ mb: 1.75 }}>
        <Skeleton variant="text" width="85%" height={20} animation="wave" />
        <Skeleton variant="text" width="65%" height={20} animation="wave" />
        <Skeleton variant="text" width="75%" height={20} animation="wave" />
      </Stack>
      {/* Footer */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Skeleton variant="rounded" width={80} height={24} animation="wave" />
        <Skeleton variant="circular" width={28} height={28} animation="wave" />
      </Box>
    </CardContent>
  </Card>
);

export default ClienteCardSkeleton;
