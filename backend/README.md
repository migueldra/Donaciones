# Backend - Sistema de Donaciones con Integración Wompi

Backend production-ready para integración de pasarelas de pago en Colombia usando Wompi WebCheckout.

## 🚀 Stack Tecnológico

- **Runtime**: Node.js 20 + TypeScript
- **Framework**: Fastify
- **Base de Datos**: PostgreSQL con Prisma ORM
- **Validación**: Zod
- **Logging**: Pino
- **Deploy**: Docker + Docker Compose

## 📋 Requisitos Previos

- Node.js 20 o superior
- Docker y Docker Compose (para desarrollo con contenedores)
- PostgreSQL 16 (si no usas Docker)
- Cuenta en Wompi con credenciales de API

## 🔧 Instalación

### Opción 1: Desarrollo Local (sin Docker)

1. **Clonar e instalar dependencias:**
```bash
cd backend
npm install
```

2. **Configurar variables de entorno:**
```bash
cp env.example .env
# Editar .env con tus credenciales reales
```

3. **Configurar base de datos:**
```bash
# Asegúrate de que PostgreSQL esté corriendo
# Actualiza DATABASE_URL en .env

# Generar Prisma Client
npm run db:generate

# Ejecutar migraciones
npm run db:migrate
```

4. **Iniciar servidor:**
```bash
npm run dev
```

El servidor estará disponible en `http://localhost:3000`

### Opción 2: Docker (Recomendado)

1. **Configurar variables de entorno:**
```bash
cp env.example .env
# Editar .env con tus credenciales de Wompi
```

2. **Construir y levantar contenedores:**
```bash
docker-compose up --build
```

Esto levantará:
- PostgreSQL en `localhost:5432`
- Backend en `http://localhost:3000`

## 🔑 Configuración de Wompi

### 1. Obtener Credenciales

1. Inicia sesión en [Wompi](https://wompi.co)
2. Ve a **Configuración > API Keys**
3. Copia:
   - **Public Key** (`pub_test_...` o `pub_prod_...`)
   - **Private Key** (`prv_test_...` o `prv_prod_...`)
   - **Integrity Secret** (para validación de integridad)
   - **Webhook Secret** (para validar webhooks)

### 2. Configurar Webhook en Wompi

1. En el panel de Wompi, ve a **Webhooks**
2. Agrega una URL: `https://tu-dominio.com/api/payments/webhook`
3. Selecciona los eventos:
   - `transaction.approved`
   - `transaction.declined`
   - `transaction.voided`
   - `transaction.pending`
4. Copia el **Webhook Secret** y agrégalo a `.env` como `WOMPI_WEBHOOK_SECRET`

### 3. Variables de Entorno

```env
WOMPI_PUBLIC_KEY=pub_test_xxxxxxxxxxxxxxxxxxxxx
WOMPI_PRIVATE_KEY=prv_test_xxxxxxxxxxxxxxxxxxxxx
WOMPI_WEBHOOK_SECRET=wompi_webhook_secret_xxxxxxxxxxxxxxxxxxxxx
WOMPI_BASE_URL=https://production.wompi.co/v1
WOMPI_INTEGRITY_SECRET=wompi_integrity_secret_xxxxxxxxxxxxxxxxxxxxx
```

**Nota**: Para desarrollo, usa `https://sandbox.wompi.co/v1` y credenciales de prueba.

## 📡 Endpoints API

### Base URL
```
http://localhost:3000/api
```

### 1. Crear Orden

**POST** `/orders`

Crea una nueva orden de donación.

**Request Body:**
```json
{
  "items": [
    {
      "name": "Donación Educación Judía",
      "quantity": 1,
      "price": 50000
    }
  ],
  "totalAmount": 50000,
  "currency": "COP",
  "customerEmail": "donante@example.com",
  "metadata": {
    "cause": "educacion"
  }
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "uuid-del-orden",
    "orderNumber": "ORD-1234567890-ABC123",
    "status": "CREATED",
    "totalAmount": "50000",
    "currency": "COP",
    "customerEmail": "donante@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Ejemplo cURL:**
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {
        "name": "Donación Educación Judía",
        "quantity": 1,
        "price": 50000
      }
    ],
    "totalAmount": 50000,
    "currency": "COP",
    "customerEmail": "donante@example.com"
  }'
```

### 2. Crear Checkout

**POST** `/payments/checkout`

Crea una sesión de pago en Wompi y retorna la URL de redirección.

**Request Body:**
```json
{
  "orderId": "uuid-del-orden"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "redirectUrl": "https://checkout.wompi.co/l/xxxxx",
    "orderId": "uuid-del-orden",
    "transactionId": "wompi-transaction-id"
  }
}
```

**Ejemplo cURL:**
```bash
curl -X POST http://localhost:3000/api/payments/checkout \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": "uuid-del-orden"
  }'
```

### 3. Obtener Estado de Orden

**GET** `/orders/:id`

Obtiene el estado actual de una orden.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid-del-orden",
    "orderNumber": "ORD-1234567890-ABC123",
    "status": "APPROVED",
    "totalAmount": "50000",
    "currency": "COP",
    "customerEmail": "donante@example.com",
    "items": [...],
    "wompiId": "wompi-transaction-id",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:35:00.000Z"
  }
}
```

**Ejemplo cURL:**
```bash
curl http://localhost:3000/api/orders/uuid-del-orden
```

### 4. Webhook (Wompi → Backend)

**POST** `/payments/webhook`

Endpoint que recibe eventos de Wompi. **No requiere autenticación**, usa validación HMAC.

**Headers requeridos:**
```
X-Wompi-Signature: <firma-hmac>
```

**Ejemplo de payload de Wompi:**
```json
{
  "event": "transaction.approved",
  "data": {
    "transaction": {
      "id": "wompi-transaction-id",
      "status": "APPROVED",
      "amount_in_cents": 5000000,
      "currency": "COP",
      "reference": "ORD-1234567890-ABC123"
    }
  },
  "timestamp": 1705312200
}
```

## 🔒 Seguridad

### Validación de Webhooks

El backend valida automáticamente la firma HMAC de los webhooks usando `WOMPI_WEBHOOK_SECRET`:

1. Wompi envía el payload con header `X-Wompi-Signature`
2. El backend calcula el HMAC-SHA256 del payload usando el secret
3. Compara ambas firmas de forma segura (timing-safe)
4. Si no coinciden, rechaza el webhook con 401

### Idempotencia

Los webhooks son **idempotentes**:
- Cada evento se identifica por `transactionId-eventType`
- Si el mismo evento llega 2 veces, solo se procesa la primera
- Evita duplicación de actualizaciones de estado

### Rate Limiting

- **100 requests por minuto** por IP
- Aplicado a todos los endpoints excepto `/health`

## 📊 Estados de Orden

| Estado | Descripción |
|--------|-------------|
| `CREATED` | Orden creada, pendiente de pago |
| `PENDING` | Pago iniciado, esperando confirmación |
| `APPROVED` | Pago aprobado exitosamente |
| `DECLINED` | Pago rechazado |
| `CANCELLED` | Orden cancelada |
| `REFUNDED` | Pago reembolsado |

## 🧪 Testing

### Flujo Completo de Prueba

1. **Crear orden:**
```bash
ORDER_RESPONSE=$(curl -s -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "items": [{"name": "Test", "quantity": 1, "price": 10000}],
    "totalAmount": 10000,
    "currency": "COP",
    "customerEmail": "test@example.com"
  }')

