# 🚀 Deploy en Vercel - Solución de Problemas

## ❌ Error Actual

```
Error: If defined, the Root Directory must be a relative path 
not starting with `./` and not including `../` or other special characters.
```

---

## 🔧 Solución: Configurar en Vercel Dashboard

### Paso 1: Ir al Dashboard de Vercel

1. **Abre tu navegador en:**
   ```
   https://vercel.com/dashboard
   ```

2. **Busca tu proyecto:**
   - Nombre: `avantiacrm`
   - O ve directamente a: https://vercel.com/percys-projects-5f5edd85/avantiacrm

### Paso 2: Acceder a Configuración

1. **Click en "Settings"** (en el menú superior del proyecto)

2. **Ve a la sección "General"** (en el menú lateral izquierdo)

### Paso 3: Corregir Root Directory

Busca la sección **"Root Directory"**:

**Configuración Actual (Incorrecta):**
- Probablemente dice: `./` o algo similar

**Configuración Correcta:**
- **Opción 1 (Recomendada):** Dejar **VACÍO** (sin nada)
- **Opción 2:** Escribir solo un punto: `.`

**Pasos:**
1. Click en "Edit" al lado de "Root Directory"
2. **Borra todo** el contenido (deja el campo vacío)
3. Click en "Save"

### Paso 4: Configurar Build Settings (Opcional)

En la misma página de Settings, verifica:

**Build Command:**
```
prisma generate && npm run build
```

**Output Directory:**
```
.next
```
(Dejar como está, Next.js lo detecta automáticamente)

**Install Command:**
```
npm install
```
(O déjalo en automático)

### Paso 5: Variables de Entorno

1. **Ve a "Environment Variables"** (en el menú lateral)

2. **Agrega las siguientes variables:**

| Variable | Valor | Environment |
|----------|-------|-------------|
| `DATABASE_URL` | Tu connection string de Neon | Production |
| `AUTH_SECRET` | `jExLVankMo4B90G/5HkU7naZl2NAzIw2/B3guaJxCB8=` | Production |
| `AUTH_URL` | `https://tu-proyecto.vercel.app` | Production |
| `NEXT_PUBLIC_APP_URL` | `https://tu-proyecto.vercel.app` | Production |
| `RESEND_API_KEY` | Tu API key (opcional) | Production |
| `UPLOADTHING_SECRET` | Tu secret (opcional) | Production |

**⚠️ Importante:**
- `DATABASE_URL`: Usa el connection string de Neon (no el de desarrollo local)
- `AUTH_URL`: Reemplaza con tu URL real de Vercel

---

## 🚀 Reintentar Deploy

Después de corregir la configuración:

### Desde la Terminal:

```bash
vercel --prod
```

### Desde Vercel Dashboard:

1. Ve a la pestaña "Deployments"
2. Click en "Redeploy" en el último deployment
3. Selecciona "Use existing Build Cache" → NO
4. Click en "Redeploy"

---

## ✅ Verificación Post-Deploy

Una vez que el deploy sea exitoso:

### 1. Inicializar Base de Datos

```bash
# Usando tu DATABASE_URL de producción
DATABASE_URL="postgresql://..." npx prisma db push
DATABASE_URL="postgresql://..." npx prisma db seed
```

**O desde el proyecto local:**
```bash
# Actualiza .env temporalmente con DATABASE_URL de producción
npm run db:push
npm run db:seed
# Restaura .env a valores locales
```

### 2. Probar la Aplicación

Abre tu URL de Vercel:
```
https://avantiacrm.vercel.app
```

**Verifica:**
- [ ] Página de login carga
- [ ] Puedes iniciar sesión
- [ ] Dashboard muestra datos
- [ ] No hay errores en consola

### 3. Crear Primer Usuario Admin

Si la BD está vacía:
1. Ejecuta el seed (paso 1 arriba)
2. O crea un usuario manualmente en Prisma Studio

---

## 🔄 Deploy Alternativo (Si el error persiste)

### Opción 1: Eliminar y Recrear Proyecto

**Desde Vercel Dashboard:**

1. Ve a Settings → General
2. Scroll hasta abajo
3. Click en "Delete Project"
4. Confirma

**Desde Terminal:**
```bash
# Crear nuevo proyecto
vercel

# Configurar variables de entorno en dashboard
# https://vercel.com/dashboard

# Deploy a producción
vercel --prod
```

### Opción 2: Deploy Manual desde GitHub

**Configurar GitHub Integration:**

1. **Ve a Vercel Dashboard:**
   ```
   https://vercel.com/new
   ```

2. **Import from GitHub:**
   - Click en "Import Git Repository"
   - Selecciona: `Percy-developer/avantia-crm`
   - Click en "Import"

3. **Configurar proyecto:**
   - Framework Preset: **Next.js** (auto-detectado)
   - Root Directory: **(dejar vacío)**
   - Build Command: `prisma generate && npm run build`
   - Output Directory: `.next`

4. **Agregar Environment Variables:**
   - Click en "Environment Variables"
   - Agrega todas las variables listadas arriba

5. **Deploy:**
   - Click en "Deploy"
   - Espera 2-3 minutos

---

## 📋 Checklist de Deploy

- [ ] Root Directory está **vacío** en Vercel Settings
- [ ] Build Command es `prisma generate && npm run build`
- [ ] Todas las variables de entorno configuradas
- [ ] `DATABASE_URL` apunta a Neon (producción)
- [ ] `AUTH_URL` apunta a la URL de Vercel
- [ ] Deploy completado sin errores
- [ ] Base de datos inicializada (`db:push` y `db:seed`)
- [ ] Login funciona
- [ ] Dashboard carga correctamente

---

## 🐛 Errores Comunes

### Error: "Prisma Client not found"
**Solución:** Asegúrate de que el Build Command incluya `prisma generate`
```
prisma generate && npm run build
```

### Error: "Can't reach database"
**Solución:** Verifica `DATABASE_URL` en Variables de Entorno
- Debe ser el connection string de Neon (producción)
- No el connection string local

### Error: "AUTH_SECRET not set"
**Solución:** Agrega `AUTH_SECRET` en Variables de Entorno
```
AUTH_SECRET=jExLVankMo4B90G/5HkU7naZl2NAzIw2/B3guaJxCB8=
```

### Build falla con errores de TypeScript
**Solución:** Verifica que el build local funcione primero
```bash
npm run build
```

---

## 📞 Soporte

Si el error persiste:

1. **Revisa los logs de Vercel:**
   - Ve a Deployments → Click en el deployment fallido
   - Revisa "Build Logs" y "Function Logs"

2. **Contacta soporte de Vercel:**
   - https://vercel.com/support

3. **Abre un issue en GitHub:**
   - https://github.com/Percy-developer/avantia-crm/issues

---

## 🎯 Resumen de la Solución

**El error es por la configuración de Root Directory en Vercel.**

**Solución rápida:**
1. Ve a https://vercel.com/dashboard
2. Abre tu proyecto `avantiacrm`
3. Settings → General → Root Directory
4. **Borra** el contenido (deja vacío)
5. Save
6. Redeploy

**Después del deploy:**
- Configura variables de entorno
- Inicializa la base de datos
- Prueba la aplicación

---

**¡Tu CRM estará en producción en minutos!** 🚀
