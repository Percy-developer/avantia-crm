# Guía de Instalación - Avantia CRM

Esta guía te llevará paso a paso desde cero hasta tener Avantia CRM funcionando localmente y en producción.

---

## Requisitos Previos

### Software necesario

- **Node.js** >= 18.17.0 (recomendado 20.x LTS)
- **npm** >= 9.x o **pnpm** >= 8.x
- **Git**
- **PostgreSQL** (o cuenta en Neon)

### Cuentas necesarias (para producción)

- [Neon](https://neon.tech) - Base de datos PostgreSQL serverless (free tier)
- [Vercel](https://vercel.com) - Hosting (free tier)
- [Resend](https://resend.com) - Emails transaccionales (free tier)
- [UploadThing](https://uploadthing.com) - Subida de archivos (free tier)
- [Google Cloud Console](https://console.cloud.google.com) - OAuth (opcional)

---

## Instalación Local

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-org/avantia-crm.git
cd avantia-crm
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar base de datos

#### Opción A: PostgreSQL local

Instala PostgreSQL localmente y crea una base de datos:

```bash
createdb avantia_crm
```

#### Opción B: Neon (recomendado)

1. Crea una cuenta en [Neon](https://neon.tech)
2. Crea un nuevo proyecto
3. Copia el connection string (Pooled connection)

### 4. Variables de entorno

Copia el archivo de ejemplo:

```bash
cp .env.example .env
```

Edita `.env` con tus valores:

```env
# Database (Neon PostgreSQL)
DATABASE_URL="postgresql://user:password@host/dbname?sslmode=require"

# NextAuth / Auth.js
# Genera con: openssl rand -base64 32
AUTH_SECRET="tu-secret-aleatorio-aqui"
AUTH_URL="http://localhost:3000"

# Google OAuth (opcional)
AUTH_GOOGLE_ID=""
AUTH_GOOGLE_SECRET=""

# Resend (emails) - opcional para desarrollo
RESEND_API_KEY="re_test_key"
RESEND_FROM_EMAIL="noreply@avantiacrm.com"

# UploadThing (archivos) - opcional para desarrollo
UPLOADTHING_SECRET=""
UPLOADTHING_APP_ID=""

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_APP_NAME="Avantia CRM"
```

#### Generar AUTH_SECRET

En macOS/Linux:
```bash
openssl rand -base64 32
```

En Windows (PowerShell):
```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Minimum 0 -Maximum 256 }))
```

### 5. Inicializar base de datos

```bash
# Sincronizar el schema con la base de datos
npm run db:push

# Poblar con datos iniciales (industrias, etapas, usuarios de prueba)
npm run db:seed
```

### 6. Iniciar servidor de desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### 7. Credenciales de prueba

Después del seed, puedes iniciar sesión con:

**Admin:**
- Email: `admin@avantiacrm.com`
- Password: `Admin123!`

**Comercial:**
- Email: `comercial@avantiacrm.com`
- Password: `Comercial123!`

---

## Configuración de Servicios

### Google OAuth (Opcional)

1. Ve a [Google Cloud Console](https://console.cloud.google.com)
2. Crea un nuevo proyecto
3. Habilita "Google+ API"
4. Ve a "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
5. Tipo: Web application
6. Authorized redirect URIs: 
   - `http://localhost:3000/api/auth/callback/google` (desarrollo)
   - `https://tu-dominio.com/api/auth/callback/google` (producción)
7. Copia Client ID y Client Secret a `.env`

### Resend (Emails)

1. Crea cuenta en [Resend](https://resend.com)
2. Ve a "API Keys" → "Create API Key"
3. Copia la key a `RESEND_API_KEY` en `.env`
4. Verifica tu dominio (o usa el dominio de testing)

### UploadThing (Archivos)

1. Crea cuenta en [UploadThing](https://uploadthing.com)
2. Crea una nueva app
3. Copia Secret y App ID a `.env`

---

## Deploy en Vercel

### 1. Preparar repositorio

Sube tu código a GitHub, GitLab o Bitbucket:

```bash
git remote add origin https://github.com/tu-usuario/avantia-crm.git
git push -u origin main
```

### 2. Importar en Vercel

1. Ve a [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New..." → "Project"
3. Importa tu repositorio
4. Framework Preset: **Next.js** (detectado automáticamente)
5. Root Directory: `.` (raíz del proyecto)

### 3. Configurar variables de entorno

En Vercel Dashboard → tu proyecto → Settings → Environment Variables:

| Variable | Valor | Environment |
|----------|-------|-------------|
| `DATABASE_URL` | Tu connection string de Neon | Production, Preview, Development |
| `AUTH_SECRET` | `openssl rand -base64 32` | Production, Preview, Development |
| `AUTH_URL` | `https://tu-dominio.vercel.app` | Production |
| `AUTH_URL` | `http://localhost:3000` | Development |
| `RESEND_API_KEY` | Tu API key de Resend | Production, Preview |
| `RESEND_FROM_EMAIL` | `noreply@tu-dominio.com` | Production, Preview |
| `UPLOADTHING_SECRET` | Tu secret de UploadThing | Production, Preview |
| `UPLOADTHING_APP_ID` | Tu app ID de UploadThing | Production, Preview |
| `NEXT_PUBLIC_APP_URL` | `https://tu-dominio.vercel.app` | Production |
| `AUTH_GOOGLE_ID` | Tu Google Client ID (opcional) | Production, Preview |
| `AUTH_GOOGLE_SECRET` | Tu Google Client Secret (opcional) | Production, Preview |

### 4. Deploy

Click "Deploy" y espera a que termine el build.

### 5. Inicializar base de datos de producción

En tu máquina local, con el `DATABASE_URL` de producción:

```bash
DATABASE_URL="postgresql://..." npm run db:push
DATABASE_URL="postgresql://..." npm run db:seed
```

O usa el terminal de Vercel:

```bash
vercel env pull .env.production.local
npm run db:push
npm run db:seed
```

### 6. Verificar deploy

Visita tu URL de Vercel y verifica que todo funcione correctamente.

---

## Deploy en otras plataformas

### Railway

1. Crea cuenta en [Railway](https://railway.app)
2. "New Project" → "Deploy from GitHub repo"
3. Selecciona tu repositorio
4. Railway detectará Next.js automáticamente
5. Agrega variables de entorno
6. Railway proveerá una base de datos PostgreSQL automáticamente

### Netlify

1. Instala Netlify CLI: `npm i -g netlify-cli`
2. `netlify init`
3. Sigue las instrucciones
4. Agrega variables de entorno en Netlify Dashboard
5. `netlify deploy --prod`

### Render

1. Crea cuenta en [Render](https://render.com)
2. "New" → "Web Service"
3. Conecta repositorio
4. Build Command: `npm install && npm run build`
5. Start Command: `npm start`
6. Agrega variables de entorno

---

## Solución de Problemas

### Error: Prisma Client no encontrado

```bash
npm run db:generate
```

### Error: Cannot connect to database

- Verifica que `DATABASE_URL` sea correcta
- Si usas Neon, asegúrate de usar la connection string de "Pooled connection"
- Verifica que tu IP esté en la whitelist de Neon

### Error: AUTH_SECRET not set

Genera un nuevo secret:
```bash
openssl rand -base64 32
```

### Build falla en Vercel

- Verifica que todas las variables de entorno estén configuradas
- Revisa los logs de build en Vercel Dashboard
- Asegúrate de que `prisma generate` se ejecute antes del build

### Emails no se envían

- Verifica `RESEND_API_KEY` en producción
- Confirma que el dominio remitente esté verificado en Resend
- En desarrollo, Resend tiene un dominio de testing disponible

---

## Mantenimiento

### Actualizar dependencias

```bash
# Ver actualizaciones disponibles
npm outdated

# Actualizar todas las dependencias menores
npm update

# Actualizar una dependencia específica
npm install package@latest

# Auditar vulnerabilidades
npm audit
npm audit fix
```

### Crear migración de Prisma

Cuando cambies el schema:

```bash
npm run db:migrate -- --name descripcion_del_cambio
```

### Backup de base de datos

#### Neon
Neon hace backups automáticos. Puedes restaurar desde el dashboard.

#### PostgreSQL local
```bash
pg_dump avantia_crm > backup.sql
```

Restaurar:
```bash
psql avantia_crm < backup.sql
```

---

## Scripts Disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build de producción
npm run start        # Iniciar servidor de producción
npm run lint         # Lint con ESLint
npm run db:push      # Sincronizar schema con BD (no crea migración)
npm run db:migrate   # Crear migración
npm run db:studio    # Abrir Prisma Studio (GUI)
npm run db:seed      # Poblar datos iniciales
npm run db:generate  # Regenerar Prisma Client
```

---

## Próximos Pasos

Una vez instalado:

1. **Personalizar branding**
   - Logo en `public/`
   - Colores en `tailwind.config.ts`
   - Nombre de la app en `src/app/layout.tsx`

2. **Configurar industrias**
   - Ve a `/settings`
   - Agrega industrias específicas de tu negocio

3. **Crear usuarios**
   - Administrador puede crear usuarios desde `/settings`

4. **Importar datos existentes**
   - Ve a `/companies`
   - Click "Importar" → sube Excel/CSV

5. **Configurar formulario externo**
   - Webhook endpoint: `https://tu-dominio.com/api/form-webhook`
   - Configura tu formulario (Typeform, Google Forms, etc.) para enviar datos

---

## Recursos

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [NextAuth.js Documentation](https://next-auth.js.org)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [Shadcn/UI Documentation](https://ui.shadcn.com)

---

## Soporte

Si encuentras problemas:

1. Revisa esta guía completa
2. Revisa los logs de error
3. Busca en GitHub Issues
4. Contacta soporte: dev@avantiacrm.com