ORDER_ID=$(echo $ORDER_RESPONSE | jq -r '.data.id')
echo "Order ID: $ORDER_ID"
```

2. **Crear checkout:**
```bash
CHECKOUT_RESPONSE=$(curl -s -X POST http://localhost:3000/api/payments/checkout \
  -H "Content-Type: application/json" \
  -d "{\"orderId\": \"$ORDER_ID\"}")

REDIRECT_URL=$(echo $CHECKOUT_RESPONSE | jq -r '.data.redirectUrl')
echo "Redirect to: $REDIRECT_URL"
```

3. **Verificar estado:**
```bash
curl http://localhost:3000/api/orders/$ORDER_ID | jq
```

## 🐳 Docker

### Comandos Útiles

```bash
# Levantar servicios
docker-compose up -d

# Ver logs
docker-compose logs -f backend

# Detener servicios
docker-compose down

# Reconstruir
docker-compose up --build

# Acceder a PostgreSQL
docker-compose exec postgres psql -U donaciones_user -d donaciones_db
```

## 📝 Scripts Disponibles

```bash
npm run dev          # Desarrollo con hot-reload
npm run build        # Compilar TypeScript
npm run start        # Ejecutar producción
npm run db:migrate   # Ejecutar migraciones
npm run db:generate  # Generar Prisma Client
npm run db:studio    # Abrir Prisma Studio
npm run lint         # Linter
npm run type-check   # Verificar tipos TypeScript
```

## 🏗️ Estructura del Proyecto

```
backend/
├── src/
│   ├── config/          # Configuración (env, etc.)
│   ├── controllers/     # Lógica de controladores
│   ├── services/        # Lógica de negocio
│   ├── routes/          # Definición de rutas
│   ├── middleware/      # Middlewares (error handler, etc.)
│   ├── types/           # Tipos TypeScript
│   ├── utils/           # Utilidades (logger, etc.)
│   └── app.ts           # Punto de entrada
├── prisma/
│   └── schema.prisma    # Schema de base de datos
├── Dockerfile
├── docker-compose.yml
└── package.json
```

## 🔍 Logging

Los logs se generan con **Pino** y están estructurados en JSON:

```json
{
  "level": 30,
  "time": 1705312200000,
  "msg": "Order created successfully",
  "orderId": "uuid",
  "orderNumber": "ORD-..."
}
```

En desarrollo, se muestran formateados con `pino-pretty`.

## ⚠️ Notas Importantes

1. **Nunca almacenes números de tarjeta**: El checkout es hospedado por Wompi
2. **Usa HTTPS en producción**: Especialmente para webhooks
3. **Valida montos**: El backend valida que `totalAmount` coincida con la suma de items
4. **Manejo de errores**: Todos los errores se loguean y retornan respuestas consistentes
5. **Variables de entorno**: Nunca commitees `.env` con credenciales reales

## 🚀 Deploy a Producción

1. Configura variables de entorno en tu plataforma (Vercel, Railway, AWS, etc.)
2. Asegúrate de que `WOMPI_BASE_URL` apunte a producción
3. Configura el webhook en Wompi con tu URL de producción
4. Ejecuta migraciones: `npm run db:migrate`
5. Inicia el servidor: `npm start`

## 📞 Soporte

Para problemas o preguntas sobre la integración con Wompi, consulta:
- [Documentación Wompi](https://docs.wompi.co)
- [Panel de Wompi](https://wompi.co)

---

**Desarrollado con ❤️ para la Comunidad Judía de Bogotá**
