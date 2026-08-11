# Arquitectura de Avantia CRM

## Stack Tecnológico

### Frontend
- **Next.js 15** - Framework React con App Router
- **TypeScript** - Tipado estático
- **TailwindCSS** - Estilos utility-first
- **Shadcn/UI** - Componentes UI premium
- **Framer Motion** - Animaciones fluidas
- **Lucide Icons** - Iconografía consistente

### Backend
- **Next.js Server Actions** - API serverless
- **Prisma ORM** - Database ORM type-safe
- **PostgreSQL (Neon)** - Base de datos relacional

### Autenticación
- **NextAuth v5 (Auth.js)** - Autenticación completa
- Credenciales + Google OAuth
- Roles: Admin y Comercial

### Bibliotecas Auxiliares
- **TanStack Query** - State management y cache
- **TanStack Table** - Tablas avanzadas
- **React Hook Form** - Gestión de formularios
- **Zod** - Validación de esquemas
- **Recharts** - Gráficos y visualizaciones
- **Resend** - Emails transaccionales
- **UploadThing** - Subida de archivos

---

## Arquitectura del Proyecto

```
avantia-crm/
├── prisma/                      # Database schema y seeds
│   ├── schema.prisma           # Modelos de datos
│   └── seed.ts                 # Datos iniciales
│
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/             # Grupo de rutas de autenticación
│   │   │   └── login/          # Página de login
│   │   │
│   │   ├── (dashboard)/        # Grupo de rutas protegidas
│   │   │   ├── layout.tsx      # Layout con sidebar y header
│   │   │   ├── dashboard/      # Dashboard ejecutivo
│   │   │   ├── companies/      # CRUD empresas
│   │   │   │   └── [id]/       # Detalle de empresa
│   │   │   ├── contacts/       # CRUD contactos
│   │   │   ├── pipeline/       # Kanban board
│   │   │   ├── activities/     # Timeline de actividades
│   │   │   ├── tasks/          # Gestión de tareas
│   │   │   ├── deals/          # Gestión de deals
│   │   │   ├── reports/        # Reportes y analytics
│   │   │   ├── forms/          # Respuestas de formularios
│   │   │   └── settings/       # Configuración del sistema
│   │   │
│   │   ├── api/                # API Routes
│   │   │   ├── auth/           # NextAuth handlers
│   │   │   ├── search/         # Búsqueda global
│   │   │   ├── companies/      # REST endpoints
│   │   │   ├── form-webhook/   # Webhook formularios externos
│   │   │   └── uploadthing/    # File uploads handler
│   │   │
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Landing page (redirect)
│   │   └── not-found.tsx       # 404 personalizado
│   │
│   ├── components/             # Componentes React
│   │   ├── ui/                 # Shadcn/UI base components
│   │   ├── layout/             # Sidebar, Header
│   │   ├── auth/               # Login form
│   │   ├── dashboard/          # Dashboard + charts
│   │   ├── companies/          # Componentes de empresas
│   │   ├── contacts/           # Componentes de contactos
│   │   ├── pipeline/           # Kanban board
│   │   ├── tasks/              # Gestión de tareas
│   │   ├── deals/              # Gestión de deals
│   │   ├── activities/         # Timeline de actividades
│   │   ├── forms/              # Respuestas de formularios
│   │   ├── reports/            # Gráficos y reportes
│   │   ├── search/             # Búsqueda global (⌘K)
│   │   ├── settings/           # Configuración
│   │   └── providers/          # Context providers
│   │
│   ├── server/                 # Server-side logic
│   │   └── actions/            # Next.js Server Actions
│   │       ├── activities.ts   # CRUD actividades
│   │       ├── companies.ts    # CRUD empresas
│   │       ├── contacts.ts     # CRUD contactos
│   │       ├── dashboard.ts    # Estadísticas dashboard
│   │       ├── deals.ts        # CRUD deals
│   │       ├── import.ts       # Importación Excel/CSV
│   │       ├── meetings.ts     # CRUD reuniones
│   │       ├── notes.ts        # CRUD notas
│   │       ├── tasks.ts        # CRUD tareas
│   │       └── users.ts        # Gestión de usuarios
│   │
│   ├── lib/                    # Utilidades y configuración
│   │   ├── auth.ts             # NextAuth config
│   │   ├── prisma.ts           # Prisma client singleton
│   │   ├── email.ts            # Resend email helper
│   │   ├── import.ts           # Parsers Excel/CSV
│   │   ├── export.ts           # Exportación de datos
│   │   └── utils.ts            # Helpers generales
│   │
│   ├── hooks/                  # Custom React hooks
│   │   └── use-debounce.ts     # Debounce helper
│   │
│   └── types/                  # TypeScript types compartidos
│
├── .env                        # Variables de entorno (local)
├── .env.example                # Template de variables
├── next.config.ts              # Configuración Next.js
├── tsconfig.json               # Configuración TypeScript
├── tailwind.config.ts          # Configuración TailwindCSS
├── vercel.json                 # Configuración Vercel
└── package.json                # Dependencias
```

