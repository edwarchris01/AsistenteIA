# Asistentes IA - Gestor de Asistentes Inteligentes

Una aplicación web moderna y responsive construida con Next.js 14 (App Router), TypeScript y Tailwind CSS para gestionar y entrenar asistentes de inteligencia artificial con persistencia local.

## 🚀 Características Implementadas

### ✅ Funcionalidades Core
- **Gestión Completa CRUD**: Crear, listar, editar y eliminar asistentes
- **Modal de 2 Pasos**: Flujo guiado para creación/edición con indicador visual de progreso
- **Validaciones en Tiempo Real**: 
  - Nombre mínimo 3 caracteres
  - Campos requeridos en cada paso
  - Suma de porcentajes debe ser exactamente 100%
- **Persistencia Local**: Almacenamiento en localStorage con versionado y recuperación segura
- **Entrenamiento de Asistentes**: Textarea para definir reglas e instrucciones
- **Chat Simulado**: Interfaz de chat con respuestas aleatorias y delay realista (1-2s)
- **Estados de Carga y Error**: Manejo apropiado de todos los estados de la aplicación

### 🎨 Interfaz de Usuario
- **UI Moderna y Limpia**: Siguiendo los wireframes proporcionados
- **Totalmente Responsive**: Mobile-first con breakpoints en tablet y desktop
- **Cards con Información Clara**: Muestra nombre, idioma, tono, audio y distribución de respuestas
- **Empty State**: Mensaje amigable cuando no hay asistentes
- **Transiciones Suaves**: Animaciones y efectos hover en todos los elementos interactivos
- **Accesibilidad**: Labels, ARIA attributes, focus visible, navegación por teclado

### 🛠️ Arquitectura Técnica
- **Next.js 14 App Router**: Estructura moderna con Server/Client Components
- **TypeScript Estricto**: Tipado completo en toda la aplicación
- **Componentes Reutilizables**: Button, Input, Select, Modal, Toast
- **Hooks Personalizados**: useAssistants, useLocalStorage
- **Separación de Responsabilidades**: 
  - `/lib` para lógica de negocio (storage, validators, constants)
  - `/types` para definiciones de tipos
  - `/hooks` para lógica reutilizable
  - `/components` organizados por dominio (ui, assistant, chat)

## 📦 Estructura del Proyecto

```
/app
  /layout.tsx           # Layout principal con metadata
  /page.tsx             # Página de listado de asistentes
  /globals.css          # Estilos globales y animaciones
  /[id]/page.tsx        # Página de entrenamiento y chat
/components
  /assistant
    AssistantCard.tsx           # Card individual de asistente
    AssistantFormModal.tsx      # Modal de creación/edición (2 pasos)
    AssistantActionsMenu.tsx    # Menú desplegable de acciones
  /chat
    ChatPanel.tsx              # Panel completo de chat
    ChatMessageList.tsx        # Lista de mensajes
    ChatInput.tsx              # Input para enviar mensajes
  /ui
    Button.tsx                 # Botón reutilizable con variantes
    Input.tsx                  # Input con label y error
    Select.tsx                 # Select con opciones
    Modal.tsx                  # Modal base reutilizable
    Toast.tsx                  # Notificaciones toast
/lib
  storage.ts             # Wrapper de localStorage con safe parsing
  validators.ts          # Funciones de validación
  constants.ts           # Constantes, datos iniciales, respuestas simuladas
/types
  assistant.ts           # Interfaces y tipos TypeScript
/hooks
  useLocalStorage.ts     # Hook genérico para localStorage
  useAssistants.ts       # Hook para CRUD de asistentes
```

## 🏃‍♂️ Cómo Ejecutar

### Prerequisitos
- Node.js 18+ 
- npm, yarn, pnpm o bun

### Instalación

1. **Instalar dependencias**:
```bash
npm install
# o
yarn install
# o
pnpm install
```

2. **Ejecutar en modo desarrollo**:
```bash
npm run dev
# o
yarn dev
# o
pnpm dev
```

3. **Abrir en el navegador**:
```
http://localhost:3000
```

### Build para Producción

```bash
npm run build
npm start
```

## 💡 Decisiones Técnicas

### 1. **Persistencia con localStorage**
- Implementado un wrapper seguro con try-catch para evitar errores de parsing
- Versionado de datos para manejar cambios futuros en el schema
- Inicialización automática con datos de ejemplo si no existe data previa
- Solo se accede a localStorage en cliente (dentro de useEffect)

