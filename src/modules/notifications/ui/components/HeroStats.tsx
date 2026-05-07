import React from 'react';
import { Box, Container, Typography, Paper, Stack, keyframes } from '@mui/material';
import GroupsRoundedIcon         from '@mui/icons-material/GroupsRounded';
import VerifiedRoundedIcon       from '@mui/icons-material/VerifiedRounded';
import EmojiPeopleRoundedIcon    from '@mui/icons-material/EmojiPeopleRounded';
import PauseCircleOutlineRoundedIcon from '@mui/icons-material/PauseCircleOutlineRounded';
import { useAnimatedCount } from '../../hooks/useAnimatedCount';

interface Props {
  total: number;
  activos: number;
  prospectos: number;
  inactivos: number;
  loading?: boolean;
  isLive?: boolean;
}

// ─── Animaciones CSS ────────────────────────────────────────────────────────
const pulse = keyframes`
  0%, 100% { transform: scale(1);   opacity: 1;   }
  50%      { transform: scale(1.4); opacity: 0.4; }
`;

const gradientShift = keyframes`
  0%   { background-position:   0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position:   0% 50%; }
`;

const floatIn = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0);    }
`;

// ─── Stat individual con contador animado ──────────────────────────────────
const StatCard: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
  loading?: boolean;
  delayMs?: number;
}> = ({ icon, label, value, color, loading, delayMs = 0 }) => {
  const animated = useAnimatedCount(loading ? 0 : value);
  return (
    <Paper elevation={0} sx={{
      px: 2.5, py: 1.5, borderRadius: 2,
      bgcolor: 'rgba(255,255,255,.18)', color: 'white',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255,255,255,.12)',
      flex: { xs: '1 1 calc(50% - 8px)', sm: '0 0 auto' },
      minWidth: { sm: 150 },
      display: 'flex', alignItems: 'center', gap: 1.5,
      animation: `${floatIn} .5s ${delayMs}ms backwards ease-out`,
      transition: 'transform .2s, background-color .2s',
      '&:hover': {
        transform: 'translateY(-2px)',
        bgcolor: 'rgba(255,255,255,.24)',
      },
    }}>
      <Box sx={{
        width: 36, height: 36, borderRadius: '50%',
        bgcolor: 'rgba(255,255,255,.25)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color,
      }}>
        {icon}
      </Box>
      <Box>
        <Typography variant="caption" sx={{ opacity: 0.85, display: 'block', lineHeight: 1 }}>
          {label}
        </Typography>
        <Typography variant="h6" fontWeight={800} lineHeight={1.1} sx={{ fontVariantNumeric: 'tabular-nums' }}>
          {loading ? '—' : animated}
        </Typography>
      </Box>
    </Paper>
  );
};

// ─── Componente principal ──────────────────────────────────────────────────
const HeroStats: React.FC<Props> = ({ total, activos, prospectos, inactivos, loading, isLive }) => {
  const safe = (n: number) => total === 0 ? 0 : (n / total) * 100;

  return (
    <Box sx={{
      // Fondo con gradiente animado
      background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #6366f1 100%)',
      backgroundSize: '200% 200%',
      animation: `${gradientShift} 12s ease infinite`,
      color: 'white',
      py: { xs: 3, md: 5 },
      px: { xs: 2, md: 3 },
      boxShadow: '0 10px 40px rgba(99, 102, 241, .25)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decoracion: circulos flotantes en el fondo */}
      <Box sx={{
        position: 'absolute', top: -60, right: -60,
        width: 240, height: 240, borderRadius: '50%',
        bgcolor: 'rgba(255,255,255,.08)',
        pointerEvents: 'none',
      }} />
      <Box sx={{
        position: 'absolute', bottom: -40, left: '30%',
        width: 160, height: 160, borderRadius: '50%',
        bgcolor: 'rgba(255,255,255,.05)',
        pointerEvents: 'none',
      }} />

      <Container maxWidth="xl" sx={{ position: 'relative' }}>
        {/* Indicador "live" + titulo */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
          <Box sx={{ position: 'relative', width: 10, height: 10 }}>
            <Box sx={{
              position: 'absolute', inset: 0, borderRadius: '50%',
              bgcolor: isLive ? '#4ade80' : '#94a3b8',
              animation: isLive ? `${pulse} 2s infinite` : 'none',
            }} />
            <Box sx={{
              position: 'absolute', inset: 0, borderRadius: '50%',
              bgcolor: isLive ? '#4ade80' : '#94a3b8',
            }} />
          </Box>
          <Typography variant="caption" sx={{ opacity: 0.9, letterSpacing: 1.2, fontWeight: 600 }}>
            {isLive ? 'API EN VIVO · localhost:3000' : 'API DESCONECTADA'}
          </Typography>
        </Box>

        <Typography variant="h4" fontWeight={800} sx={{ letterSpacing: -0.5 }}>
          Gestión de Clientes
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5, mb: 3 }}>
          CRM conectado a la API del Reto 2 · React Query · MUI
        </Typography>

        {/* Stats cards */}
        <Stack direction={{ xs: 'row', sm: 'row' }} spacing={1.5} sx={{ flexWrap: 'wrap', rowGap: 1.5 }}>
          <StatCard icon={<GroupsRoundedIcon />}             label="Total"      value={total}      color="#fff"    loading={loading} delayMs={0}   />
          <StatCard icon={<VerifiedRoundedIcon />}           label="Activos"    value={activos}    color="#86efac" loading={loading} delayMs={80}  />
          <StatCard icon={<EmojiPeopleRoundedIcon />}        label="Prospectos" value={prospectos} color="#fcd34d" loading={loading} delayMs={160} />
          <StatCard icon={<PauseCircleOutlineRoundedIcon />} label="Inactivos"  value={inactivos}  color="#fca5a5" loading={loading} delayMs={240} />
        </Stack>

        {/* Barra de distribucion por estado */}
        {!loading && total > 0 && (
          <Box sx={{ mt: 3, animation: `${floatIn} .6s 320ms backwards ease-out` }}>
            <Box sx={{
              display: 'flex', height: 8, borderRadius: 4, overflow: 'hidden',
              bgcolor: 'rgba(255,255,255,.15)',
            }}>
              <Box sx={{
                width: `${safe(activos)}%`, bgcolor: '#22c55e',
                transition: 'width .6s ease',
              }} />
              <Box sx={{
                width: `${safe(prospectos)}%`, bgcolor: '#f59e0b',
                transition: 'width .6s ease',
              }} />
              <Box sx={{
                width: `${safe(inactivos)}%`, bgcolor: '#ef4444',
                transition: 'width .6s ease',
              }} />
            </Box>
            <Box sx={{
              display: 'flex', gap: 2, mt: 1, fontSize: 12, opacity: 0.85, flexWrap: 'wrap',
            }}>
              <span>● {Math.round(safe(activos))}% activos</span>
              <span>● {Math.round(safe(prospectos))}% prospectos</span>
              <span>● {Math.round(safe(inactivos))}% inactivos</span>
            </Box>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default HeroStats;