---

## Modelos de Datos

### Entidades Core

#### User
Usuario del sistema con roles (Admin/Comercial)
- Autenticación con credenciales o OAuth
- Relaciones: empresas, contactos, tareas, actividades

#### Company
Empresa en el pipeline de representación
- Información comercial (facturación, empleados, ticket promedio)
- Estado en el pipeline (12 etapas)
- Industria y sub-industria
- Score estratégico e ICP
- Contadores de interacciones (mensajes, llamadas, reuniones)

#### Contact
Persona de contacto dentro de una empresa
- Información de contacto (email, teléfono, LinkedIn)
- Asociación a empresa
- Estado (activo, inactivo, bounced, no contactar)

#### Activity
Registro de todas las interacciones
- Tipos: nota, llamada, email, mensaje LinkedIn, reunión, documento, cambio de estado
- Asociación a empresa y/o contacto
- Metadata JSON para datos adicionales

#### Note
Notas tipo Notion en formato Markdown
- Pin para destacar
- Asociación a empresa
- Historial de edición

#### Task
Tareas con seguimiento
- Prioridad (baja, media, alta, urgente)
- Estado (pendiente, en progreso, completada, cancelada)
- Fecha de vencimiento
- Recordatorios

#### Deal
Oportunidades de negocio
- Valor estimado y comisión esperada
- Probabilidad de cierre
- Fecha esperada de cierre
- Estado (abierto, ganado, perdido, en espera)

#### Meeting
Reuniones programadas
- Fecha y duración
- Estado (programada, completada, cancelada, no show)
- Resultado de la reunión
- Participantes (contactos)

#### PipelineStage
Etapas configurables del pipeline
- 12 etapas por defecto
- Color y orden personalizables

#### Industry / SubIndustry
Taxonomía de industrias
- Categorización de empresas

#### FormResponse
Respuestas del formulario de diagnóstico
- Auto-asociación a empresas existentes
- Integración vía webhook

#### LeadScore
Score automático de calidad del lead
- Score de ICP
- Score de engagement
- Score de revenue
- Score de actividad

#### Document
Archivos adjuntos a empresas
- Almacenamiento en UploadThing
- Metadata (nombre, tamaño, tipo)

---

## Flujo de Autenticación

1. Usuario accede a `/login`
2. NextAuth procesa credenciales o OAuth
3. Middleware valida sesión en todas las rutas protegidas
4. Rutas bajo `(dashboard)` requieren autenticación
5. Roles determinan permisos de acceso

**Roles:**
- **Admin**: acceso total, puede crear usuarios y modificar configuración
- **Comercial**: puede gestionar empresas, contactos y tareas propias

---

## Flujo del Pipeline

### Estados del Pipeline (12 etapas)

1. **Lead Identificado** - Lead encontrado en LinkedIn u otra fuente
2. **Investigado** - Se recopiló información de la empresa
3. **Invitación Enviada** - Solicitud de conexión en LinkedIn
4. **Conectado** - Aceptó la conexión
5. **Primer Mensaje** - Mensaje inicial enviado
6. **Respondió** - El lead respondió
7. **Formulario Enviado** - Se envió formulario de diagnóstico
8. **Formulario Completado** - Respondió el formulario
9. **Diagnóstico Realizado** - Se analizó el diagnóstico
10. **Reunión Agendada** - Se programó reunión comercial
11. **Negociación** - En proceso de cierre
12. **Cliente Representado** - ¡Éxito! Cliente firmado

### Drag & Drop
- Las empresas se mueven entre etapas arrastrando tarjetas en el Kanban
- Cada movimiento registra una actividad de "cambio de estado"
- Se actualiza `stageEnteredAt` para métricas de tiempo en etapa

---

## Server Actions

Todas las mutaciones de datos usan **Next.js Server Actions**:

- ✅ Type-safe
- ✅ Automáticamente serializadas
- ✅ Progresive enhancement
- ✅ Revalidación automática con `revalidatePath()`

### Patrón de implementación

```typescript
"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const schema = z.object({ /* ... */ });

export async function myAction(data: unknown) {
  // 1. Autenticación
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  // 2. Validación
  const parsed = schema.safeParse(data);
  if (!parsed.success) throw new Error(parsed.error.message);

  // 3. Autorización (si aplica)
  if (session.user.role !== "ADMIN") {
    throw new Error("Sin permisos");
  }

  // 4. Mutación
  const result = await prisma.model.create({ data: parsed.data });

  // 5. Revalidación
  revalidatePath("/route");

  return result;
}
```

---

## Búsqueda Global

**Comando de paleta (⌘K)**

- Búsqueda instantánea de empresas y contactos
- Implementada con `cmdk` (Command Menu)
- API endpoint: `/api/search`
- Busca por: nombre, email, industria, ciudad, país

---

## Importación y Exportación

### Importación
- Formatos: Excel (.xlsx) y CSV
- Preview de datos antes de importar
- Mapeo de columnas automático
- Validación con Zod

