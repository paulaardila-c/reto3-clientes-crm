import React from 'react';
import {
  Card, CardContent, Typography, Chip, Box, IconButton, Tooltip,
} from '@mui/material';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import Inventory2RoundedIcon    from '@mui/icons-material/Inventory2Rounded';
import type { Producto } from '../../api/types';

interface Props {
  producto: Producto;
  onEliminar: (id: number) => void;
  isEliminando?: boolean;
}

const formatoCOP = new Intl.NumberFormat('es-CO', {
  style: 'currency', currency: 'COP', maximumFractionDigits: 0,
});

const ProductoCard: React.FC<Props> = ({ producto, onEliminar, isEliminando }) => {
  const stockBajo = producto.stock <= 5;

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        transition: 'transform .2s, box-shadow .2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 6,
        },
        borderRadius: 3,
      }}
    >
      {/* Banda de color superior segun categoria */}
      <Box
        sx={{
          height: 6,
          background: producto.categoria
            ? 'linear-gradient(90deg, #6366f1, #8b5cf6)'
            : 'linear-gradient(90deg, #94a3b8, #cbd5e1)',
        }}
      />

      <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, mb: 1 }}>
          <Box
            sx={{
              width: 40, height: 40, borderRadius: 2,
              bgcolor: '#eef2ff', color: '#6366f1',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Inventory2RoundedIcon />
          </Box>
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <Typography variant="subtitle1" fontWeight={700} noWrap title={producto.nombre}>
              {producto.nombre}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              ID #{producto.id}
            </Typography>
          </Box>
          <Tooltip title="Eliminar producto">
            <IconButton
              size="small"
              onClick={() => onEliminar(producto.id)}
              disabled={isEliminando}
              sx={{ color: '#ef4444' }}
            >
              <DeleteOutlineRoundedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>

        {producto.descripcion && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mb: 1.5, minHeight: 40,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {producto.descripcion}
          </Typography>
        )}

        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mb: 1.5 }}>
          <Typography variant="h6" fontWeight={700} color="#0f172a">
            {formatoCOP.format(producto.precio)}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
          <Chip
            size="small"
            label={producto.categoria || 'Sin categoría'}
            sx={{
              bgcolor: producto.categoria ? '#eef2ff' : '#f1f5f9',
              color:   producto.categoria ? '#6366f1' : '#64748b',
              fontWeight: 600,
            }}
          />
          <Chip
            size="small"
            label={`Stock: ${producto.stock}`}
            sx={{
              bgcolor: stockBajo ? '#fee2e2' : '#dcfce7',
              color:   stockBajo ? '#dc2626' : '#16a34a',
              fontWeight: 600,
            }}
          />
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProductoCard;
