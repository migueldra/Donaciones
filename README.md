# Proyecto Donaciones

Proyecto full-stack para gestión de donaciones con integración de pasarelas de pago en Colombia.

## Estructura del Proyecto

```
ProjectosVSC/
├── backend/          # Backend API (Fastify + TypeScript + Prisma)
└── react-donaciones/ # Frontend (React + Vite + Tailwind)
```

## Inicio Rápido

### Backend

```bash
cd backend
npm install
cp env.example .env
npm run db:generate
npm run db:migrate
npm run dev
```

### Frontend

```bash
cd react-donaciones
npm install
npm run dev
```

## Tecnologías

- **Backend**: Fastify, TypeScript, Prisma, PostgreSQL
- **Frontend**: React, Vite, Tailwind CSS, Framer Motion

## Licencia

MIT
