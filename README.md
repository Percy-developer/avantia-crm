# Avantia CRM

CRM de representación comercial B2B. Gestiona el pipeline completo desde que encuentras un lead en LinkedIn hasta convertirlo en cliente representado.

## Stack

- **Next.js 15** (App Router + Server Actions)
- **TypeScript** — completamente tipado
- **TailwindCSS + Shadcn/UI** — interfaz premium
- **Prisma ORM + PostgreSQL (Neon)**
- **NextAuth v5 (Auth.js)**
- **TanStack Query + TanStack Table**
- **Framer Motion** — animaciones
- **Recharts** — gráficos
- **Resend** — emails transaccionales
- **UploadThing** — subida de archivos

---

## Inicio rápido

### 1. Clonar e instalar

```bash
git clone https://github.com/tu-org/avantia-crm.git
cd avantia-crm
npm install
```

### 2. Variables de entorno

```bash
cp .env.example .env
```

Edita `.env` con tus credenciales:

| Variable | Descripción |
|----------|-------------|
| `DATABASE_URL` | Connection string de Neon PostgreSQL |
| `AUTH_SECRET` | Secret de NextAuth — genera con `openssl rand -base64 32` |
| `AUTH_URL` | URL de tu app (ej. `https://avantia.vercel.app`) |
| `RESEND_API_KEY` | API key de Resend para emails |
| `RESEND_FROM_EMAIL` | Email remitente |
| `UPLOADTHING_SECRET` | Secret de UploadThing |
| `UPLOADTHING_APP_ID` | App ID de UploadThing |
| `NEXT_PUBLIC_APP_URL` | URL pública de la app |

### 3. Base de datos

```bash
# Crear tablas
npm run db:push

# Poblar datos iniciales (industrias, etapas, usuarios de prueba)
npm run db:seed
```

### 4. Desarrollo local

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

**Credenciales de prueba:**
- Admin: `admin@avantiacrm.com` / `Admin123!`
- Comercial: `comercial@avantiacrm.com` / `Comercial123!`

---

## Deploy en Vercel

### 1. Crear proyecto

```bash
npm i -g vercel
vercel
```

### 2. Variables de entorno en Vercel

Ve a tu proyecto → Settings → Environment Variables y agrega todas las variables del `.env.example`.

Para `AUTH_SECRET` ejecuta localmente:
```bash
openssl rand -base64 32
```

### 3. Base de datos en producción

Crea una base de datos en [Neon](https://neon.tech) (free tier disponible), obtén el connection string y:

```bash
DATABASE_URL="postgresql://..." npm run db:push
DATABASE_URL="postgresql://..." npm run db:seed
```

### 4. Deploy

```bash
vercel --prod
```

---

## Estructura del proyecto

```
avantia-crm/
├── prisma/
│   ├── schema.prisma        # Schema completo del CRM
│   └── seed.ts              # Datos iniciales
├── src/
│   ├── app/
│   │   ├── (auth)/          # Login
│   │   ├── (dashboard)/     # App principal
│   │   │   ├── dashboard/
│   │   │   ├── companies/
│   │   │   ├── contacts/
│   │   │   ├── pipeline/
│   │   │   ├── activities/
│   │   │   ├── tasks/
│   │   │   ├── deals/
│   │   │   ├── reports/
│   │   │   ├── forms/
│   │   │   └── settings/
│   │   └── api/
│   │       ├── auth/        # NextAuth handlers
│   │       ├── search/      # Búsqueda global
│   │       ├── companies/   # REST endpoints
│   │       ├── form-webhook/ # Webhook formularios
│   │       └── uploadthing/ # File uploads
│   ├── components/
│   │   ├── ui/              # Shadcn/UI components
│   │   ├── layout/          # Sidebar, Header
│   │   ├── auth/            # Login form
│   │   ├── dashboard/       # Dashboard + charts
│   │   ├── companies/       # CRUD empresas
│   │   ├── contacts/        # CRUD contactos
│   │   ├── pipeline/        # Kanban board
│   │   ├── tasks/           # Gestión tareas
│   │   ├── deals/           # Gestión deals
│   │   ├── activities/      # Timeline actividades
│   │   ├── forms/           # Respuestas formularios
│   │   ├── reports/         # Gráficos y reportes
│   │   ├── search/          # Búsqueda global
│   │   └── settings/        # Configuración
│   ├── server/
│   │   └── actions/         # Server Actions
│   ├── hooks/               # Custom hooks
│   ├── lib/                 # Utils, auth, prisma, email
│   └── types/               # TypeScript types
└── vercel.json
```

---

## Módulos

### Pipeline Kanban
12 etapas desde "Lead Identificado" hasta "Cliente Representado". Drag & drop para mover empresas entre etapas.

### Empresas
Perfil completo con industria, contactos, notas tipo Notion, actividades, tareas y deals.

### Búsqueda global
`⌘K` para buscar instantáneamente empresas y contactos.

### Webhook de formularios
`POST /api/form-webhook` recibe respuestas del formulario de diagnóstico y las asocia automáticamente a empresas.

Payload esperado:
```json
{
  "name": "Carlos García",
  "email": "carlos@empresa.com",
  "companyName": "TechVentures MX",
  "avgContractValue": 50000,
  "diagnosisResult": "Alta probabilidad de representación"
}
```

### Importación / Exportación
- Importa desde Excel o CSV
- Exporta a Excel o CSV desde la vista de empresas

---

## Scripts

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build de producción
npm run db:push      # Sincronizar schema con la BD
npm run db:migrate   # Crear migración
npm run db:seed      # Poblar datos iniciales
npm run db:studio    # Abrir Prisma Studio
npm run lint         # Lint
```

---

## Roles

| Rol | Permisos |
|-----|----------|
| **Admin** | Acceso total: crear usuarios, ver todo |
| **Comercial** | Gestionar empresas, contactos, tareas propias |
