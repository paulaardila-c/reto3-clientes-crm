# Reto 3 — Frontend "Catálogo de Productos"

Frontend React + TypeScript + MUI v7 que consume la API REST construida en el Reto 2
(`proyecto-mvc`).

---

## Endpoints consumidos

| # | Método | URL                  | Uso en la UI                                    |
|---|--------|----------------------|--------------------------------------------------|
| 1 | GET    | `/api/productos`     | Listar todos los productos en cards             |
| 2 | GET    | `/api/categorias`    | Llenar el filtro y el dropdown del formulario   |
| 3 | POST   | `/api/productos`     | Crear nuevo producto desde el modal             |
| 4 | DELETE | `/api/productos/:id` | Eliminar desde el botón en cada card            |

---

## Funcionalidades implementadas

- Listado de productos en **grid de tarjetas responsive** (1 / 2 / 3 / 4 columnas según pantalla)
- **Búsqueda** por texto libre (nombre + descripción)
- **Filtro por categoría** (dropdown) — segundo endpoint consumido
- **Crear producto** vía modal con validación
- **Eliminar producto** con confirmación visual y feedback
- **Header con stats** (total productos, categorías, valor de inventario en COP)
- **Estado de carga** con skeletons
- **Manejo de errores** con alerta + botón "Reintentar"
- **Responsive** — funciona en celular
- **Toques visuales**: gradientes, hover en cards, chips de estado, snackbars

---

## Stack

| Capa | Tecnología |
|---|---|
| UI | React 19 + TypeScript + Material UI v7 |
| Server state | TanStack React Query 5 |
| Build | CRACO + Webpack 5 (Module Federation) |

---

## Cómo correr

### 1. Backend (Reto 2 — `proyecto-mvc`)
```bash
cd proyecto-mvc
npm install
npm start          # Levanta API en http://localhost:3000
```

### 2. Frontend (este proyecto)
```bash
npm install --legacy-peer-deps
npm start          # Levanta UI en http://localhost:8081/notifications/
```

> ⚠️ La URL es `/notifications/` (no `/`) porque el template está configurado
> como microfrontend con `publicPath: '/notifications/'` en `craco.config.js`.

### 3. Variables de entorno (`.env.development`)
```
PORT=8081
REACT_APP_API_URL=http://localhost:3000
```

---

## Estructura del código nuevo

```
src/modules/notifications/
├── api/
│   ├── apiClient.ts          ← fetch wrapper + endpoints tipados
│   └── types.ts              ← Producto, Categoria, NuevoProducto
├── hooks/
│   └── useProductos.ts       ← useQuery + useMutation (React Query)
└── ui/
    ├── pages/
    │   └── NotificationsPage.tsx   ← Página principal
    └── components/
        ├── ProductoCard.tsx        ← Card individual
        └── NuevoProductoDialog.tsx ← Modal de creación
```
