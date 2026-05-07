// Tipos compartidos con el backend (proyecto-mvc / Reto 2)

export type EstadoCliente = 'activo' | 'prospecto' | 'inactivo';

export interface Cliente {
  id: number;
  nombre: string;
  email: string;
  telefono: string | null;
  empresa: string | null;
  ciudad: string | null;
  estado: EstadoCliente;
  notas: string | null;
  created_at: string;
  updated_at: string;
}

export interface NuevoCliente {
  nombre:    string;
  email:     string;
  telefono?: string;
  empresa?:  string;
  ciudad?:   string;
  estado?:   EstadoCliente;
  notas?:    string;
}

export interface ApiResponse<T> {
  ok: boolean;
  data: T;
  mensaje?: string;
}
