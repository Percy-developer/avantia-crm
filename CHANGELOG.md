# Changelog

Todos los cambios notables de Avantia CRM se documentarán en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/),
y este proyecto adhiere a [Versionamiento Semántico](https://semver.org/lang/es/).

---

## [1.0.0] - 2026-08-10

### 🎉 Lanzamiento Inicial

Primer release de Avantia CRM - Sistema completo de gestión comercial B2B.

### ✨ Features Principales

#### Autenticación y Usuarios
- **Login con credenciales** - Email/password con bcrypt
- **OAuth con Google** - Inicio de sesión con Google
- **Sistema de roles** - Admin y Comercial con permisos diferenciados
- **Middleware de protección** - Rutas protegidas automáticamente
- **Gestión de usuarios** - CRUD completo para administradores

#### Dashboard Ejecutivo
- **KPIs en tiempo real** - 8 métricas clave del negocio
- **Gráfico de pipeline** - Visualización del funnel de ventas
- **Actividad reciente** - Timeline de las últimas actividades
- **Tareas próximas** - Lista de tareas pendientes con prioridades
- **Distribución del pipeline** - Empresas por etapa
- **Animaciones** - Transiciones suaves con Framer Motion

#### Gestión de Empresas
- **CRUD completo** - Crear, leer, actualizar, eliminar empresas
- **Tabla avanzada** - Filtrado, ordenamiento, paginación con TanStack Table
- **Perfil detallado** - Vista completa de cada empresa con métricas
- **Campos personalizados**:
  - Información básica (nombre, website, LinkedIn)
  - Ubicación (país, ciudad)
  - Datos comerciales (empleados, facturación, ticket promedio)
  - Clasificación (industria, tipo de empresa, ICP)
  - Score estratégico
  - Contadores de interacciones
- **Importación masiva** - Desde Excel o CSV con preview
- **Exportación** - A Excel o CSV con filtros aplicados
- **Búsqueda y filtros** - Por nombre, industria, estado, ICP

#### Pipeline Kanban
- **12 etapas configurables** - Desde "Lead Identificado" hasta "Cliente Representado"
- **Drag & drop** - Arrastra empresas entre etapas
- **Actualización optimista** - UI instantánea con rollback en error
- **Métricas por columna** - Conteo de empresas y valor total
- **Responsive** - Scroll horizontal en móvil
- **Registro automático** - Cada movimiento crea una actividad

#### Detalle de Empresa
- **Tabs organizados** - Actividades, Notas, Contactos, Tareas, Deals
- **Header con métricas** - Info clave y enlaces rápidos
- **Quick actions** - Editar, cambiar etapa, log de actividad
- **Badge de ICP** - Destacado visual para ICPs

#### Notas (tipo Notion)
- **Markdown support** - Editor de texto enriquecido
- **Pin notes** - Destaca notas importantes
- **Edición inline** - Edita directamente sin modal
- **Historial** - Fecha de creación y última edición
- **Autoría** - Usuario que creó cada nota

#### Actividades
- **Timeline completo** - Historial de todas las interacciones
- **Tipos múltiples**:
  - Notas
  - Llamadas
  - Emails
  - Mensajes de LinkedIn
  - Reuniones
  - Documentos enviados
  - Cambios de estado
  - Tareas completadas
  - Formularios recibidos
- **Log rápido** - Registra actividad desde cualquier vista
- **Filtrado** - Por tipo, fecha, usuario
- **Metadata** - Información adicional en JSON

#### Tareas
- **CRUD completo** - Gestión de tareas
- **Prioridades** - Baja, Media, Alta, Urgente (con colores)
- **Estados** - Pendiente, En progreso, Completada, Cancelada
- **Fechas de vencimiento** - Con indicadores visuales
- **Recordatorios** - Programables
- **Asignación** - A usuarios específicos
- **Asociación** - A empresas y contactos
- **Vista de calendario** - Próximas tareas ordenadas

#### Contactos
- **CRUD completo** - Gestión de personas
- **Información completa**:
  - Nombre y apellido
  - Cargo
  - Email y teléfono
  - LinkedIn
  - Foto de perfil
- **Estados** - Activo, Inactivo, Bounced, No contactar
- **Asociación a empresas** - Múltiples contactos por empresa
- **Tabla filtrable** - Búsqueda y filtros avanzados

#### Deals (Oportunidades)
- **Pipeline de ventas** - Gestión de oportunidades
- **Valor estimado** - Proyección de ingresos
- **Comisión esperada** - Cálculo de comisiones
- **Probabilidad de cierre** - Porcentaje de éxito
- **Fecha esperada** - Proyección temporal
- **Estados** - Abierto, Ganado, Perdido, En espera
- **Asociación a empresas** - Múltiples deals por empresa

#### Reuniones
- **Programación** - Agendar reuniones con clientes
- **Invitados** - Múltiples contactos por reunión
- **Duración** - Tracking de tiempo
- **Estados** - Programada, Completada, Cancelada, No show
- **Resultado** - Notas post-reunión
- **Link de videollamada** - Integración con Zoom/Meet

#### Reportes
- **Gráficos ejecutivos** - Visualizaciones con Recharts:
  - Conversión por etapa
  - Empresas por industria
  - Timeline de creación
  - Pipeline value mensual
- **Métricas clave**:
  - Tasa de conversión
  - Tiempo promedio de cierre
  - Tasa de respuesta
  - Valor total del pipeline

#### Formularios (Webhook)
- **Endpoint público** - `/api/form-webhook`
- **Auto-asociación** - Match automático con empresas existentes
- **Creación automática** - Nueva empresa si no existe
- **Cambio de etapa** - A "Formulario Completado"
- **Registro de actividad** - Log automático
- **Campos capturados**:
  - Nombre y email
  - Empresa
  - Valor promedio de contrato
  - Resultado del diagnóstico

#### Búsqueda Global
- **Command palette** - `⌘K` o `Ctrl+K`
- **Búsqueda instantánea** - Empresas y contactos en tiempo real
- **Fuzzy search** - Tolerante a errores de tipeo
- **Navegación rápida** - Enter para ir al resultado
- **Keyboard shortcuts** - Totalmente navegable con teclado

#### Configuración
- **Gestión de usuarios** - CRUD de usuarios (solo Admin)
- **Pipeline stages** - Configurar etapas personalizadas
- **Industrias** - Gestión de taxonomía de industrias
- **Sub-industrias** - Categorización detallada
- **Tipos de empresa** - Personalización de tipos

#### Sistema
- **Dark mode** - Tema oscuro con Next Themes
- **Light mode** - Tema claro (default)
- **Responsive design** - Mobile, tablet, desktop
- **Animaciones** - Transiciones sutiles con Framer Motion
- **Loading states** - Skeletons y spinners
- **Error handling** - Mensajes de error informativos
- **Toast notifications** - Feedback instantáneo con Sonner
- **Optimistic updates** - UI actualizada antes de la respuesta del servidor

---

### 🎨 Diseño

#### UI/UX
- **Inspiración premium** - Linear, Notion, Vercel, Attio
- **Color principal** - Olive Green (#6b7a46) con paleta completa
- **Tipografía** - Geist Sans y Geist Mono
- **Iconografía** - Lucide Icons consistente
- **Espaciado** - Generoso uso de espacio en blanco
- **Cards** - Diseño limpio con hover effects
- **Badges** - Colores semánticos por estado
- **Buttons** - Variantes ghost, outline, default
- **Forms** - Validación inline con mensajes claros

#### Componentes Shadcn/UI
- Avatar
- Badge
- Button
- Card
- Checkbox
- Dialog
- Dropdown Menu
- Input
- Label
- Popover
- Progress
- Scroll Area
- Select
- Separator
- Skeleton
- Switch
- Tabs
- Textarea
- Toast (Sonner)
- Tooltip

---

### 🔧 Tecnología

#### Frontend
- **Next.js 15.0.4** - App Router, RSC, Server Actions
- **React 19.0.0** - Última versión estable
- **TypeScript 5** - Type safety completo
- **TailwindCSS 3.4** - Utility-first CSS
- **Framer Motion 11** - Animaciones fluidas
- **Lucide Icons** - 1000+ iconos consistentes

#### Backend
- **Next.js Server Actions** - API serverless type-safe
- **Prisma 5.22** - ORM moderno
- **PostgreSQL** - Base de datos relacional
- **NextAuth 5 (beta)** - Autenticación completa

#### Bibliotecas
- **TanStack Query 5** - Data fetching y cache
- **TanStack Table 8** - Tablas avanzadas
- **React Hook Form 7** - Gestión de formularios
- **Zod 3** - Validación de esquemas
- **Recharts 2** - Gráficos y visualizaciones
- **Resend 4** - Emails transaccionales
- **UploadThing 7** - Subida de archivos
- **xlsx** - Importación/exportación Excel
- **cmdk** - Command palette
- **date-fns 4** - Manipulación de fechas
- **Sonner** - Toast notifications

---

### 📊 Base de Datos

#### Modelos Implementados (18)
1. **User** - Usuarios del sistema
2. **Account** - OAuth accounts
3. **Session** - Sesiones de NextAuth
4. **VerificationToken** - Tokens de verificación
5. **Company** - Empresas en el pipeline
6. **Contact** - Contactos de las empresas
7. **Activity** - Historial de interacciones
8. **Note** - Notas tipo Notion
9. **Task** - Tareas y seguimientos
10. **Meeting** - Reuniones programadas
11. **Deal** - Oportunidades de negocio
12. **Document** - Archivos adjuntos
13. **Industry** - Industrias
14. **SubIndustry** - Sub-industrias
15. **PipelineStage** - Etapas del pipeline
16. **LeadScore** - Scoring de leads
17. **FormResponse** - Respuestas de formularios
18. **VerificationToken** - Tokens de verificación

#### Enums
- **Role** - ADMIN, COMMERCIAL
- **CompanyStatus** - 12 estados del pipeline
- **CompanyType** - 8 tipos de empresa
- **IcpStatus** - YES, NO, POTENTIAL
- **ContactStatus** - ACTIVE, INACTIVE, BOUNCED, DO_NOT_CONTACT
- **ActivityType** - 9 tipos de actividad
- **TaskPriority** - LOW, MEDIUM, HIGH, URGENT
- **TaskStatus** - PENDING, IN_PROGRESS, COMPLETED, CANCELLED
- **DealStatus** - OPEN, WON, LOST, ON_HOLD
- **MeetingStatus** - SCHEDULED, COMPLETED, CANCELLED, NO_SHOW

---

### 🚀 Performance

- **React Server Components** - Rendering del lado del servidor
- **Lazy loading** - Carga diferida de componentes pesados
- **Image optimization** - next/image para imágenes optimizadas
- **Route prefetching** - Precarga automática de rutas
- **TanStack Query cache** - Cache inteligente de datos
- **Debounced search** - Búsquedas optimizadas
- **Optimistic updates** - UI instantánea
- **Prisma connection pooling** - Pool de conexiones eficiente

---

### 🔒 Seguridad

- **bcrypt** - Passwords hasheados
- **CSRF protection** - Protección nativa de NextAuth
- **HTTPOnly cookies** - Sesiones seguras
- **Zod validation** - Validación en todas las entradas
- **Prisma ORM** - Prevención de SQL injection
- **Middleware auth** - Protección de rutas
- **Role-based access** - Permisos granulares
- **OAuth seguro** - Google OAuth con PKCE

---

### 📦 Deploy

#### Vercel Ready
- **vercel.json** - Configuración optimizada
- **Build command** - `prisma generate && next build`
- **Environment variables** - Template completo
- **Edge Functions** - Soporte para edge runtime
- **Automatic HTTPS** - SSL incluido
- **CDN global** - Distribución mundial

#### Compatible con
- Railway
- Netlify
- Render
- AWS Amplify
- Cualquier plataforma con Node.js

---

### 📝 Documentación

- **README.md** - Guía rápida completa
- **ARCHITECTURE.md** - Arquitectura detallada del sistema
- **INSTALLATION.md** - Instalación paso a paso
- **CHANGELOG.md** - Este archivo
- **.env.example** - Template de variables
- **Comentarios en código** - JSDoc y comentarios inline
- **Type definitions** - TypeScript types completos

---

### 🧪 Calidad

- **TypeScript strict mode** - Sin errores de tipo
- **ESLint** - Linting configurado
- **0 build errors** - Build limpio
- **0 TypeScript errors** - Type safety completo
- **Semantic HTML** - Accesibilidad mejorada
- **Responsive testing** - Mobile, tablet, desktop

---

### 📋 Scripts

```json
{
  "dev": "Servidor de desarrollo",
  "build": "Build de producción",
  "start": "Servidor de producción",
  "lint": "ESLint",
  "db:push": "Sincronizar schema",
  "db:migrate": "Crear migración",
  "db:studio": "Prisma Studio",
  "db:seed": "Poblar datos",
  "db:generate": "Generar Prisma Client",
  "postinstall": "Auto-generate Prisma Client"
}
```

---

### 🎯 Características Destacadas

1. **Pipeline Kanban completo** - 12 etapas con drag & drop
2. **Búsqueda global instantánea** - ⌘K command palette
3. **Dashboard con KPIs en tiempo real**
4. **Importación masiva** - Excel/CSV con preview
5. **Webhook de formularios** - Automatización de leads
6. **Notas tipo Notion** - Editor Markdown con pin
7. **Gestión completa de tareas** - Prioridades y recordatorios
8. **Sistema de roles** - Admin y Comercial
9. **Dark mode nativo** - Switch automático
10. **Animaciones premium** - Framer Motion

---

### 🐛 Known Issues

Ninguno conocido en esta versión.

---

### 🔮 Roadmap

#### v1.1.0 (Q4 2026)
- [ ] Notificaciones push en tiempo real
- [ ] Calendario integrado con Google Calendar
- [ ] Filtros guardados (saved views)
- [ ] Exportación a PDF
- [ ] Templates de email
- [ ] Firma de documentos

#### v1.2.0 (Q1 2027)
- [ ] API pública con autenticación por tokens
- [ ] Webhooks salientes configurables
- [ ] Integraciones: HubSpot, Salesforce, Pipedrive
- [ ] Automatizaciones con reglas personalizadas
- [ ] AI para scoring de leads
- [ ] Recomendaciones inteligentes

#### v2.0.0 (Q2 2027)
- [ ] Mobile app (React Native)
- [ ] Multi-tenancy para agencias
- [ ] Marketplace de integraciones
- [ ] Reportes personalizables con drag & drop
- [ ] Workflows visuales (no-code)
- [ ] WhatsApp integration

---

### 🙏 Créditos

**Desarrollado con:**
- Next.js team por el increíble framework
- Vercel por el hosting y las herramientas
- Shadcn por los componentes UI
- Prisma team por el ORM
- Comunidad open source

**Inspirado por:**
- Linear - Pipeline management
- Notion - Editor de notas
- Vercel - Diseño minimalista
- Attio - CRM moderno
- HubSpot - Funcionalidades CRM

---

### 📄 Licencia

Proyecto propietario - Avantia CRM © 2026

---

### 📧 Contacto

- **Website**: https://avantiacrm.com
- **Email**: dev@avantiacrm.com
- **Soporte**: support@avantiacrm.com
- **Documentación**: docs.avantiacrm.com

---

**¡Gracias por usar Avantia CRM!** 🚀
