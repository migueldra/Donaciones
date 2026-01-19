# 🎨 Página de Donaciones - Cyberpunk/Neon Theme

Una página completa de donaciones construida con React + TypeScript + Tailwind CSS (Vite), con una estética premium cyberpunk/neon/glassmorphism.

## ✨ Características

- 🎨 **Estética Cyberpunk/Neon**: Fondos oscuros, degradados, brillos, bordes glow
- 🧩 **Componentes Reutilizables**: Basados en shadcn/ui con estilo personalizado
- 📱 **Totalmente Responsive**: Mobile-first design
- ♿ **Accesible**: Estados focus visibles, aria-labels, buen contraste
- 🌓 **Modo Alto Contraste**: Toggle para mejorar la accesibilidad
- ✅ **Validaciones**: Formularios validados con Zod
- 🔔 **Notificaciones**: Toasts con Sonner
- 🎯 **Animaciones Suaves**: Contadores animados, transiciones fluidas

## 🚀 Instalación y Ejecución

### Prerrequisitos

- Node.js 18+ 
- npm o yarn

### Pasos

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Ejecutar en modo desarrollo:**
   ```bash
   npm run dev
   ```

3. **Abrir en el navegador:**
   ```
   http://localhost:5173
   ```

4. **Build para producción:**
   ```bash
   npm run build
   ```

5. **Preview del build:**
   ```bash
   npm run preview
   ```

## 📦 Dependencias Principales

### Core
- **React 19** - Framework UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Framework CSS utility-first

### UI Components (shadcn/ui style)
- **@radix-ui/react-*** - Componentes accesibles base
- **lucide-react** - Iconos
- **class-variance-authority** - Variantes de componentes
- **clsx** + **tailwind-merge** - Utilidades CSS

### Funcionalidad
- **zod** - Validación de esquemas
- **sonner** - Notificaciones toast
- **framer-motion** - Animaciones (ya incluido)
- **tailwindcss-animate** - Animaciones de Tailwind

## 📁 Estructura del Proyecto

```
react-donaciones/
├── src/
│   ├── components/
│   │   ├── ui/              # Componentes base (shadcn/ui style)
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── checkbox.tsx
│   │   │   ├── textarea.tsx
│   │   │   ├── select.tsx
│   │   │   ├── tabs.tsx
│   │   │   └── progress.tsx
│   │   ├── Navbar.tsx       # Header fijo con navegación
│   │   ├── Hero.tsx         # Sección hero con CTAs
│   │   ├── CausesSection.tsx # Causas destacadas
│   │   ├── CauseCard.tsx    # Card individual de causa
│   │   ├── ImpactSection.tsx # Métricas con contadores animados
│   │   ├── HowItWorksSection.tsx # 3 pasos del proceso
│   │   ├── DonationWidget.tsx # Panel de donación completo
│   │   ├── TransparencySection.tsx # Tabs con reportes
│   │   ├── StoriesSection.tsx # Carrusel de historias
│   │   ├── FAQSection.tsx    # Preguntas frecuentes
│   │   ├── Footer.tsx        # Footer completo
│   │   └── ThemeToggle.tsx   # Toggle alto contraste
│   ├── lib/
│   │   └── utils.ts         # Utilidades (cn function)
│   ├── App.tsx              # Componente principal
│   ├── main.jsx             # Entry point
│   └── index.css            # Estilos globales y tema neon
├── public/                  # Assets estáticos
├── tailwind.config.js       # Configuración Tailwind
├── vite.config.js           # Configuración Vite
└── tsconfig.json            # Configuración TypeScript
```

## 🎨 Componentes Principales

### Navbar
- Header fijo con efecto glassmorphism al hacer scroll
- Links de navegación (Inicio, Causas, Transparencia, FAQ, Contacto)
- Botón "Donar" destacado
- Menú móvil responsive

### Hero
- Título poderoso con efectos neon
- Subtítulo descriptivo
- 2 CTAs principales: "Donar ahora" y "Ver causas"
- Indicadores de confianza (estadísticas)
- Efectos de fondo animados

