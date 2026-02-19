# Proyecto Donaciones

Proyecto full-stack para gestión de donaciones con integración de pasarelas de pago en Colombia.

## Estructura del Proyecto

```
ProjectosVSC/
├── backend/          # Backend API (Fastify + TypeScript + Prisma)
└── react-donaciones/ # Frontend (React + Vite + Tailwind)
```

## Inicio Rápido

### Instalación

```bash
# Instalar todas las dependencias (raíz, backend y frontend)
npm run install:all
```

### Configuración del Backend

```bash
cd backend
cp env.example .env
# Editar .env con tus credenciales
npm run db:generate
npm run db:migrate
```

### Ejecutar el Proyecto

Desde la raíz del proyecto (`ProjectosVSC`):

```bash
# Ejecutar ambos proyectos simultáneamente (recomendado)
npm run dev
# o
npm run dev:all

# O ejecutar por separado:
npm run dev:backend    # Solo backend
npm run dev:frontend   # Solo frontend
```

### Scripts Disponibles

- `npm run dev` - Ejecuta backend y frontend simultáneamente (alias de dev:all)
- `npm run dev:all` - Ejecuta backend y frontend simultáneamente
- `npm run dev:backend` - Solo backend (puerto por defecto: ver .env)
- `npm run dev:frontend` - Solo frontend (puerto 5173)
- `npm run build` - Construye ambos proyectos
- `npm run build:backend` - Solo backend
- `npm run build:frontend` - Solo frontend

## Pasarela de Pagos

El proyecto está configurado para usar **ePayco Smart Checkout** como pasarela de pagos principal.

### Configuración de ePayco

Las credenciales de ePayco están configuradas en:
- **Backend**: `backend/.env` (variables `EPAYCO_PUBLIC_KEY` y `EPAYCO_PRIVATE_KEY`)
- **Frontend**: `react-donaciones/src/config/bankAccount.ts`

### Variables de Entorno del Backend

Asegúrate de configurar estas variables en `backend/.env`:

```env
EPAYCO_PUBLIC_KEY=1571627
EPAYCO_PRIVATE_KEY=7c7553bdedad1fe828af9a3e110ee175bad60152
```

### Variables de Entorno del Frontend

Crea un archivo `.env` en `react-donaciones/`:

```env
VITE_API_URL=http://localhost:3000
```

## Tecnologías

- **Backend**: Fastify, TypeScript, Prisma, PostgreSQL
- **Frontend**: React, Vite, Tailwind CSS, Framer Motion
- **Pasarela de Pagos**: ePayco Smart Checkout

## Licencia

MIT
