# Reto 3 — Frontend "Gestión de Clientes" (CRM)

Frontend React + TypeScript + MUI v7 que consume la API REST construida
en los Retos 1 y 2 (`proyecto-mvc`).

---

## Endpoints consumidos

| # | Método | URL                  | Uso en la UI                                |
|---|--------|----------------------|----------------------------------------------|
| 1 | GET    | `/api/clientes`      | Listar todos los clientes en cards          |
| 2 | POST   | `/api/clientes`      | Crear nuevo cliente desde el modal          |
| 3 | PUT    | `/api/clientes/:id`  | Cambiar estado (activo / prospecto / inactivo) desde el menú de la card |
| 4 | DELETE | `/api/clientes/:id`  | Eliminar desde el botón en cada card        |

---

## Funcionalidades implementadas

- Listado de clientes en **grid de tarjetas responsive** (1 / 2 / 3 / 4 columnas)
- Cards con **avatar generado** (iniciales + color por hash del nombre)
- **Búsqueda** por texto libre (nombre + email + empresa + ciudad)
- **Filtro por estado** (toggle pills: Todos / Activos / Prospectos / Inactivos)
- **Crear cliente** vía modal con validación de email
- **Cambiar estado** desde el menú contextual de cada card
- **Eliminar cliente** con feedback visual
- **Header con stats** (total, activos, prospectos, inactivos)
- **Estado de carga** con skeletons
- **Manejo de errores** con alerta + botón "Reintentar"
- **Responsive** — funciona en celular
- **Toques visuales**: gradientes, hover en cards, banda de color por estado, snackbars

---

## Stack

| Capa | Tecnología |
|---|---|
| UI | React 19 + TypeScript + Material UI v7 |
| Server state | TanStack React Query 5 |
| Build | CRACO + Webpack 5 (Module Federation) |

---

## Cómo correr

### 1. Backend (Retos 1 y 2 — `proyecto-mvc`)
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
│   ├── apiClient.ts           ← fetch wrapper + endpoints tipados
│   └── types.ts               ← Cliente, NuevoCliente, EstadoCliente
├── hooks/
│   └── useClientes.ts         ← useQuery + 3 mutations (React Query)
└── ui/
    ├── pages/
    │   └── NotificationsPage.tsx     ← Página principal
    └── components/
        ├── ClienteCard.tsx           ← Card con avatar, datos y menu de estado
        └── NuevoClienteDialog.tsx    ← Modal de creación
```
