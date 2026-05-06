import type { ApiResponse, Categoria, Producto, NuevoProducto } from './types';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

/**
 * Wrapper minimalista alrededor de fetch:
 * - Agrega Content-Type JSON
 * - Tira error si la respuesta no es 2xx
 * - Devuelve directamente `data` (desempaca el { ok, data } del backend)
 */
async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });

  const body = (await res.json().catch(() => ({}))) as ApiResponse<T> & { mensaje?: string };

  if (!res.ok) {
    throw new Error(body.mensaje || `Error ${res.status}`);
  }
  return body.data;
}

// ── Productos ────────────────────────────────────────────────────────────────
export const productosApi = {
  list:   ()                              => request<Producto[]>('/api/productos'),
  get:    (id: number)                    => request<Producto>(`/api/productos/${id}`),
  create: (body: NuevoProducto)           => request<Producto>('/api/productos', { method: 'POST', body: JSON.stringify(body) }),
  update: (id: number, body: Partial<NuevoProducto>) =>
                                              request<Producto>(`/api/productos/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  remove: (id: number)                    => request<Producto>(`/api/productos/${id}`, { method: 'DELETE' }),
};

// ── Categorias ───────────────────────────────────────────────────────────────
export const categoriasApi = {
  list:   () => request<Categoria[]>('/api/categorias'),
  create: (body: { nombre: string; descripcion?: string }) =>
            request<Categoria>('/api/categorias', { method: 'POST', body: JSON.stringify(body) }),
};
