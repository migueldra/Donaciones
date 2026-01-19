# 🎯 Guía Simple: Configurar ePayco (Paso a Paso)

## ⚠️ IMPORTANTE: ePayco NO usa "links de pago"

A diferencia de Wompi, **ePayco NO requiere crear un "link de pago"**. Solo necesitas tus credenciales y ya está listo.

---

## 📋 Paso 1: Obtener tus credenciales de ePayco

### Si YA tienes cuenta en ePayco:

1. **Inicia sesión** en: https://secure.epayco.co/login
2. Ve a **"Configuración"** o **"API"** o **"Credenciales"**
3. Busca estas dos cosas:
   - **`p_cust_id_cliente`** (ID del cliente) - Ejemplo: `1571627`
   - **`p_key`** (Clave) - Ejemplo: `f51f1b469492b4942c6817bdc2b3eaed85e5d940`

### Si NO tienes cuenta en ePayco:

1. **Regístrate** en: https://secure.epayco.co/registro
2. Completa el proceso de registro
3. Verifica tu cuenta (te enviarán un email)
4. Inicia sesión y ve a **"Configuración"** o **"API"**
5. Copia tu **`p_cust_id_cliente`** y tu **`p_key`**

---

## 📝 Paso 2: Configurar en tu código

Abre el archivo: `src/config/bankAccount.ts`

Busca estas líneas (alrededor de la línea 18-21):

```typescript
export const ePaycoConfig = {
  // ID del cliente (p_cust_id_cliente)
  customerId: '1571627', // ⚠️ Pega aquí tu ID de ePayco
  
  // Clave (p_key)
  key: 'f51f1b469492b4942c6817bdc2b3eaed85e5d940', // ⚠️ Pega aquí tu clave
```

### ✅ Lo que debes hacer:

1. **Reemplaza** `'1571627'` con tu **ID de cliente real** de ePayco
2. **Reemplaza** `'f51f1b469492b4942c6817bdc2b3eaed85e5d940'` con tu **clave real** de ePayco

### Ejemplo:

Si tu ID es `1234567` y tu clave es `abc123def456...`, quedaría así:

```typescript
export const ePaycoConfig = {
  customerId: '1234567', // ✅ Tu ID real
  key: 'abc123def456ghi789jkl012mno345pqr678stu901vwx234yz', // ✅ Tu clave real
  // ... resto del código
}
```

---

## 🧪 Paso 3: Modo de Prueba vs Producción

### Para PRUEBAS (recomendado al inicio):

```typescript
testMode: true, // ✅ Cambia a true para probar
```

### Para PRODUCCIÓN (cuando estés listo):

```typescript
testMode: false, // ✅ Cambia a false cuando vayas a recibir pagos reales
```

---

## ✅ Paso 4: ¡Listo! Ya está configurado

**NO necesitas hacer nada más.** El código ya está preparado para:

- ✅ Crear el formulario automáticamente
- ✅ Enviar los datos a ePayco
- ✅ Redirigir al usuario al checkout de ePayco
- ✅ Procesar el pago

---

## 🔍 ¿Cómo verificar que funciona?

1. **Abre tu aplicación** en el navegador
2. **Llena el formulario** de donación
3. **Haz clic en "Donar"**
4. **Deberías ser redirigido** a la página de pago de ePayco

Si ves la página de ePayco, ¡está funcionando! 🎉

---

## ❓ Preguntas Frecuentes

### ¿Necesito crear un "link de pago"?
**NO.** ePayco funciona diferente. Solo necesitas tus credenciales.

### ¿Dónde encuentro mis credenciales?
En el panel de ePayco, sección **"Configuración"** o **"API"** o **"Credenciales"**.

### ¿Qué es `p_cust_id_cliente`?
Es tu **ID de cliente** en ePayco. Es un número que te identifica.

### ¿Qué es `p_key`?
Es tu **clave secreta** de ePayco. Es como una contraseña para autenticarte.

### ¿Puedo usar las credenciales de ejemplo?
**NO.** Esas son credenciales de ejemplo. Debes usar **TUS credenciales reales** de ePayco.

### ¿Cómo sé si estoy en modo prueba?
Si `testMode: true`, estás en modo prueba. Los pagos no serán reales.

---

## 🆘 ¿Problemas?

### Error: "La pasarela de pagos ePayco no está configurada"
- Verifica que `customerId` y `key` tengan valores (no estén vacíos)
- Asegúrate de que las credenciales sean correctas

### No me redirige a ePayco
- Abre la consola del navegador (F12) y revisa si hay errores
- Verifica que `paymentGatewayType` esté en `'epayco'`

### ¿Dónde está mi `p_key`?
- En el panel de ePayco, busca en **"Configuración"** → **"API"** → **"Credenciales"**
- Si no la encuentras, contacta al soporte de ePayco

---

## 📞 Contacto

- **Soporte ePayco**: https://epayco.co/soporte
- **Documentación ePayco**: https://docs.epayco.co/

---

**¡Eso es todo! Solo necesitas tus credenciales y ya está funcionando.** 🚀
