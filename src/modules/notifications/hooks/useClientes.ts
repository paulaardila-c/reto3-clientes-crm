import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { clientesApi } from '../api/apiClient';
import type { NuevoCliente, EstadoCliente } from '../api/types';

export const QK = {
  clientes: ['clientes'] as const,
};

// ── GET clientes (endpoint #1) ───────────────────────────────────────────────
export function useClientes() {
  return useQuery({
    queryKey: QK.clientes,
    queryFn:  clientesApi.list,
  });
}

// ── POST cliente (endpoint #2) ───────────────────────────────────────────────
export function useCrearCliente() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: NuevoCliente) => clientesApi.create(body),
    onSuccess:  () => qc.invalidateQueries({ queryKey: QK.clientes }),
  });
}

// ── PUT cliente (cambiar estado) ─────────────────────────────────────────────
export function useActualizarEstadoCliente() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, estado }: { id: number; estado: EstadoCliente }) =>
                  clientesApi.update(id, { estado }),
    onSuccess:  () => qc.invalidateQueries({ queryKey: QK.clientes }),
  });
}

// ── DELETE cliente ───────────────────────────────────────────────────────────
export function useEliminarCliente() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => clientesApi.remove(id),
    onSuccess:  () => qc.invalidateQueries({ queryKey: QK.clientes }),
  });
}
