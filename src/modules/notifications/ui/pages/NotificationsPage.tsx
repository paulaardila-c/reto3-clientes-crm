import React, { useMemo, useState } from 'react';
import {
  Box, Container, TextField, InputAdornment,
  Button, Grid, Snackbar, Alert, Chip, Stack, Paper, ToggleButton, ToggleButtonGroup,
  LinearProgress, Fab, Zoom, useMediaQuery, useTheme, Typography,
} from '@mui/material';
import SearchRoundedIcon         from '@mui/icons-material/SearchRounded';
import PersonAddAltRoundedIcon   from '@mui/icons-material/PersonAddAltRounded';
import RefreshRoundedIcon        from '@mui/icons-material/RefreshRounded';
import GroupsRoundedIcon         from '@mui/icons-material/GroupsRounded';
import AddRoundedIcon            from '@mui/icons-material/AddRounded';

import {
  useClientes, useEliminarCliente, useActualizarEstadoCliente,
} from '../../hooks/useClientes';
import type { EstadoCliente } from '../../api/types';
import ClienteCard         from '../components/ClienteCard';
import ClienteCardSkeleton from '../components/ClienteCardSkeleton';
import NuevoClienteDialog  from '../components/NuevoClienteDialog';
import HeroStats           from '../components/HeroStats';
import ErrorState          from '../components/ErrorState';

const NotificationsPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // Estado local
  const [busqueda, setBusqueda]               = useState('');
  const [estadoFiltro, setEstadoFiltro]       = useState<EstadoCliente | 'todos'>('todos');
  const [dialogAbierto, setDialogAbierto]     = useState(false);
  const [snack, setSnack] = useState<{ msg: string; tipo: 'success' | 'error' } | null>(null);

  // ENDPOINT 1: GET /api/clientes
  const clientesQ      = useClientes();
  const eliminar       = useEliminarCliente();
  const cambiarEstado  = useActualizarEstadoCliente();

  // Filtrado en cliente
  const clientesFiltrados = useMemo(() => {
    const lista = clientesQ.data ?? [];
    return lista.filter(c => {
      const matchTexto = busqueda.trim()
        ? (c.nombre + ' ' + c.email + ' ' + (c.empresa ?? '') + ' ' + (c.ciudad ?? ''))
            .toLowerCase().includes(busqueda.toLowerCase())
        : true;
      const matchEstado = estadoFiltro === 'todos' ? true : c.estado === estadoFiltro;
      return matchTexto && matchEstado;
    });
  }, [clientesQ.data, busqueda, estadoFiltro]);

  // Stats por estado
  const stats = useMemo(() => {
    const lista = clientesQ.data ?? [];
    return {
      total:      lista.length,
      activos:    lista.filter(c => c.estado === 'activo').length,
      prospectos: lista.filter(c => c.estado === 'prospecto').length,
      inactivos:  lista.filter(c => c.estado === 'inactivo').length,
    };
  }, [clientesQ.data]);

  // Acciones
  const handleEliminar = (id: number) => {
    eliminar.mutate(id, {
      onSuccess: () => setSnack({ msg: 'Cliente eliminado', tipo: 'success' }),
      onError:   (err) => setSnack({ msg: (err as Error).message, tipo: 'error' }),
    });
  };
  const handleCambiarEstado = (id: number, estado: EstadoCliente) => {
    cambiarEstado.mutate({ id, estado }, {
      onSuccess: () => setSnack({ msg: `Estado actualizado a ${estado}`, tipo: 'success' }),
      onError:   (err) => setSnack({ msg: (err as Error).message, tipo: 'error' }),
    });
  };

  const isLive = !clientesQ.isError && !clientesQ.isLoading;
  const skeletonCount = isMobile ? 4 : 8;

  return (
    <Box sx={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%)',
      pb: { xs: 10, md: 6 }, // mas padding abajo en mobile para no tapar con FAB
    }}>
      {/* Linear progress en la parte superior cuando refetching */}
      {clientesQ.isFetching && !clientesQ.isLoading && (
        <LinearProgress
          sx={{
            position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1300,
            height: 3,
            '& .MuiLinearProgress-bar': {
              background: 'linear-gradient(90deg, #6366f1, #ec4899, #6366f1)',
            },
          }}
        />
      )}

      {/* HEADER con stats animadas */}
      <HeroStats
        total={stats.total}
        activos={stats.activos}
        prospectos={stats.prospectos}
        inactivos={stats.inactivos}
        loading={clientesQ.isLoading}
        isLive={isLive}
      />

      {/* TOOLBAR */}
      <Container maxWidth="xl" sx={{ mt: -3, px: { xs: 2, md: 3 } }}>
        <Paper elevation={2} sx={{ p: { xs: 1.5, md: 2 }, borderRadius: 3, mb: 3 }}>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5} alignItems="stretch">
            <TextField
              placeholder={isMobile ? 'Buscar…' : 'Buscar por nombre, email, empresa o ciudad…'}
              value={busqueda}
              onChange={e => setBusqueda(e.target.value)}
              size="small"
              fullWidth
              InputProps={{
                startAdornment: <InputAdornment position="start"><SearchRoundedIcon /></InputAdornment>,
              }}
            />
            <Stack direction="row" spacing={1}>
              <Button
                variant="outlined"
                startIcon={<RefreshRoundedIcon />}
                onClick={() => clientesQ.refetch()}
                disabled={clientesQ.isFetching}
                sx={{ flex: { xs: 1, md: 'none' }, whiteSpace: 'nowrap' }}
              >
                {isMobile ? 'Refrescar' : 'Refrescar'}
              </Button>
              {/* En desktop: boton inline. En mobile: usamos FAB flotante */}
              {!isMobile && (
                <Button
                  variant="contained"
                  startIcon={<PersonAddAltRoundedIcon />}
                  onClick={() => setDialogAbierto(true)}
                  sx={{ whiteSpace: 'nowrap' }}
                >
                  Nuevo cliente
                </Button>
              )}
            </Stack>
          </Stack>

          {/* Filtro por estado */}
          <Box sx={{ mt: 1.5, display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
            <ToggleButtonGroup
              value={estadoFiltro}
              exclusive
              size="small"
              onChange={(_, v) => v && setEstadoFiltro(v)}
              sx={{
                flexWrap: 'wrap',
                '& .MuiToggleButton-root': {
                  textTransform: 'none',
                  fontWeight: 600,
                  px: { xs: 1.25, md: 2 },
                },
              }}
            >
              <ToggleButton value="todos">Todos</ToggleButton>
              <ToggleButton value="activo">
                <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#22c55e', mr: 0.75 }} />
                Activos
              </ToggleButton>
              <ToggleButton value="prospecto">
                <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#f59e0b', mr: 0.75 }} />
                Prospectos
              </ToggleButton>
              <ToggleButton value="inactivo">
                <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#ef4444', mr: 0.75 }} />
                Inactivos
              </ToggleButton>
            </ToggleButtonGroup>
            {(busqueda || estadoFiltro !== 'todos') && (
              <Chip
                size="small"
                label={`${clientesFiltrados.length} resultado${clientesFiltrados.length === 1 ? '' : 's'}`}
                color="primary"
                variant="outlined"
              />
            )}
          </Box>
        </Paper>

        {/* ─── ERROR ────────────────────────────────────────────────────── */}
        {clientesQ.isError && (
          <ErrorState
            error={clientesQ.error as Error}
            onReintentar={() => clientesQ.refetch()}
            isReintentando={clientesQ.isFetching}
          />
        )}

        {/* ─── LOADING ──────────────────────────────────────────────────── */}
        {clientesQ.isLoading && (
          <>
            <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
              <Box sx={{
                width: 16, height: 16, border: '2px solid #c7d2fe',
                borderTopColor: '#6366f1', borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                '@keyframes spin': { to: { transform: 'rotate(360deg)' } },
              }} />
              <Typography variant="body2">Cargando clientes…</Typography>
            </Box>
            <Grid container spacing={2}>
              {Array.from({ length: skeletonCount }).map((_, i) => (
                <Grid key={i} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                  <ClienteCardSkeleton delayMs={i * 80} />
                </Grid>
              ))}
            </Grid>
          </>
        )}

        {/* ─── LISTA ────────────────────────────────────────────────────── */}
        {!clientesQ.isLoading && !clientesQ.isError && (
          clientesFiltrados.length === 0 ? (
            <Paper sx={{
              p: { xs: 4, md: 6 }, textAlign: 'center', borderRadius: 3,
              border: '2px dashed #e2e8f0',
              bgcolor: 'rgba(255,255,255,.6)',
            }}>
              <GroupsRoundedIcon sx={{ fontSize: 56, color: '#cbd5e1', mb: 1 }} />
              <Typography variant="h6" color="text.secondary">
                {stats.total === 0
                  ? 'Todavía no hay clientes. ¡Crea el primero!'
                  : 'Ningún cliente coincide con los filtros'}
              </Typography>
              {stats.total === 0 && (
                <Button
                  variant="contained"
                  startIcon={<PersonAddAltRoundedIcon />}
                  onClick={() => setDialogAbierto(true)}
                  sx={{ mt: 2 }}
                >
                  Crear primer cliente
                </Button>
              )}
            </Paper>
          ) : (
            <Grid container spacing={2}>
              {clientesFiltrados.map((c, idx) => (
                <Grid key={c.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                  <ClienteCard
                    cliente={c}
                    index={idx}
                    onEliminar={handleEliminar}
                    onCambiarEstado={handleCambiarEstado}
                    isEliminando={eliminar.isPending && eliminar.variables === c.id}
                  />
                </Grid>
              ))}
            </Grid>
          )
        )}
      </Container>

      {/* FAB flotante para mobile */}
      <Zoom in={isMobile}>
        <Fab
          color="primary"
          aria-label="Nuevo cliente"
          onClick={() => setDialogAbierto(true)}
          sx={{
            position: 'fixed', bottom: 24, right: 24,
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            boxShadow: '0 8px 24px rgba(99, 102, 241, .4)',
            '&:hover': { background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' },
            zIndex: 1200,
          }}
        >
          <AddRoundedIcon />
        </Fab>
      </Zoom>

      <NuevoClienteDialog
        open={dialogAbierto}
        onClose={() => setDialogAbierto(false)}
        onCreated={() => setSnack({ msg: '🎉 ¡Cliente creado!', tipo: 'success' })}
      />

      <Snackbar
        open={!!snack}
        autoHideDuration={2500}
        onClose={() => setSnack(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        sx={{ bottom: { xs: 100, md: 24 } }} // que no se tape con el FAB
      >
        {snack ? (
          <Alert
            severity={snack.tipo}
            onClose={() => setSnack(null)}
            variant="filled"
            sx={{
              boxShadow: 4,
              borderRadius: 2,
              fontWeight: 600,
            }}
          >
            {snack.msg}
          </Alert>
        ) : undefined}
      </Snackbar>
    </Box>
  );
};

export default NotificationsPage;
