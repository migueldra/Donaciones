// ⚠️ CONFIGURACIÓN DE PASARELA DE PAGOS
// 
// IMPORTANTE: Este archivo contiene configuración sensible.
// No lo subas a repositorios públicos con información real.
//
// 📖 GUÍA RÁPIDA PARA ePayco:
// 1. Ve a https://secure.epayco.co/login e inicia sesión
// 2. Busca en "Configuración" → "API" → "Credenciales"
// 3. Copia tu "p_cust_id_cliente" y tu "p_key"
// 4. Pega esos valores abajo en customerId y key
// 5. ¡Listo! NO necesitas crear ningún "link de pago"
//
// Ver GUIA_EPAYCO.md para instrucciones detalladas paso a paso

// Tipo de pasarela a usar: 'epayco' | 'wompi' | 'payu'
export const paymentGatewayType: 'epayco' | 'wompi' | 'payu' = 'epayco'

// Configuración para ePayco
export const ePaycoConfig = {
  // ID del cliente (p_cust_id_cliente)
  customerId: '1571627',
  
  // Clave (p_key)
  key: '7c7553bdedad1fe828af9a3e110ee175bad60152',
  
  // URL de checkout de ePayco (ya no se usa con Smart Checkout, pero se mantiene por compatibilidad)
  checkoutUrl: 'https://secure.payco.co/checkoutopen.php',
  
  // URLs de retorno (relativas a tu dominio)
  returnUrl: '/donacion-exitosa',
  confirmationUrl: '/donacion-confirmacion', // URL para confirmación de pago
  
  // Configuración de moneda y descripción
  currency: 'COP',
  currencyCode: 'COP',
  description: 'DONACIONES',
  detail: 'DONACIONES COMUNIDAD',
  
  // Modo de prueba (true para pruebas, false para producción)
  testMode: true, // ⚠️ Cambia a false en producción
}

// Configuración para Wompi (si decides usarlo)
export const wompiConfig = {
  // URL base de la pasarela de pagos
  // Para Wompi con Link: 'https://checkout.wompi.co/l/YOUR_LINK_ID'
  // Para Wompi API: 'https://checkout.wompi.co/l/'
  baseUrl: '', // ⚠️ CONFIGURA ESTE CAMPO
  
  // Public Key / Merchant ID (opcional para algunos métodos)
  // Para Wompi: 'pub_test_xxxxx' o 'pub_prod_xxxxx'
  publicKey: '', // ⚠️ CONFIGURA ESTE CAMPO si es necesario
  
  // URLs de retorno (relativas a tu dominio)
  returnUrl: '/donacion-exitosa',
  cancelUrl: '/donacion-cancelada',
  
  // Configuración de moneda y descripción
  currency: 'COP',
  description: 'Donación a Comunidad Judía',
}

// Configuración para PayU (si decides usarlo)
export const payUConfig = {
  baseUrl: 'https://checkout.payulatam.com/ppp-web-gateway-payu/',
  publicKey: '', // ⚠️ CONFIGURA ESTE CAMPO
  returnUrl: '/donacion-exitosa',
  cancelUrl: '/donacion-cancelada',
  currency: 'COP',
  description: 'Donación a Comunidad Judía',
}

// Exportar configuración según el tipo seleccionado (para compatibilidad)
export const paymentGateway = paymentGatewayType === 'epayco' ? {
  type: 'epayco',
  ...ePaycoConfig,
} : paymentGatewayType === 'wompi' ? {
  type: 'wompi',
  ...wompiConfig,
} : {
  type: 'payu',
  ...payUConfig,
}

// Configuración de cuenta bancaria (para transferencias directas)
export const bankAccount = {
  bank: 'Bancolombia',
  accountType: 'Ahorros', // 'Ahorros' o 'Corriente'
  accountNumber: '', // ⚠️ CONFIGURA ESTE CAMPO
  accountHolder: '', // ⚠️ CONFIGURA ESTE CAMPO
  documentType: 'CC', // 'CC', 'NIT', 'CE', etc.
  documentNumber: '', // ⚠️ CONFIGURA ESTE CAMPO
  email: '', // ⚠️ Email para recibir comprobantes (opcional)
  phone: '', // ⚠️ Teléfono de contacto (opcional)
}
