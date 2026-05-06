import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, MenuItem, Stack, Alert, Box,
} from '@mui/material';
import AddCircleOutlineRoundedIcon from '@mui/icons-material/AddCircleOutlineRounded';
import { useCrearProducto, useCategorias } from '../../hooks/useProductos';
import type { NuevoProducto } from '../../api/types';

interface Props {
  open: boolean;
  onClose: () => void;
  onCreated?: () => void;
}

const valoresIniciales: NuevoProducto = {
  nombre: '', descripcion: '', precio: 0, stock: 0, categoria_id: null,
};

const NuevoProductoDialog: React.FC<Props> = ({ open, onClose, onCreated }) => {
  const [form, setForm] = useState<NuevoProducto>(valoresIniciales);
  const { data: categorias = [] } = useCategorias();
  const crear = useCrearProducto();

  // Reset al abrir
  useEffect(() => { if (open) { setForm(valoresIniciales); crear.reset(); } }, [open]); // eslint-disable-line

  const setField = <K extends keyof NuevoProducto>(k: K, v: NuevoProducto[K]) =>
    setForm(prev => ({ ...prev, [k]: v }));

  const submitDeshabilitado = !form.nombre.trim() || form.precio < 0 || crear.isPending;

  const handleGuardar = () => {
    crear.mutate(
      {
        nombre:       form.nombre.trim(),
        descripcion:  form.descripcion?.trim() || undefined,
        precio:       Number(form.precio),
        stock:        Number(form.stock ?? 0),
        categoria_id: form.categoria_id || null,
      },
      { onSuccess: () => { onCreated?.(); onClose(); } },
    );
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <AddCircleOutlineRoundedIcon color="primary" />
        Nuevo producto
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2.5} sx={{ pt: 1 }}>
          <TextField
            label="Nombre"
            value={form.nombre}
            onChange={e => setField('nombre', e.target.value)}
            required
            fullWidth
            autoFocus
          />
          <TextField
            label="Descripción"
            value={form.descripcion}
            onChange={e => setField('descripcion', e.target.value)}
            multiline rows={2}
            fullWidth
          />
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
            <TextField
              label="Precio (COP)"
              type="number"
              value={form.precio}
              onChange={e => setField('precio', Number(e.target.value))}
              inputProps={{ min: 0, step: 1000 }}
              required
            />
            <TextField
              label="Stock"
              type="number"
              value={form.stock}
              onChange={e => setField('stock', Number(e.target.value))}
              inputProps={{ min: 0 }}
            />
          </Box>
          <TextField
            select
            label="Categoría"
            value={form.categoria_id ?? ''}
            onChange={e => setField('categoria_id', e.target.value ? Number(e.target.value) : null)}
            fullWidth
          >
            <MenuItem value="">— Sin categoría —</MenuItem>
            {categorias.map(c => (
              <MenuItem key={c.id} value={c.id}>{c.nombre}</MenuItem>
            ))}
          </TextField>

          {crear.isError && (
            <Alert severity="error">
              {(crear.error as Error)?.message || 'Error al crear el producto'}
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
          {crear.isPending ? 'Guardando…' : 'Crear producto'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default NuevoProductoDialog;
