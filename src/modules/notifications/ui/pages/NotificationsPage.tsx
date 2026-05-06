import React, { useMemo, useState } from 'react';
import {
  Box, Container, Typography, TextField, MenuItem, InputAdornment,
  Button, Grid, Skeleton, Alert, Snackbar, Chip, Stack, Paper,
} from '@mui/material';
import SearchRoundedIcon         from '@mui/icons-material/SearchRounded';
import AddRoundedIcon            from '@mui/icons-material/AddRounded';
import RefreshRoundedIcon        from '@mui/icons-material/RefreshRounded';
import Inventory2RoundedIcon     from '@mui/icons-material/Inventory2Rounded';
import CategoryRoundedIcon       from '@mui/icons-material/CategoryRounded';
import LocalOfferRoundedIcon     from '@mui/icons-material/LocalOfferRounded';

import { useProductos, useCategorias, useEliminarProducto } from '../../hooks/useProductos';
import ProductoCard          from '../components/ProductoCard';
import NuevoProductoDialog   from '../components/NuevoProductoDialog';

const formatoCOP = new Intl.NumberFormat('es-CO', {
  style: 'currency', currency: 'COP', maximumFractionDigits: 0,
});

const NotificationsPage: React.FC = () => {
  // Estado local: busqueda, filtro, dialog
  const [busqueda, setBusqueda] = useState('');
  const [categoriaFiltro, setCategoriaFiltro] = useState<number | 'todas'>('todas');
  const [dialogAbierto, setDialogAbierto] = useState(false);
  const [snack, setSnack] = useState<{ msg: string; tipo: 'success' | 'error' } | null>(null);

  // Data: ENDPOINT 1 (GET /api/productos) + categorias para el filtro
  const productosQ  = useProductos();
  const categoriasQ = useCategorias();
  const eliminar    = useEliminarProducto();

  // Filtrado en el cliente
  const productosFiltrados = useMemo(() => {
    const lista = productosQ.data ?? [];
    return lista.filter(p => {
      const matchBusqueda  = busqueda.trim()
        ? (p.nombre + ' ' + (p.descripcion ?? '')).toLowerCase().includes(busqueda.toLowerCase())
        : true;
      const matchCategoria = categoriaFiltro === 'todas' ? true : p.categoria_id === categoriaFiltro;
      return matchBusqueda && matchCategoria;
    });
  }, [productosQ.data, busqueda, categoriaFiltro]);

  // Stats para el header
  const totalProductos = productosQ.data?.length ?? 0;
  const valorInventario = useMemo(
    () => (productosQ.data ?? []).reduce((acc, p) => acc + p.precio * p.stock, 0),
    [productosQ.data],
  );

  // Eliminar
  const handleEliminar = (id: number) => {
    eliminar.mutate(id, {
      onSuccess: () => setSnack({ msg: 'Producto eliminado', tipo: 'success' }),
      onError:   (err) => setSnack({ msg: (err as Error).message, tipo: 'error' }),
    });
  };

  return (
    <Box sx={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%)',
      pb: 6,
    }}>
      {/* HEADER con gradiente */}
      <Box sx={{
        background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
        color: 'white',
        py: { xs: 4, md: 5 },
        px: 3,
        boxShadow: '0 10px 40px rgba(99, 102, 241, .25)',
      }}>
        <Container maxWidth="xl">
          <Typography variant="h4" fontWeight={800} sx={{ letterSpacing: -0.5 }}>
            Catálogo de Productos
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
            Conectado a la API del Reto 2 · React Query · MUI
          </Typography>

          {/* Stats cards */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 3 }}>
            <Paper elevation={0} sx={{
              px: 2.5, py: 1.5, borderRadius: 2,
              bgcolor: 'rgba(255,255,255,.18)', color: 'white',
              backdropFilter: 'blur(10px)', minWidth: 180,
              display: 'flex', alignItems: 'center', gap: 1.5,
            }}>
              <Inventory2RoundedIcon />
              <Box>
                <Typography variant="caption" sx={{ opacity: 0.85 }}>Productos</Typography>
                <Typography variant="h6" fontWeight={700} lineHeight={1.1}>
                  {productosQ.isLoading ? '—' : totalProductos}
                </Typography>
              </Box>
            </Paper>
            <Paper elevation={0} sx={{
              px: 2.5, py: 1.5, borderRadius: 2,
              bgcolor: 'rgba(255,255,255,.18)', color: 'white',
              backdropFilter: 'blur(10px)', minWidth: 180,
              display: 'flex', alignItems: 'center', gap: 1.5,
            }}>
              <CategoryRoundedIcon />
              <Box>
                <Typography variant="caption" sx={{ opacity: 0.85 }}>Categorías</Typography>
                <Typography variant="h6" fontWeight={700} lineHeight={1.1}>
                  {categoriasQ.isLoading ? '—' : (categoriasQ.data?.length ?? 0)}
                </Typography>
              </Box>
            </Paper>
            <Paper elevation={0} sx={{
              px: 2.5, py: 1.5, borderRadius: 2,
              bgcolor: 'rgba(255,255,255,.18)', color: 'white',
              backdropFilter: 'blur(10px)', minWidth: 220,
              display: 'flex', alignItems: 'center', gap: 1.5,
            }}>
              <LocalOfferRoundedIcon />
              <Box>
                <Typography variant="caption" sx={{ opacity: 0.85 }}>Valor inventario</Typography>
                <Typography variant="h6" fontWeight={700} lineHeight={1.1}>
                  {productosQ.isLoading ? '—' : formatoCOP.format(valorInventario)}
                </Typography>
              </Box>
            </Paper>
          </Stack>
        </Container>
      </Box>

      {/* TOOLBAR: busqueda + filtro + crear */}
      <Container maxWidth="xl" sx={{ mt: -3 }}>
        <Paper elevation={2} sx={{ p: 2, borderRadius: 3, mb: 3 }}>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems="stretch">
            <TextField
              placeholder="Buscar producto…"
              value={busqueda}
              onChange={e => setBusqueda(e.target.value)}
              size="small"
              fullWidth
              InputProps={{
                startAdornment: <InputAdornment position="start"><SearchRoundedIcon /></InputAdornment>,
              }}
            />
            <TextField
              select
              size="small"
              label="Categoría"
              value={categoriaFiltro}
              onChange={e => setCategoriaFiltro(e.target.value === 'todas' ? 'todas' : Number(e.target.value))}
              sx={{ minWidth: { md: 220 } }}
            >
              <MenuItem value="todas">Todas las categorías</MenuItem>
              {(categoriasQ.data ?? []).map(c => (
                <MenuItem key={c.id} value={c.id}>{c.nombre}</MenuItem>
              ))}
            </TextField>
            <Button
              variant="outlined"
              startIcon={<RefreshRoundedIcon />}
              onClick={() => productosQ.refetch()}
              disabled={productosQ.isFetching}
            >
              Refrescar
            </Button>
            <Button
              variant="contained"
              startIcon={<AddRoundedIcon />}
              onClick={() => setDialogAbierto(true)}
              sx={{ whiteSpace: 'nowrap' }}
            >
              Nuevo producto
            </Button>
          </Stack>

          {/* Indicador de filtro activo */}
          {(busqueda || categoriaFiltro !== 'todas') && (
            <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
              <Chip
                size="small"
                label={`${productosFiltrados.length} resultados`}
                color="primary"
                variant="outlined"
              />
              {busqueda && (
                <Chip
                  size="small"
                  label={`Búsqueda: "${busqueda}"`}
                  onDelete={() => setBusqueda('')}
                />
              )}
              {categoriaFiltro !== 'todas' && (
                <Chip
                  size="small"
                  label={`Categoría: ${categoriasQ.data?.find(c => c.id === categoriaFiltro)?.nombre || ''}`}
                  onDelete={() => setCategoriaFiltro('todas')}
                />
              )}
            </Stack>
          )}
        </Paper>

        {/* CONTENIDO */}
        {productosQ.isError && (
          <Alert
            severity="error"
            action={
              <Button size="small" onClick={() => productosQ.refetch()}>Reintentar</Button>
            }
            sx={{ mb: 2 }}
          >
            <strong>No se pudo conectar con la API.</strong>{' '}
            {(productosQ.error as Error)?.message}.{' '}
            Asegúrate de que el backend esté corriendo en{' '}
            <code>{process.env.REACT_APP_API_URL || 'http://localhost:3000'}</code>.
          </Alert>
        )}

        {/* SKELETON loading */}
        {productosQ.isLoading && (
          <Grid container spacing={2}>
            {Array.from({ length: 6 }).map((_, i) => (
              <Grid key={i} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <Skeleton variant="rounded" height={220} />
              </Grid>
            ))}
          </Grid>
        )}

        {/* LISTA */}
        {!productosQ.isLoading && !productosQ.isError && (
          productosFiltrados.length === 0 ? (
            <Paper sx={{ p: 6, textAlign: 'center', borderRadius: 3 }}>
              <Inventory2RoundedIcon sx={{ fontSize: 48, color: '#cbd5e1', mb: 1 }} />
              <Typography variant="h6" color="text.secondary">
                {totalProductos === 0
                  ? 'Todavía no hay productos. ¡Crea el primero!'
                  : 'Ningún producto coincide con los filtros'}
              </Typography>
            </Paper>
          ) : (
            <Grid container spacing={2}>
              {productosFiltrados.map(p => (
                <Grid key={p.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                  <ProductoCard
                    producto={p}
                    onEliminar={handleEliminar}
                    isEliminando={eliminar.isPending && eliminar.variables === p.id}
                  />
                </Grid>
              ))}
            </Grid>
          )
        )}
      </Container>

      <NuevoProductoDialog
        open={dialogAbierto}
        onClose={() => setDialogAbierto(false)}
        onCreated={() => setSnack({ msg: '¡Producto creado!', tipo: 'success' })}
      />

      <Snackbar
        open={!!snack}
        autoHideDuration={2500}
        onClose={() => setSnack(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        {snack ? <Alert severity={snack.tipo} onClose={() => setSnack(null)}>{snack.msg}</Alert> : undefined}
      </Snackbar>
    </Box>
  );
};

export default NotificationsPage;
