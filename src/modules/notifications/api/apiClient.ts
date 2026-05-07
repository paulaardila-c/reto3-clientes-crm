import type { ApiResponse, Cliente, NuevoCliente } from './types';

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

// ── Clientes ─────────────────────────────────────────────────────────────────
export const clientesApi = {
  list:   ()                                 => request<Cliente[]>('/api/clientes'),
  get:    (id: number)                       => request<Cliente>(`/api/clientes/${id}`),
  create: (body: NuevoCliente)               => request<Cliente>('/api/clientes', {
                                                 method: 'POST',
                                                 body: JSON.stringify(body),
                                               }),
  update: (id: number, body: Partial<NuevoCliente>) =>
                                                request<Cliente>(`/api/clientes/${id}`, {
                                                  method: 'PUT',
                                                  body: JSON.stringify(body),
                                                }),
  remove: (id: number)                       => request<Cliente>(`/api/clientes/${id}`, {
                                                  method: 'DELETE',
                                                }),
};
