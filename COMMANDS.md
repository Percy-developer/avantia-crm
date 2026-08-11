# Comandos Útiles - Avantia CRM

Guía rápida de comandos para desarrollo, testing y deploy.

---

## 📦 Instalación

```bash
# Clonar repositorio
git clone https://github.com/tu-org/avantia-crm.git
cd avantia-crm

# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.example .env

# Editar .env con tus valores
nano .env  # o usa tu editor favorito
```

---

## 🗄️ Base de Datos

### Prisma Commands

```bash
# Generar Prisma Client
npm run db:generate

# Sincronizar schema con BD (desarrollo)
npm run db:push

# Crear migración (producción)
npm run db:migrate -- --name nombre_descriptivo

# Listar migraciones
npx prisma migrate status

# Rollback última migración
npx prisma migrate resolve --rolled-back nombre_migracion

# Aplicar todas las migraciones
npx prisma migrate deploy

# Poblar datos iniciales
npm run db:seed

# Abrir Prisma Studio (GUI)
npm run db:studio

# Reset completo de BD (¡cuidado!)
npx prisma migrate reset

# Validar schema
npx prisma validate

# Formatear schema
npx prisma format
```

### PostgreSQL Commands

```bash
# Conectar a PostgreSQL local
psql -U postgres

# Crear base de datos
createdb avantia_crm

# Backup de base de datos
pg_dump avantia_crm > backup_$(date +%Y%m%d).sql

# Restaurar backup
psql avantia_crm < backup_20260810.sql

# Ver todas las bases de datos
psql -l

# Eliminar base de datos
dropdb avantia_crm
```

---

## 🚀 Desarrollo

### Next.js Commands

```bash
# Servidor de desarrollo (http://localhost:3000)
npm run dev

# Build de producción
npm run build

# Iniciar servidor de producción
npm run start

# Lint con ESLint
npm run lint

# Lint y fix automático
npm run lint -- --fix
```

### Desarrollo Avanzado

```bash
# Desarrollo con logs verbose
npm run dev -- --turbo

# Build con análisis de bundle
ANALYZE=true npm run build

# Iniciar en puerto específico
PORT=3001 npm run dev

# Limpiar cache de Next.js
rm -rf .next

# Limpiar node_modules y reinstalar
rm -rf node_modules package-lock.json
npm install

# Ver información del sistema
npx next info
```

---

## 🧪 Testing (Futuro)

### Unit Tests

```bash
# Ejecutar todos los tests
npm test

# Tests en watch mode
npm test -- --watch

# Tests con coverage
npm test -- --coverage

# Test específico
npm test -- user-form.test.tsx

# Tests en modo UI
npm test -- --ui
```

### E2E Tests

```bash
# Ejecutar tests E2E
npm run test:e2e

# E2E en modo headed (visible)
npm run test:e2e -- --headed

# E2E en navegador específico
npm run test:e2e -- --project=chromium

# E2E con debug
npm run test:e2e -- --debug

# Generar reporte de tests
npm run test:e2e -- --reporter=html
```

---

## 📦 Dependencias

### npm Commands

```bash
# Ver dependencias outdated
npm outdated

# Actualizar todas las dependencias menores
npm update

# Actualizar una dependencia específica
npm install package@latest

# Instalar nueva dependencia
npm install package-name

# Instalar dev dependency
npm install -D package-name

# Desinstalar dependencia
npm uninstall package-name

# Limpiar cache de npm
npm cache clean --force

# Auditar vulnerabilidades
npm audit

# Fix automático de vulnerabilidades
npm audit fix

# Fix con breaking changes
npm audit fix --force

# Ver árbol de dependencias
npm list

# Ver dependencias de un paquete
npm list package-name

# Ver versión instalada
npm list package-name --depth=0
```

---

## 🔧 Utilidades

### Git Commands

```bash
# Crear nueva branch
git checkout -b feature/nueva-funcionalidad

# Ver estado
git status

# Ver cambios
git diff

# Agregar archivos
git add .

# Commit
git commit -m "feat: agregar nueva funcionalidad"

# Push
git push origin feature/nueva-funcionalidad

# Pull últimos cambios
git pull origin main

# Ver historial
git log --oneline

# Ver branches
git branch -a

# Eliminar branch local
git branch -d nombre-branch

# Eliminar branch remota
git push origin --delete nombre-branch

# Stash cambios
git stash

# Aplicar stash
git stash pop

# Ver stashes
git stash list

# Revertir último commit (mantener cambios)
git reset --soft HEAD~1

# Revertir último commit (descartar cambios)
git reset --hard HEAD~1
```

### Environment Variables

```bash
# Generar AUTH_SECRET
openssl rand -base64 32

# Windows PowerShell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Minimum 0 -Maximum 256 }))

# Ver variables de entorno
printenv | grep NEXT_

# Cargar .env en bash
export $(cat .env | xargs)

# Verificar variable específica
echo $DATABASE_URL
```

---

## 🚢 Deploy

### Vercel Commands

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy preview
vercel

# Deploy a producción
vercel --prod

# Ver logs en tiempo real
vercel logs --follow

# Ver deployments
vercel ls

# Eliminar deployment
vercel rm deployment-url

# Ver variables de entorno
vercel env ls

# Agregar variable de entorno
vercel env add VARIABLE_NAME

# Pull variables a local
vercel env pull .env.local

# Link proyecto local con Vercel
vercel link

# Ver información del proyecto
vercel inspect deployment-url
```

### Deploy Manual

```bash
# Build local
npm run build

# Test build localmente
npm run start

# Deploy con SSH a servidor
rsync -avz --delete .next/ user@server:/path/to/app/.next/

