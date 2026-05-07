import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, MenuItem, Stack, Alert, Box,
} from '@mui/material';
import PersonAddAltRoundedIcon from '@mui/icons-material/PersonAddAltRounded';
import { useCrearCliente } from '../../hooks/useClientes';
import type { NuevoCliente, EstadoCliente } from '../../api/types';

interface Props {
  open: boolean;
  onClose: () => void;
  onCreated?: () => void;
}

const valoresIniciales: NuevoCliente = {
  nombre: '', email: '', telefono: '', empresa: '', ciudad: '',
  estado: 'prospecto', notas: '',
};

const ESTADOS: { value: EstadoCliente; label: string }[] = [
  { value: 'prospecto', label: 'Prospecto' },
  { value: 'activo',    label: 'Activo' },
  { value: 'inactivo',  label: 'Inactivo' },
];

const NuevoClienteDialog: React.FC<Props> = ({ open, onClose, onCreated }) => {
  const [form, setForm] = useState<NuevoCliente>(valoresIniciales);
  const crear = useCrearCliente();

  useEffect(() => { if (open) { setForm(valoresIniciales); crear.reset(); } }, [open]); // eslint-disable-line

  const setField = <K extends keyof NuevoCliente>(k: K, v: NuevoCliente[K]) =>
    setForm(prev => ({ ...prev, [k]: v }));

  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
  const submitDeshabilitado = !form.nombre.trim() || !emailValido || crear.isPending;

  const handleGuardar = () => {
    crear.mutate(
      {
        nombre:   form.nombre.trim(),
        email:    form.email.trim().toLowerCase(),
        telefono: form.telefono?.trim() || undefined,
        empresa:  form.empresa?.trim()  || undefined,
        ciudad:   form.ciudad?.trim()   || undefined,
        estado:   form.estado,
        notas:    form.notas?.trim()    || undefined,
      },
      { onSuccess: () => { onCreated?.(); onClose(); } },
    );
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <PersonAddAltRoundedIcon color="primary" />
        Nuevo cliente
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2.5} sx={{ pt: 1 }}>
          <TextField
            label="Nombre completo"
            value={form.nombre}
            onChange={e => setField('nombre', e.target.value)}
            required
            fullWidth
            autoFocus
          />
          <TextField
            label="Email"
            type="email"
            value={form.email}
            onChange={e => setField('email', e.target.value)}
            required
            fullWidth
            error={form.email.length > 0 && !emailValido}
            helperText={form.email.length > 0 && !emailValido ? 'Formato de email inválido' : ' '}
          />
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
            <TextField
              label="Teléfono"
              value={form.telefono}
              onChange={e => setField('telefono', e.target.value)}
            />
            <TextField
              label="Ciudad"
              value={form.ciudad}
              onChange={e => setField('ciudad', e.target.value)}
            />
          </Box>
          <TextField
            label="Empresa"
            value={form.empresa}
            onChange={e => setField('empresa', e.target.value)}
            fullWidth
          />
          <TextField
            select
            label="Estado"
            value={form.estado}
            onChange={e => setField('estado', e.target.value as EstadoCliente)}
            fullWidth
          >
            {ESTADOS.map(e => <MenuItem key={e.value} value={e.value}>{e.label}</MenuItem>)}
          </TextField>
          <TextField
            label="Notas"
            value={form.notas}
            onChange={e => setField('notas', e.target.value)}
            multiline rows={2}
            fullWidth
            placeholder="Información adicional, contexto, oportunidades…"
          />

          {crear.isError && (
            <Alert severity="error">
              {(crear.error as Error)?.message || 'Error al crear el cliente'}
            </Alert>
          )}
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} disabled={crear.isPending}>Cancelar</Button>
        <Button
          variant="contained"
          onClick={handleGuardar}
          disabled={submitDeshabilitado}
        >
          {crear.isPending ? 'Guardando…' : 'Crear cliente'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default NuevoClienteDialog;
