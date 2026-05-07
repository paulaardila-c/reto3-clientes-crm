import React, { useMemo, useState } from 'react';
import {
  Box, Container, Typography, TextField, MenuItem, InputAdornment,
  Button, Grid, Skeleton, Alert, Snackbar, Chip, Stack, Paper, ToggleButton, ToggleButtonGroup,
} from '@mui/material';
import SearchRoundedIcon         from '@mui/icons-material/SearchRounded';
import PersonAddAltRoundedIcon   from '@mui/icons-material/PersonAddAltRounded';
import RefreshRoundedIcon        from '@mui/icons-material/RefreshRounded';
import GroupsRoundedIcon         from '@mui/icons-material/GroupsRounded';
import VerifiedRoundedIcon       from '@mui/icons-material/VerifiedRounded';
import EmojiPeopleRoundedIcon    from '@mui/icons-material/EmojiPeopleRounded';
import PauseCircleOutlineRoundedIcon from '@mui/icons-material/PauseCircleOutlineRounded';

import {
  useClientes, useEliminarCliente, useActualizarEstadoCliente,
} from '../../hooks/useClientes';
import type { EstadoCliente } from '../../api/types';
import ClienteCard         from '../components/ClienteCard';
import NuevoClienteDialog  from '../components/NuevoClienteDialog';

