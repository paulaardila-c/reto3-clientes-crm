// Tipos compartidos con el backend (proyecto-mvc / Reto 2)

export interface Categoria {
  id: number;
  nombre: string;
  descripcion: string | null;
}

export interface Producto {
  id: number;
  nombre: string;
  descripcion: string | null;
  precio: number;
  stock: number;
  categoria_id: number | null;
  categoria: string | null; // viene del JOIN del backend
  created_at: string;
  updated_at: string;
}

export interface NuevoProducto {
  nombre: string;
  descripcion?: string;
  precio: number;
  stock?: number;
  categoria_id?: number | null;
}

export interface ApiResponse<T> {
  ok: boolean;
  data: T;
  mensaje?: string;
}
