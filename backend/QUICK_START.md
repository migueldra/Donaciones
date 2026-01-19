# 🚀 Quick Start Guide

## Inicio Rápido (5 minutos)

### 1. Configuración Inicial

```bash
cd backend
cp env.example .env
```

Edita `.env` y agrega tus credenciales de Wompi (puedes usar credenciales de prueba/sandbox).

### 2. Con Docker (Más Fácil)

```bash
docker-compose up --build
```

Esto automáticamente:
- ✅ Levanta PostgreSQL
- ✅ Ejecuta migraciones
- ✅ Inicia el backend

### 3. Sin Docker

```bash
# Instalar dependencias
npm install

# Configurar base de datos (asegúrate de que PostgreSQL esté corriendo)
npm run db:generate
npm run db:migrate

# Iniciar servidor
npm run dev
```

### 4. Probar que Funciona

```bash
# Health check
curl http://localhost:3000/health

# Crear una orden de prueba
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "items": [{"name": "Test", "quantity": 1, "price": 10000}],
    "totalAmount": 10000,
    "currency": "COP",
    "customerEmail": "test@example.com"
  }'
```

## 📝 Próximos Pasos

1. **Configura Wompi**: Obtén tus credenciales del panel de Wompi
2. **Configura Webhook**: En el panel de Wompi, agrega tu URL de webhook
3. **Prueba el Flujo Completo**: Sigue los ejemplos en `README.md`

## 🔧 Troubleshooting

### Error: "Cannot connect to database"
- Verifica que PostgreSQL esté corriendo
- Revisa `DATABASE_URL` en `.env`

### Error: "Wompi API error"
- Verifica tus credenciales en `.env`
- Asegúrate de usar la URL correcta (sandbox vs producción)

### Error: "Webhook signature invalid"
- Verifica `WOMPI_WEBHOOK_SECRET` en `.env`
- Asegúrate de que coincida con el secret configurado en Wompi

## 📚 Documentación Completa

Ver `README.md` para documentación detallada.
