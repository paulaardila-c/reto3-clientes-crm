import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { productosApi, categoriasApi } from '../api/apiClient';
import type { NuevoProducto } from '../api/types';

export const QK = {
  productos:  ['productos']  as const,
  categorias: ['categorias'] as const,
};

// ── GET productos (endpoint #1) ──────────────────────────────────────────────
export function useProductos() {
  return useQuery({
    queryKey: QK.productos,
    queryFn:  productosApi.list,
  });
}

// ── GET categorias (para el filtro / formulario) ─────────────────────────────
export function useCategorias() {
  return useQuery({
    queryKey: QK.categorias,
    queryFn:  categoriasApi.list,
  });
}

// ── POST producto (endpoint #2) ──────────────────────────────────────────────
export function useCrearProducto() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: NuevoProducto) => productosApi.create(body),
    onSuccess:  () => qc.invalidateQueries({ queryKey: QK.productos }),
  });
}

// ── DELETE producto (interaccion extra) ──────────────────────────────────────
export function useEliminarProducto() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => productosApi.remove(id),
    onSuccess:  () => qc.invalidateQueries({ queryKey: QK.productos }),
  });
}
