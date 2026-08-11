# 🚀 Configuración Local - Avantia CRM

Guía rápida para inicializar Avantia CRM en tu máquina local.

---

## ✅ Prerrequisitos

- ✅ Node.js >= 18.17.0 instalado
- ✅ npm instalado
- ✅ Git instalado
- ⚠️ **Base de datos PostgreSQL** (Neon recomendado - gratis)

---

## 📦 Paso 1: Clonar el Repositorio (si es necesario)

Si ya estás en el directorio del proyecto, salta este paso.

```bash
git clone https://github.com/Percy-developer/avantia-crm.git
cd avantia-crm
```

---

## 🗄️ Paso 2: Configurar Base de Datos

### Opción A: Neon (Recomendado - Gratis) ⭐

1. **Crear cuenta en Neon:**
   - Ve a https://neon.tech
   - Crea una cuenta gratuita
   - Click en "Create a project"

2. **Obtener connection string:**
   - En tu proyecto de Neon, ve a "Connection Details"
   - Copia el **"Pooled connection"** (importante: pooled, no direct)
   - Se verá algo así:
   ```
   postgresql://user:pass@ep-xxx-xxx.us-east-2.aws.neon.tech/dbname?sslmode=require
   ```

3. **Actualizar `.env`:**
   - Abre el archivo `.env` en la raíz del proyecto
   - Reemplaza la línea `DATABASE_URL` con tu connection string de Neon:
   ```env
   DATABASE_URL="postgresql://tu-usuario:tu-password@tu-host.neon.tech/tu-db?sslmode=require"
   ```

### Opción B: PostgreSQL Local

Si tienes PostgreSQL instalado localmente:

1. **Crear base de datos:**
   ```bash
   createdb avantia_crm
   ```

2. **Actualizar `.env`:**
   ```env
   DATABASE_URL="postgresql://postgres:tu-password@localhost:5432/avantia_crm"
   ```

---

## 🔐 Paso 3: Verificar Variables de Entorno

Abre el archivo `.env` y verifica que tenga:

```env
# Database
DATABASE_URL="postgresql://..." # ✅ Tu connection string

# Auth (ya configurado)
AUTH_SECRET="jExLVankMo4B90G/5HkU7naZl2NAzIw2/B3guaJxCB8=" # ✅
AUTH_URL="http://localhost:3000" # ✅

# Los siguientes son opcionales para desarrollo local:
# - AUTH_GOOGLE_ID (solo si quieres login con Google)
# - RESEND_API_KEY (solo si quieres enviar emails)
# - UPLOADTHING_SECRET (solo si quieres subir archivos)
```

---

## 📥 Paso 4: Instalar Dependencias

```bash
npm install
```

**Esto instalará:**
- Next.js 15
- React 19
- Prisma ORM
- TailwindCSS
- Shadcn/UI
- Y todas las demás dependencias (~50+ paquetes)

**Tiempo estimado:** 1-3 minutos

---

## 🗃️ Paso 5: Inicializar Base de Datos

### A. Generar Prisma Client

```bash
npm run db:generate
```

Esto genera el cliente de Prisma basado en el schema.

### B. Crear las tablas (Push schema)

```bash
npm run db:push
```

Esto creará todas las 18 tablas en tu base de datos:
- users
- accounts
- sessions
- companies
- contacts
- activities
- notes
- tasks
- meetings
- deals
- documents
- industries
- sub_industries
- pipeline_stages
- lead_scores
- form_responses
- verification_tokens

### C. Poblar datos iniciales (Seed)

```bash
npm run db:seed
```

Esto insertará:
- ✅ 2 usuarios de prueba (Admin y Comercial)
- ✅ 10+ industrias con sub-industrias
- ✅ 12 etapas del pipeline
- ✅ 5 empresas de ejemplo
- ✅ 8 contactos de ejemplo
- ✅ Datos relacionados (actividades, tareas, etc.)

---

## 🚀 Paso 6: Iniciar Servidor de Desarrollo

```bash
npm run dev
```

El servidor iniciará en: **http://localhost:3000**

**Verás algo como:**
```
▲ Next.js 15.0.4
- Local:        http://localhost:3000
- Environments: .env

✓ Ready in 2.5s
```

---

## 🔑 Paso 7: Iniciar Sesión

Abre tu navegador en **http://localhost:3000**

Serás redirigido a `/login`. Usa estas credenciales:

### Usuario Admin
```
Email:    admin@avantiacrm.com
Password: Admin123!
```

**Permisos:** Acceso total, puede crear usuarios, configurar el sistema.

### Usuario Comercial
```
Email:    comercial@avantiacrm.com
Password: Comercial123!
```

**Permisos:** Puede gestionar empresas, contactos, tareas propias.

---

## ✅ Verificación

Una vez dentro, verifica que:

1. **Dashboard carga correctamente**
   - Ve a `/dashboard`
   - Deberías ver 8 KPIs y gráficos

2. **Empresas se muestran**
   - Ve a `/companies`
   - Deberías ver 5 empresas de ejemplo

3. **Pipeline funciona**
   - Ve a `/pipeline`
   - Deberías ver el Kanban con 12 columnas
   - Intenta arrastrar una tarjeta

4. **Búsqueda global funciona**
   - Presiona `Ctrl + K` (Windows) o `⌘ + K` (Mac)
   - Busca una empresa

5. **Dark mode funciona**
   - Click en el icono de sol/luna en el header
   - Debe cambiar entre claro y oscuro

---

## 🎯 ¡Listo!

Tu instalación local de Avantia CRM está **100% funcional**.

---

## 🔧 Comandos Útiles

```bash
# Desarrollo
npm run dev              # Iniciar servidor
npm run build            # Build para producción
npm run start            # Servidor de producción

# Base de Datos
npm run db:studio        # Abrir Prisma Studio (GUI)
npm run db:push          # Sincronizar schema
npm run db:seed          # Re-poblar datos
npm run db:generate      # Regenerar Prisma Client

# Utilidades
npm run lint             # Lint con ESLint
```

---

## 📊 Datos de Prueba Incluidos

### Usuarios (2)
- Admin: `admin@avantiacrm.com` / `Admin123!`
- Comercial: `comercial@avantiacrm.com` / `Comercial123!`

### Industrias (10+)
- Tecnología → Software, Hardware, SaaS
- Manufactura → Automotriz, Electrónica
- Servicios → Consultoría, Marketing
- Retail → E-commerce, Tiendas físicas
- Salud → Farmacéutica, Equipos médicos
- Y más...

### Empresas (5)
- TechCorp Solutions
- Global Manufacturing Inc
- Digital Marketing Pro
- HealthTech Innovations
- E-commerce Masters

### Contactos (8)
Distribuidos entre las empresas de ejemplo

---

## 🐛 Troubleshooting

### Error: Cannot connect to database

**Solución:**
1. Verifica que `DATABASE_URL` en `.env` sea correcto
2. Si usas Neon, verifica que sea el "Pooled connection"
3. Prueba la conexión:
   ```bash
   npx prisma db execute --stdin <<< "SELECT 1"
   ```

### Error: Prisma Client not found

**Solución:**
```bash
npm run db:generate
```

### Error: Port 3000 already in use

**Solución:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9

# O usa otro puerto
PORT=3001 npm run dev
```

### Error al hacer login

**Solución:**
1. Verifica que `AUTH_SECRET` esté configurado en `.env`
2. Re-ejecuta el seed:
   ```bash
   npm run db:seed
   ```

### Páginas en blanco o errores

**Solución:**
```bash
# Limpiar y reinstalar
rm -rf .next node_modules
npm install
npm run dev
```

---

## 🎨 Personalización Inicial

### 1. Cambiar colores
Edita `tailwind.config.ts` y modifica la paleta `olive`.

### 2. Cambiar industrias
Edita `prisma/seed.ts` y modifica el array de industrias.

### 3. Cambiar etapas del pipeline
Edita `prisma/seed.ts` y modifica las etapas.

### 4. Crear nuevos usuarios
Ve a `/settings` (como Admin) y usa el formulario.

---

## 📚 Recursos

- **Documentación completa:** `README.md`
- **Arquitectura:** `ARCHITECTURE.md`
- **Comandos:** `COMMANDS.md`
- **Contribuir:** `CONTRIBUTING.md`

---

## 🆘 Soporte

Si tienes problemas:

1. Revisa `INSTALLATION.md` para instalación detallada
2. Revisa `COMMANDS.md` para comandos útiles
3. Abre un issue en GitHub: https://github.com/Percy-developer/avantia-crm/issues

---

**¡Disfruta desarrollando con Avantia CRM!** 🚀