### 2. **Validación Estricta**
- Validación por pasos en el modal (no permite avanzar sin completar paso 1)
- Validación en tiempo real de la suma de porcentajes (debe ser 100%)
- Mensajes de error claros y específicos
- Validación también en el hook antes de guardar

### 3. **Estado y Hooks Personalizados**
- `useAssistants`: Centraliza toda la lógica CRUD
- `useLocalStorage`: Hook genérico reutilizable
- Estado local en componentes solo cuando es necesario
- Loading states en operaciones asíncronas (create, update, delete)

### 4. **Componentes UI Reutilizables**
- Sistema de diseño consistente con variantes (primary, secondary, danger, ghost)
- Soporte completo para accesibilidad (aria-labels, roles, focus)
- Props extendiendo tipos nativos de HTML para máxima flexibilidad
- Diseño mobile-first con Tailwind

### 5. **Chat Simulado**
- Respuestas aleatorias de un array predefinido
- Delay aleatorio entre 1-2 segundos para simular typing
- Indicador de "escribiendo..." con animación
- Scroll automático al final de la conversación
- Timestamps en cada mensaje

### 6. **TypeScript Estricto**
- Interfaces claras para todos los datos
- Tipos para props de componentes
- No uso de `any`
- Type guards donde es necesario

## ✨ Características Destacadas

### Modal de 2 Pasos
- **Stepper visual** con círculos conectados
- **Validación por paso**: No permite avanzar sin completar correctamente
- **Suma de porcentajes**: Validación visual en tiempo real (color verde cuando suma 100%)
- **Modo create/edit**: Mismo componente reutilizable

### Gestión de Asistentes
- **Menú de acciones contextual**: Entrenar, Editar, Eliminar
- **Confirmación de eliminación**: Previene borrados accidentales
- **Feedback inmediato**: Toasts de éxito/error
- **Actualización reactiva**: UI se actualiza automáticamente tras cada operación

### Página de Entrenamiento
- **Layout de 2 columnas** en desktop (entrenamiento + chat)
- **Layout de 1 columna** en mobile
- **Tarjeta de información** del asistente en la parte superior
- **Textarea grande** para reglas de entrenamiento
- **Chat simulado funcional** con historial persistente durante la sesión

## 🎯 Fidelidad a Wireframes

La aplicación sigue fielmente los wireframes proporcionados:

1. **Página Principal (/)**: 
   - Header con título y botón "Crear Asistente"
   - Grid responsive de cards (1 columna mobile, 2-3 desktop)
   - Menú de acciones en cada card

2. **Modal de 2 Pasos**:
   - Stepper horizontal con indicadores 1 y 2
   - Paso 1: Formulario con 3 campos básicos
   - Paso 2: Longitud de respuestas + checkbox audio
   - Botones Atrás/Siguiente/Guardar según el paso

3. **Página de Entrenamiento (/[id])**:
   - Tarjeta horizontal con info del asistente
   - Layout de 2 columnas: Entrenamiento (izq) + Chat (der)
   - Textarea grande para instrucciones
   - Chat simulado con lista de mensajes e input

## ⏱️ Tiempo de Desarrollo Estimado

**Total: ~6-8 horas** distribuidas en:

- **Arquitectura y setup** (1h): Estructura de carpetas, tipos, configuración
- **Utilidades y lógica de negocio** (1h): Storage, validadores, hooks
- **Componentes UI base** (1.5h): Button, Input, Select, Modal, Toast
- **Componentes de dominio** (2h): AssistantCard, FormModal, Menu, Chat
- **Páginas y navegación** (1.5h): Lista, entrenamiento, integración
- **Estilos y responsive** (1h): Tailwind, transiciones, accesibilidad
- **Ajustes** (1h): bugfixes, polish

## 📝 Notas Adicionales

- Los datos persisten en localStorage del navegador
- Si el localStorage está corrupto, se reinicializa automáticamente
- La aplicación es completamente funcional sin conexión a internet
- Las respuestas del chat son simuladas aleatoriamente
- El código está listo para producción con build optimizado

## 📄 Licencia

Este proyecto fue creado como parte de una prueba técnica.

---

**Desarrollado con Next.js 14, TypeScript y Tailwind CSS**
