import React from 'react';
import { Paper, Box, Typography, Button, Alert, AlertTitle, Stack, Chip } from '@mui/material';
import CloudOffRoundedIcon       from '@mui/icons-material/CloudOffRounded';
import ReportProblemRoundedIcon  from '@mui/icons-material/ReportProblemRounded';
import RefreshRoundedIcon        from '@mui/icons-material/RefreshRounded';
import TerminalRoundedIcon       from '@mui/icons-material/TerminalRounded';

interface Props {
  error: Error;
  onReintentar: () => void;
  isReintentando?: boolean;
}

/**
 * Diferencia visualmente:
 *  - Backend caido (network error / fetch failed) → instrucciones para levantarlo
 *  - Otros errores                                → mensaje generico
 */
const ErrorState: React.FC<Props> = ({ error, onReintentar, isReintentando }) => {
  const msg = error?.message || '';
  const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:3000';

  // Heuristica: errores de red lanzan mensajes como "Failed to fetch", "NetworkError",
  // "Load failed" segun navegador. Un timeout o CORS-block tambien caen aqui.
  const esBackendCaido = /failed to fetch|networkerror|load failed|fetch/i.test(msg);

  if (esBackendCaido) {
    return (
      <Paper elevation={0} sx={{
        p: { xs: 3, md: 5 }, borderRadius: 3,
        border: '2px dashed #fca5a5',
        bgcolor: '#fef2f2',
        textAlign: 'center',
      }}>
        <Box sx={{
          width: 72, height: 72, mx: 'auto', mb: 2,
          bgcolor: '#fee2e2', color: '#dc2626',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <CloudOffRoundedIcon sx={{ fontSize: 40 }} />
        </Box>

        <Typography variant="h6" fontWeight={700} color="#991b1b" gutterBottom>
          No pude conectarme con la API
        </Typography>
        <Typography variant="body2" color="#7f1d1d" sx={{ mb: 2, maxWidth: 480, mx: 'auto' }}>
          Probablemente el backend del Reto&nbsp;2 no esté corriendo. Lanzalo desde la terminal:
        </Typography>

        <Box sx={{
          bgcolor: '#1e293b', color: '#e2e8f0',
          borderRadius: 2, p: 2, mb: 2,
          maxWidth: 460, mx: 'auto',
          fontFamily: 'monospace', fontSize: 13,
          textAlign: 'left',
          display: 'flex', alignItems: 'center', gap: 1.5,
        }}>
          <TerminalRoundedIcon sx={{ color: '#64748b' }} />
          <Box>
            <Box sx={{ color: '#94a3b8' }}># En la carpeta del backend</Box>
            <Box>cd proyecto-mvc &amp;&amp; npm start</Box>
          </Box>
        </Box>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} justifyContent="center" alignItems="center">
          <Chip label={`Endpoint esperado: ${apiUrl}`} size="small" variant="outlined" />
          <Button
            variant="contained"
            startIcon={<RefreshRoundedIcon />}
            onClick={onReintentar}
            disabled={isReintentando}
            color="error"
          >
            {isReintentando ? 'Reintentando…' : 'Reintentar'}
          </Button>
        </Stack>
      </Paper>
    );
  }

  // Error generico
  return (
    <Alert
      severity="error"
      icon={<ReportProblemRoundedIcon />}
      action={
        <Button size="small" onClick={onReintentar} disabled={isReintentando}>
          {isReintentando ? 'Reintentando…' : 'Reintentar'}
        </Button>
      }
    >
      <AlertTitle>Algo salió mal</AlertTitle>
      {msg || 'Error desconocido.'}
    </Alert>
  );
};

export default ErrorState;
