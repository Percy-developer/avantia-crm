# ⚙️ Configurar Variables de Entorno en Vercel

## 🔴 Error Actual

```
Environment variable not found: DATABASE_URL
```

---

## ✅ Solución Paso a Paso

### 1. Ir a Vercel Dashboard

Abre tu navegador en:
```
https://vercel.com/percys-projects-5f5edd85/avantiacrm/settings/environment-variables
```

O manualmente:
1. https://vercel.com/dashboard
2. Click en tu proyecto `avantiacrm`
3. Click en "Settings" (menú superior)
4. Click en "Environment Variables" (menú lateral)

### 2. Agregar DATABASE_URL

**Click en "Add New" o "Add Variable"**

**Variable 1: DATABASE_URL**
```
Name:  DATABASE_URL
Value: [Tu connection string de Neon]
Environment: Production (selecciona esta opción)
```

**⚠️ IMPORTANTE:** Usa el connection string de Neon, no el local:
```
postgresql://user:pass@ep-xxx-xxx.us-east-2.aws.neon.tech/dbname?sslmode=require
```

**Para obtenerlo:**
1. Ve a https://console.neon.tech
2. Abre tu proyecto `avantia-crm`
3. En "Connection Details" copia el "Pooled connection"

### 3. Agregar AUTH_SECRET

**Variable 2: AUTH_SECRET**
```
Name:  AUTH_SECRET
Value: jExLVankMo4B90G/5HkU7naZl2NAzIw2/B3guaJxCB8=
Environment: Production
```

### 4. Agregar AUTH_URL

**Variable 3: AUTH_URL**
```
Name:  AUTH_URL
Value: https://tu-app.vercel.app
Environment: Production
```

Reemplaza `tu-app.vercel.app` con tu URL real de Vercel.

### 5. Agregar NEXT_PUBLIC_APP_URL

**Variable 4: NEXT_PUBLIC_APP_URL**
```
Name:  NEXT_PUBLIC_APP_URL
Value: https://tu-app.vercel.app
Environment: Production
```

### 6. Variables Opcionales (Agregar después)

```
RESEND_API_KEY         = [Tu API key de Resend]
RESEND_FROM_EMAIL      = noreply@tudominio.com
UPLOADTHING_SECRET     = [Tu secret de UploadThing]
UPLOADTHING_APP_ID     = [Tu app ID de UploadThing]
AUTH_GOOGLE_ID         = [Tu Google Client ID]
AUTH_GOOGLE_SECRET     = [Tu Google Client Secret]
```

---

## 🚀 Redeploy

Después de agregar las variables:

### Opción 1: Desde Vercel Dashboard
1. Ve a "Deployments"
2. Click en el último deployment
3. Click en "⋯" (tres puntos)
4. Click en "Redeploy"
5. **NO** marcar "Use existing Build Cache"
6. Click en "Redeploy"

### Opción 2: Desde Terminal
```bash
vercel --prod --force
```

---

## 📋 Checklist de Variables

Mínimo necesario para funcionar:

- [ ] DATABASE_URL (Neon PostgreSQL)
- [ ] AUTH_SECRET
- [ ] AUTH_URL (URL de Vercel)
- [ ] NEXT_PUBLIC_APP_URL (URL de Vercel)

---

## ✅ Verificar Variables

Para verificar que las variables están configuradas:

1. Ve a Settings → Environment Variables
2. Deberías ver las 4 variables mínimas listadas
3. Si dice "Redacted" es correcto (por seguridad)

---

## 🗄️ Inicializar Base de Datos

Una vez que el deploy sea exitoso:

```bash
# Desde tu máquina local
# Usa el DATABASE_URL de producción (Neon)

DATABASE_URL="postgresql://..." npx prisma db push
DATABASE_URL="postgresql://..." npx prisma db seed
```

---

## 🎯 Resumen Visual

```
Vercel Dashboard
└── Tu Proyecto (avantiacrm)
    └── Settings
        └── Environment Variables
            ├── DATABASE_URL = postgresql://...
            ├── AUTH_SECRET = jExLV...
            ├── AUTH_URL = https://...
            └── NEXT_PUBLIC_APP_URL = https://...
```

Después → Redeploy → ✅ Funciona

---

**¡Sigue estos pasos y el deploy funcionará!** 🚀
