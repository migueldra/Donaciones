#!/bin/bash

# Script para probar webhook de Wompi localmente
# Requiere: ngrok o similar para exponer el endpoint local

# Configuración
WEBHOOK_URL="http://localhost:3000/api/payments/webhook"
ORDER_ID="your-order-id-here"
TRANSACTION_ID="wompi-transaction-id-here"

# Ejemplo de payload de webhook de Wompi (transacción aprobada)
PAYLOAD='{
  "event": "transaction.approved",
  "data": {
    "transaction": {
      "id": "'"$TRANSACTION_ID"'",
      "status": "APPROVED",
      "amount_in_cents": 5000000,
      "currency": "COP",
      "reference": "ORD-1234567890-ABC123",
      "created_at": "2024-01-15T10:30:00.000Z"
    }
  },
  "timestamp": 1705312200
}'

# Calcular firma HMAC (requiere WOMPI_WEBHOOK_SECRET)
# Nota: En producción, Wompi calcula esto automáticamente
# Para pruebas locales, puedes deshabilitar temporalmente la validación

echo "Testing webhook endpoint..."
echo "Payload: $PAYLOAD"
echo ""

# Enviar webhook (sin firma para pruebas - ajustar según necesidad)
curl -X POST "$WEBHOOK_URL" \
  -H "Content-Type: application/json" \
  -H "X-Wompi-Signature: test-signature" \
  -d "$PAYLOAD"

echo ""
echo ""
echo "Nota: Para pruebas reales, usa ngrok para exponer tu endpoint local"
echo "ngrok http 3000"
echo "Luego configura la URL de ngrok en el panel de Wompi"