### CausesSection
- Grid de cards con causas destacadas
- Cada card muestra: imagen, nombre, meta, progreso (barra), donantes
- Botón "Apoyar" en cada card

### ImpactSection
- 4 métricas principales
- Contadores animados al hacer scroll
- Iconos representativos

### HowItWorksSection
- 3 pasos del proceso de donación
- Cards con iconos y descripciones
- Línea conectora entre pasos (desktop)

### DonationWidget
- Selector de monto (presets + personalizado)
- Selector de frecuencia (única/mensual)
- Selector de método de pago (tarjeta, PSE, PayPal)
- Formulario completo con validaciones Zod
- Checkboxes: certificado y anónimo
- Estados de carga y éxito/error con toasts

### TransparencySection
- Tabs: Reportes, Destino de fondos, Auditorías
- Tabla de reportes con links a PDFs (mock)
- Gráficos de distribución de fondos
- Lista de auditorías externas

### StoriesSection
- Carrusel simple de historias de donantes
- Navegación con botones y dots
- Cards con foto, nombre, rol y testimonio

### FAQSection
- Accordion con preguntas frecuentes
- Animaciones suaves de apertura/cierre

### Footer
- Links organizados por categorías
- Newsletter subscription
- Información de contacto
- Redes sociales
- Copyright

## 🎨 Tema Neon/Cyberpunk

### Colores
- **Neon Cyan**: `#00f0ff` - Color principal
- **Neon Pink**: `#ff00ff` - Acentos
- **Neon Purple**: `#9d00ff` - Gradientes
- **Dark Background**: `#0a0a0f` - Fondo oscuro
- **Dark Surface**: `#1a1a2e` - Superficies

### Efectos
- **Glassmorphism**: Fondos semitransparentes con blur
- **Neon Borders**: Bordes con glow
- **Neon Text**: Texto con sombra glow
- **Gradients**: Degradados neon en botones y fondos
- **Shadows**: Sombras con colores neon

### Utilidades CSS
- `.glass` - Efecto glassmorphism básico
- `.glass-strong` - Glassmorphism más intenso
- `.neon-border` - Borde con glow
- `.neon-text` - Texto con efecto neon
- `.text-glow` - Sombra de texto glow

## 🔧 Configuración

### Path Aliases
El proyecto usa `@/` como alias para `src/`:
```typescript
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
```

### Tailwind Config
Incluye:
- Colores neon personalizados
- Sombras con glow
- Animaciones personalizadas
- Gradientes neon

## 📝 Validaciones

El formulario de donación usa **Zod** para validaciones:
- Monto: mínimo $1
- Email: formato válido
- Nombre: mínimo 2 caracteres
- Documento: mínimo 5 caracteres
- Todos los campos requeridos están marcados

## 🎯 Simulación de API

El widget de donación simula una llamada API con:
- `setTimeout` de 2 segundos
- 90% tasa de éxito (10% de error para testing)
- Toasts de éxito/error con Sonner

## ♿ Accesibilidad

- Estados focus visibles en todos los elementos interactivos
- `aria-label` en botones iconos
- Contraste adecuado (WCAG AA)
- Modo alto contraste disponible
- Navegación por teclado funcional

## 📱 Responsive

- **Mobile First**: Diseño optimizado para móviles
- **Breakpoints**: sm (640px), md (768px), lg (1024px)
- **Grids adaptativos**: Se ajustan según el tamaño de pantalla
- **Menú móvil**: Hamburger menu en pantallas pequeñas

## 🚀 Próximos Pasos (Opcional)

- [ ] Integración con API real de pagos
- [ ] Dashboard de donante
- [ ] Historial de donaciones
- [ ] Más animaciones con Framer Motion
- [ ] Modo oscuro/claro (actualmente solo oscuro)
- [ ] Internacionalización (i18n)

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

**Desarrollado con ❤️ usando React + TypeScript + Tailwind CSS**