const NotificationsPage: React.FC = () => {
  // Estado local
  const [busqueda, setBusqueda]               = useState('');
  const [estadoFiltro, setEstadoFiltro]       = useState<EstadoCliente | 'todos'>('todos');
  const [dialogAbierto, setDialogAbierto]     = useState(false);
  const [snack, setSnack] = useState<{ msg: string; tipo: 'success' | 'error' } | null>(null);

  // ENDPOINT 1: GET /api/clientes
  const clientesQ      = useClientes();
  // ENDPOINT 2 (mutation): DELETE / PUT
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
      total:     lista.length,
      activos:   lista.filter(c => c.estado === 'activo').length,
      prospectos:lista.filter(c => c.estado === 'prospecto').length,
      inactivos: lista.filter(c => c.estado === 'inactivo').length,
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
            Gestión de Clientes
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.9, mt: 0.5 }}>
            CRM conectado a la API del Reto 2 · React Query · MUI
          </Typography>

          {/* Stats cards */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 3, flexWrap: 'wrap' }}>
            <StatCard icon={<GroupsRoundedIcon />}            label="Total"      value={stats.total}      loading={clientesQ.isLoading} />
            <StatCard icon={<VerifiedRoundedIcon />}          label="Activos"    value={stats.activos}    loading={clientesQ.isLoading} />
            <StatCard icon={<EmojiPeopleRoundedIcon />}       label="Prospectos" value={stats.prospectos} loading={clientesQ.isLoading} />
            <StatCard icon={<PauseCircleOutlineRoundedIcon />}label="Inactivos"  value={stats.inactivos}  loading={clientesQ.isLoading} />
          </Stack>
        </Container>
      </Box>

      {/* TOOLBAR */}
      <Container maxWidth="xl" sx={{ mt: -3 }}>
        <Paper elevation={2} sx={{ p: 2, borderRadius: 3, mb: 3 }}>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems="stretch">
            <TextField
              placeholder="Buscar por nombre, email, empresa o ciudad…"
              value={busqueda}
              onChange={e => setBusqueda(e.target.value)}
              size="small"
              fullWidth
              InputProps={{
                startAdornment: <InputAdornment position="start"><SearchRoundedIcon /></InputAdornment>,
              }}
            />
            <Button
              variant="outlined"
              startIcon={<RefreshRoundedIcon />}
              onClick={() => clientesQ.refetch()}
              disabled={clientesQ.isFetching}
            >
              Refrescar
            </Button>
            <Button
              variant="contained"
              startIcon={<PersonAddAltRoundedIcon />}
              onClick={() => setDialogAbierto(true)}
              sx={{ whiteSpace: 'nowrap' }}
            >
              Nuevo cliente
            </Button>
          </Stack>

          {/* Filtro por estado (toggle pills) */}
          <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
            <Typography variant="caption" color="text.secondary" sx={{ mr: 1 }}>
              Filtrar por estado:
            </Typography>
            <ToggleButtonGroup
              value={estadoFiltro}
              exclusive
              size="small"
              onChange={(_, v) => v && setEstadoFiltro(v)}
            >
              <ToggleButton value="todos">Todos</ToggleButton>
              <ToggleButton value="activo">Activos</ToggleButton>
              <ToggleButton value="prospecto">Prospectos</ToggleButton>
              <ToggleButton value="inactivo">Inactivos</ToggleButton>
            </ToggleButtonGroup>
            {(busqueda || estadoFiltro !== 'todos') && (
              <Chip
                size="small"
                label={`${clientesFiltrados.length} resultado${clientesFiltrados.length === 1 ? '' : 's'}`}
                color="primary"
                variant="outlined"
                sx={{ ml: 1 }}
              />
            )}
          </Box>
        </Paper>

        {/* Estado de error */}
        {clientesQ.isError && (
          <Alert
            severity="error"
            action={<Button size="small" onClick={() => clientesQ.refetch()}>Reintentar</Button>}
            sx={{ mb: 2 }}
          >
            <strong>No se pudo conectar con la API.</strong>{' '}
            {(clientesQ.error as Error)?.message}.{' '}
            Asegúrate de que el backend esté corriendo en{' '}
            <code>{process.env.REACT_APP_API_URL || 'http://localhost:3000'}</code>.
          </Alert>
        )}

        {/* Skeleton loading */}
        {clientesQ.isLoading && (
          <Grid container spacing={2}>
            {Array.from({ length: 6 }).map((_, i) => (
              <Grid key={i} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <Skeleton variant="rounded" height={250} />
              </Grid>
            ))}
          </Grid>
        )}

        {/* Lista */}
        {!clientesQ.isLoading && !clientesQ.isError && (
          clientesFiltrados.length === 0 ? (
            <Paper sx={{ p: 6, textAlign: 'center', borderRadius: 3 }}>
              <GroupsRoundedIcon sx={{ fontSize: 56, color: '#cbd5e1', mb: 1 }} />
              <Typography variant="h6" color="text.secondary">
                {stats.total === 0
                  ? 'Todavía no hay clientes. ¡Crea el primero!'
                  : 'Ningún cliente coincide con los filtros'}
              </Typography>
            </Paper>
          ) : (
            <Grid container spacing={2}>
              {clientesFiltrados.map(c => (
                <Grid key={c.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                  <ClienteCard
                    cliente={c}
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

      <NuevoClienteDialog
        open={dialogAbierto}
        onClose={() => setDialogAbierto(false)}
        onCreated={() => setSnack({ msg: '¡Cliente creado!', tipo: 'success' })}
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

// ─── Stat card reutilizable (header) ────────────────────────────────────────
const StatCard: React.FC<{
  icon: React.ReactNode; label: string; value: number; loading?: boolean;
}> = ({ icon, label, value, loading }) => (
  <Paper elevation={0} sx={{
    px: 2.5, py: 1.5, borderRadius: 2,
    bgcolor: 'rgba(255,255,255,.18)', color: 'white',
    backdropFilter: 'blur(10px)', minWidth: 160,
    display: 'flex', alignItems: 'center', gap: 1.5,
  }}>
    {icon}
    <Box>
      <Typography variant="caption" sx={{ opacity: 0.85 }}>{label}</Typography>
      <Typography variant="h6" fontWeight={700} lineHeight={1.1}>
        {loading ? '—' : value}
      </Typography>
    </Box>
  </Paper>
);

export default NotificationsPage;