# Reiniciar PM2 (si se usa)
pm2 restart avantia-crm
pm2 logs avantia-crm
```

---

## 🐳 Docker (Opcional)

```bash
# Build imagen
docker build -t avantia-crm .

# Ejecutar contenedor
docker run -p 3000:3000 avantia-crm

# Ejecutar con .env
docker run --env-file .env -p 3000:3000 avantia-crm

# Ver contenedores corriendo
docker ps

# Ver logs
docker logs container-id

# Detener contenedor
docker stop container-id

# Eliminar contenedor
docker rm container-id

# Eliminar imagen
docker rmi avantia-crm
```

---

## 🔍 Debugging

### Next.js Debug

```bash
# Debug con Node Inspector
NODE_OPTIONS='--inspect' npm run dev

# Debug con VS Code (agregar a .vscode/launch.json)
{
  "type": "node",
  "request": "launch",
  "name": "Next.js: debug server-side",
  "runtimeExecutable": "npm",
  "runtimeArgs": ["run", "dev"],
  "console": "integratedTerminal"
}
```

### Prisma Debug

```bash
# Ver queries ejecutadas
DEBUG=prisma:query npm run dev

# Ver queries con parámetros
DEBUG=prisma:* npm run dev

# Verificar conexión
npx prisma db execute --stdin <<< "SELECT 1"
```

---

## 📊 Monitoring

### Performance

```bash
# Analizar bundle size
npx @next/bundle-analyzer

# Lighthouse audit
npx lighthouse http://localhost:3000 --view

# Verificar build
npm run build 2>&1 | tee build.log
```

### Logs

```bash
# Ver logs de Vercel (últimas 100 líneas)
vercel logs --limit 100

# Logs con filtro
vercel logs --grep ERROR

# Logs de deployment específico
vercel logs deployment-url
```

---

## 🧹 Mantenimiento

### Limpieza

```bash
# Limpiar archivos temporales
rm -rf .next
rm -rf node_modules
rm -rf .turbo

# Reinstalar todo
npm ci

# Limpiar cache de Next.js
rm -rf .next/cache

# Verificar espacio en disco
du -sh node_modules .next
```

### Seguridad

```bash
# Auditar vulnerabilidades
npm audit

# Ver detalles de vulnerabilidad
npm audit --json

# Ignorar advertencia específica
npm audit --audit-level=moderate

# Actualizar Prisma
npm install @prisma/client@latest prisma@latest

# Verificar licencias
npx license-checker
```

---

## 📝 Scripts Personalizados

Agrega estos scripts a `package.json`:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "prisma generate && next build",
    "start": "next start",
    "lint": "next lint",
    "db:push": "prisma db push",
    "db:migrate": "prisma migrate dev",
    "db:studio": "prisma studio",
    "db:seed": "tsx prisma/seed.ts",
    "db:generate": "prisma generate",
    "db:reset": "prisma migrate reset",
    "postinstall": "prisma generate",
    
    // Adicionales útiles
    "type-check": "tsc --noEmit",
    "format": "prettier --write \"**/*.{ts,tsx,md}\"",
    "clean": "rm -rf .next node_modules",
    "setup": "npm install && npm run db:push && npm run db:seed",
    "analyze": "ANALYZE=true npm run build"
  }
}
```

---

## 🔗 URLs Útiles

### Desarrollo Local
- **App:** http://localhost:3000
- **Prisma Studio:** http://localhost:5555 (después de `npm run db:studio`)

### Servicios Externos
- **Neon Console:** https://console.neon.tech
- **Vercel Dashboard:** https://vercel.com/dashboard
- **Resend Dashboard:** https://resend.com/dashboard
- **UploadThing Dashboard:** https://uploadthing.com/dashboard

---

## 💡 Tips y Trucos

### Productividad

```bash
# Alias útiles (agregar a .bashrc o .zshrc)
alias ndev="npm run dev"
alias nbuild="npm run build"
alias nstart="npm run start"
alias dstudio="npm run db:studio"
alias dseed="npm run db:seed"

# Abrir proyecto en VS Code
code .

# Abrir en navegador
open http://localhost:3000  # macOS
start http://localhost:3000  # Windows

# Encontrar proceso en puerto
lsof -i :3000          # macOS/Linux
netstat -ano | findstr :3000  # Windows

# Matar proceso en puerto
kill -9 $(lsof -ti:3000)      # macOS/Linux
taskkill /PID <PID> /F        # Windows
```

### Desarrollo Rápido

```bash
# Hot reload completo (reinicia servidor)
rs + Enter  # en terminal de npm run dev

# Limpiar y reiniciar todo
npm run clean && npm install && npm run setup && npm run dev

# Ver qué archivos cambiaron
git status --short

# Commit rápido
git add . && git commit -m "fix: quick fix" && git push
```

---

## 🆘 Troubleshooting

### Problemas Comunes

```bash
# Error: Prisma Client not found
npm run db:generate

# Error: Cannot connect to database
# Verificar DATABASE_URL en .env
echo $DATABASE_URL

# Error: Port 3000 already in use
# Encontrar y matar proceso
lsof -ti:3000 | xargs kill -9

# Error: Module not found
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install

# Error: Build failed
# Verificar tipos de TypeScript
npm run type-check

# Error: Hydration mismatch
# Limpiar cache de Next.js
rm -rf .next
npm run dev
```

---

## 📚 Recursos

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Vercel Docs](https://vercel.com/docs)
- [TailwindCSS Docs](https://tailwindcss.com/docs)

---

**Última actualización:** 2026-08-10  
**Versión:** 1.0.0