### Exportación
- Exporta a Excel o CSV
- Incluye filtros aplicados
- Usa biblioteca `xlsx`

---

## Webhook de Formularios

**Endpoint:** `POST /api/form-webhook`

Payload esperado:
```json
{
  "name": "Carlos García",
  "email": "carlos@empresa.com",
  "companyName": "TechVentures MX",
  "avgContractValue": 50000,
  "diagnosisResult": "Alta probabilidad"
}
```

**Flujo:**
1. Webhook recibe respuesta
2. Busca empresa por nombre (fuzzy match)
3. Si existe, asocia la respuesta
4. Si no existe, crea nueva empresa
5. Mueve empresa a etapa "Formulario Completado"
6. Registra actividad de "formulario recibido"

---

## Emails Transaccionales

**Resend** para envío de emails:
- Notificaciones de tareas
- Recordatorios de reuniones
- Alertas de seguimiento
- Emails de bienvenida

---

## Diseño y UX

### Color Principal
**Olive Green** (`#6b7a46`) - Color sofisticado y profesional

### Tipografía
- **Geist Sans** - Sans-serif principal
- **Geist Mono** - Monoespaciada para código

### Componentes
- Diseño minimalista inspirado en Linear, Notion y Vercel
- Animaciones sutiles con Framer Motion
- Transiciones suaves entre estados
- Feedback visual inmediato

### Responsive
- Mobile-first approach
- Breakpoints de TailwindCSS
- Sidebar colapsable en móvil
- Tablas con scroll horizontal

### Dark Mode
- Switch nativo de Next Themes
- CSS variables para colores
- Persistencia en localStorage

---

## Performance

### Optimizaciones
- ✅ React Server Components por defecto
- ✅ Carga lazy de componentes pesados
- ✅ Debounce en búsquedas
- ✅ TanStack Query para cache inteligente
- ✅ Imágenes optimizadas con next/image
- ✅ Prefetch automático de rutas

### Métricas objetivo
- First Contentful Paint < 1.5s
- Time to Interactive < 3s
- Lighthouse Score > 90

---

## Seguridad

### Autenticación
- ✅ Passwords hasheados con bcrypt
- ✅ CSRF protection nativo de NextAuth
- ✅ HTTPOnly cookies para sesiones
- ✅ OAuth seguro con Google

### Autorización
- ✅ Middleware valida sesión en todas las rutas
- ✅ Server Actions verifican permisos
- ✅ Roles y permisos granulares

### Data
- ✅ Validación con Zod en todas las entradas
- ✅ Prisma ORM previene SQL injection
- ✅ Rate limiting en APIs públicas (webhook)

---

## Deploy

### Vercel (Recomendado)

1. **Conectar repo**
   ```bash
   vercel
   ```

2. **Variables de entorno**
   - `DATABASE_URL` - PostgreSQL connection string (Neon)
   - `AUTH_SECRET` - Secret para NextAuth
   - `AUTH_URL` - URL de producción
   - `RESEND_API_KEY` - API key de Resend
   - `RESEND_FROM_EMAIL` - Email remitente
   - `UPLOADTHING_SECRET` - Secret de UploadThing
   - `UPLOADTHING_APP_ID` - App ID de UploadThing
   - `NEXT_PUBLIC_APP_URL` - URL pública

3. **Base de datos**
   ```bash
   DATABASE_URL="prod-url" npm run db:push
   DATABASE_URL="prod-url" npm run db:seed
   ```

4. **Deploy**
   ```bash
   vercel --prod
   ```

### Otras plataformas
El proyecto es compatible con cualquier plataforma que soporte Next.js:
- Netlify
- Railway
- Render
- AWS Amplify

---

## Mantenimiento

### Actualizar dependencias
```bash
npm update
npm audit fix
```

### Prisma migrations
```bash
npm run db:migrate -- --name migration_name
```

### Ver base de datos
```bash
npm run db:studio
```

### Logs en producción
Vercel provee logs en tiempo real y analytics

---

## Testing (Futuro)

Recomendaciones para testing:
- **Unit tests**: Vitest + React Testing Library
- **E2E tests**: Playwright
- **API tests**: Jest + Supertest
- **Load tests**: k6

---

## Roadmap

### Features planeados
- [ ] Notificaciones en tiempo real (WebSockets)
- [ ] Integraciones con CRM externos (HubSpot, Salesforce)
- [ ] API pública con autenticación por tokens
- [ ] Mobile app (React Native)
- [ ] AI para scoring automático de leads
- [ ] Automatizaciones con Zapier
- [ ] Reportes personalizables
- [ ] Exportación a PDF
- [ ] Multi-tenancy para agencias

---

## Contribuciones

Para contribuir al proyecto:
1. Fork el repositorio
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

---

## Licencia

Proyecto propietario - Avantia CRM © 2026

---

## Soporte

Para soporte técnico:
- Email: dev@avantiacrm.com
- Documentación: docs.avantiacrm.com
