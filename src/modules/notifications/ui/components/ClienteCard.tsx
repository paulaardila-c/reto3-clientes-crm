import React from 'react';
import {
  Card, CardContent, Typography, Chip, Box, IconButton, Tooltip,
  Avatar, Stack, Menu, MenuItem, keyframes,
} from '@mui/material';
import DeleteOutlineRoundedIcon  from '@mui/icons-material/DeleteOutlineRounded';
import EmailOutlinedIcon          from '@mui/icons-material/EmailOutlined';
import PhoneOutlinedIcon          from '@mui/icons-material/PhoneOutlined';
import BusinessOutlinedIcon       from '@mui/icons-material/BusinessOutlined';
import LocationOnOutlinedIcon     from '@mui/icons-material/LocationOnOutlined';
import MoreVertRoundedIcon        from '@mui/icons-material/MoreVertRounded';
import type { Cliente, EstadoCliente } from '../../api/types';

interface Props {
  cliente: Cliente;
  onEliminar: (id: number) => void;
  onCambiarEstado: (id: number, estado: EstadoCliente) => void;
  isEliminando?: boolean;
  /** Indice usado para escalonar la animacion de entrada (stagger) */
  index?: number;
}

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0);    }
`;

const ESTADO_STYLES: Record<EstadoCliente, { bg: string; fg: string; label: string; gradient: string }> = {
  activo:    { bg: '#dcfce7', fg: '#15803d', label: 'Activo',    gradient: 'linear-gradient(90deg, #22c55e, #10b981)' },
  prospecto: { bg: '#fef3c7', fg: '#a16207', label: 'Prospecto', gradient: 'linear-gradient(90deg, #f59e0b, #f97316)' },
  inactivo:  { bg: '#fee2e2', fg: '#b91c1c', label: 'Inactivo',  gradient: 'linear-gradient(90deg, #ef4444, #f43f5e)' },
};

// Genera iniciales para el avatar (Carlos Ramirez -> "CR")
function iniciales(nombre: string): string {
  return nombre
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(p => p[0]?.toUpperCase() ?? '')
    .join('');
}

// Color del avatar a partir del nombre (consistente para cada cliente)
function colorAvatar(nombre: string): string {
  const colores = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f59e0b', '#10b981', '#06b6d4', '#3b82f6'];
  let hash = 0;
  for (let i = 0; i < nombre.length; i++) hash = nombre.charCodeAt(i) + ((hash << 5) - hash);
  return colores[Math.abs(hash) % colores.length];
}

const ClienteCard: React.FC<Props> = ({ cliente, onEliminar, onCambiarEstado, isEliminando, index = 0 }) => {
  const estilo = ESTADO_STYLES[cliente.estado];
  const [menuAnchor, setMenuAnchor] = React.useState<null | HTMLElement>(null);

  const cambiar = (estado: EstadoCliente) => {
    onCambiarEstado(cliente.id, estado);
    setMenuAnchor(null);
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        transition: 'transform .2s, box-shadow .2s',
        '&:hover': { transform: 'translateY(-4px)', boxShadow: 6 },
        borderRadius: 3,
        // Animacion de entrada escalonada (stagger)
        animation: `${fadeInUp} .45s ease-out backwards`,
        animationDelay: `${Math.min(index, 11) * 50}ms`,
        opacity: isEliminando ? 0.4 : 1,
        pointerEvents: isEliminando ? 'none' : 'auto',
      }}
    >
      {/* Banda superior con color del estado */}
      <Box sx={{ height: 6, background: estilo.gradient }} />

      <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
        {/* Header: avatar + nombre + menu */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, mb: 1.5 }}>
          <Avatar sx={{ bgcolor: colorAvatar(cliente.nombre), width: 48, height: 48, fontWeight: 700 }}>
            {iniciales(cliente.nombre)}
          </Avatar>
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <Typography variant="subtitle1" fontWeight={700} noWrap title={cliente.nombre}>
              {cliente.nombre}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              ID #{cliente.id} · Cliente desde {new Date(cliente.created_at).toLocaleDateString('es-CO')}
            </Typography>
          </Box>
          <Tooltip title="Más opciones">
            <IconButton size="small" onClick={(e) => setMenuAnchor(e.currentTarget)}>
              <MoreVertRoundedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>

        {/* Datos de contacto */}
        <Stack spacing={0.75} sx={{ mb: 1.75 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
            <EmailOutlinedIcon fontSize="small" sx={{ color: '#94a3b8' }} />
            <Typography variant="body2" noWrap title={cliente.email}>{cliente.email}</Typography>
          </Box>
          {cliente.telefono && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
              <PhoneOutlinedIcon fontSize="small" sx={{ color: '#94a3b8' }} />
              <Typography variant="body2">{cliente.telefono}</Typography>
            </Box>
          )}
          {cliente.empresa && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
              <BusinessOutlinedIcon fontSize="small" sx={{ color: '#94a3b8' }} />
              <Typography variant="body2" noWrap title={cliente.empresa}>{cliente.empresa}</Typography>
            </Box>
          )}
          {cliente.ciudad && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
              <LocationOnOutlinedIcon fontSize="small" sx={{ color: '#94a3b8' }} />
              <Typography variant="body2">{cliente.ciudad}</Typography>
            </Box>
          )}
        </Stack>

        {/* Footer: estado + boton eliminar */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Chip
            size="small"
            label={estilo.label}
            sx={{ bgcolor: estilo.bg, color: estilo.fg, fontWeight: 700 }}
          />
          <Tooltip title="Eliminar cliente">
            <IconButton
              size="small"
              onClick={() => onEliminar(cliente.id)}
              disabled={isEliminando}
              sx={{ color: '#ef4444' }}
            >
              <DeleteOutlineRoundedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </CardContent>

      {/* Menu contextual: cambiar estado */}
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={() => setMenuAnchor(null)}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Typography variant="caption" sx={{ px: 2, py: 0.5, color: 'text.secondary' }}>
          Cambiar estado
        </Typography>
        {(Object.keys(ESTADO_STYLES) as EstadoCliente[]).map(e => (
          <MenuItem
            key={e}
            onClick={() => cambiar(e)}
            disabled={cliente.estado === e}
            sx={{ minWidth: 160 }}
          >
            <Box sx={{
              width: 8, height: 8, borderRadius: '50%',
              background: ESTADO_STYLES[e].gradient, mr: 1.5,
            }} />
            {ESTADO_STYLES[e].label}
          </MenuItem>
        ))}
      </Menu>
    </Card>
  );
};

export default ClienteCard;
