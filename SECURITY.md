# Política de Seguridad

## Versiones Soportadas

Actualmente soportamos la siguiente versión de Avantia CRM con actualizaciones de seguridad:

| Versión | Soportada          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

---

## Reportar una Vulnerabilidad

La seguridad de Avantia CRM es una prioridad. Si descubres una vulnerabilidad de seguridad, por favor repórtala de manera responsable.

### ⚠️ NO uses issues públicos de GitHub para vulnerabilidades de seguridad

### Cómo Reportar

1. **Email:** Envía un correo a **security@avantiacrm.com**
2. **Asunto:** "Security Vulnerability Report - [Breve descripción]"
3. **Incluye:**
   - Descripción detallada de la vulnerabilidad
   - Pasos para reproducirla
   - Impacto potencial
   - Versión afectada
   - Tu información de contacto (opcional para crédito)

### Qué Esperar

- **Confirmación:** Recibirás una respuesta en 48 horas confirmando la recepción
- **Evaluación:** Evaluaremos la vulnerabilidad en 7 días
- **Actualización:** Te mantendremos informado del progreso
- **Resolución:** Trabajaremos en un fix y lo publicaremos lo antes posible
- **Crédito:** Si lo deseas, te daremos crédito público una vez resuelto

### Responsible Disclosure

Por favor, danos tiempo razonable para resolver la vulnerabilidad antes de hacerla pública. Nos comprometemos a:

- Trabajar contigo para entender y resolver el problema
- Mantener confidencial tu reporte hasta que esté resuelto
- Dar crédito por el descubrimiento (si lo deseas)

---

## Prácticas de Seguridad

### Autenticación

#### Passwords
- ✅ Hasheados con **bcrypt** (10 rounds)
- ✅ Longitud mínima de 8 caracteres
- ✅ Requiere complejidad (mayúsculas, minúsculas, números)
- ✅ No se almacenan en texto plano
- ✅ No se incluyen en logs ni respuestas de API

#### OAuth
- ✅ Google OAuth implementado con **NextAuth v5**
- ✅ PKCE habilitado por defecto
- ✅ State parameter para prevenir CSRF
- ✅ Tokens refresh seguros

#### Sesiones
- ✅ **HTTPOnly cookies** - No accesibles desde JavaScript
- ✅ **Secure flag** en producción (HTTPS only)
- ✅ **SameSite=Lax** - Protección CSRF
- ✅ Expiración configurable
- ✅ Regeneración después de login

### Autorización

#### Middleware
```typescript
// src/middleware.ts
export default auth((req) => {
  // Rutas protegidas requieren sesión
  if (!req.auth && req.nextUrl.pathname.startsWith("/dashboard")) {
    return Response.redirect(new URL("/login", req.url));
  }
});
```

#### Server Actions
```typescript
"use server";

export async function sensitiveAction() {
  // 1. Verificar autenticación
  const session = await auth();
  if (!session?.user) {
    throw new Error("No autorizado");
  }
  
  // 2. Verificar autorización
  if (session.user.role !== "ADMIN") {
    throw new Error("Sin permisos");
  }
  
  // 3. Ejecutar acción
}
```

### Validación de Datos

#### Zod Schemas
Todas las entradas de usuario se validan con **Zod**:

```typescript
const schema = z.object({
  email: z.string().email(),
  name: z.string().min(1).max(100),
  // Sanitización automática
});

const parsed = schema.safeParse(userInput);
if (!parsed.success) {
  throw new Error("Invalid input");
}
```

#### SQL Injection
- ✅ **Prisma ORM** previene SQL injection automáticamente
- ✅ Queries parametrizadas
- ✅ No concatenación de strings en queries

```typescript
// ✅ Seguro (Prisma)
await prisma.user.findUnique({
  where: { email: userEmail }
});

// ❌ NUNCA hacer esto
await prisma.$queryRaw`SELECT * FROM users WHERE email = ${userEmail}`;
```

### Protección XSS

#### React
- ✅ React escapa strings automáticamente
- ✅ dangerouslySetInnerHTML **NO** usado
- ✅ Content Security Policy headers

#### Input Sanitization
```typescript
// Sanitizar antes de guardar
const sanitized = userInput
  .trim()
  .replace(/[<>]/g, ""); // Remover caracteres peligrosos
```

### Protección CSRF

#### NextAuth
- ✅ CSRF tokens automáticos
- ✅ SameSite cookies
- ✅ Origin/Referer validation

#### Server Actions
- ✅ Built-in CSRF protection de Next.js
- ✅ No requiere configuración adicional

### Rate Limiting

#### Webhook Endpoint
```typescript
// src/app/api/form-webhook/route.ts
// TODO: Implementar rate limiting
// Recomendación: Vercel Edge Config o Upstash Redis
```

#### API Routes
```typescript
// Futuro: Implementar rate limiting global
// - Por IP
// - Por usuario
// - Por endpoint
```

### Secrets Management

#### Variables de Entorno
```env
# ✅ Bien
DATABASE_URL="postgresql://..."
AUTH_SECRET="random-secret-here"

# ❌ NO commitear .env
# ❌ NO hardcodear secrets
```

#### Vercel
- ✅ Variables de entorno encriptadas
- ✅ Diferentes por environment (dev/preview/prod)
- ✅ No expuestas en logs

#### Código
```typescript
// ✅ Bien
const secret = process.env.AUTH_SECRET;

// ❌ NUNCA hacer esto
const secret = "hardcoded-secret-123";
```

### HTTPS

#### Producción
- ✅ Vercel provee **HTTPS automático**
- ✅ TLS 1.3
- ✅ Certificate renewal automático
- ✅ HSTS header

#### Desarrollo
- ⚠️ HTTP en localhost (normal)
- ✅ No usar datos reales en desarrollo

### Headers de Seguridad

```typescript
// next.config.ts
const securityHeaders = [
  {
    key: "X-DNS-Prefetch-Control",
    value: "on"
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains"
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN"
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff"
  },
  {
    key: "Referrer-Policy",
    value: "origin-when-cross-origin"
  }
];
```

### Dependencias

#### npm audit
```bash
# Ejecutar regularmente
npm audit

# Fix automático
npm audit fix

# Fix con breaking changes (cuidado)
npm audit fix --force
```

#### Dependabot
- ✅ Habilitado en GitHub
- ✅ Pull requests automáticos para updates
- ✅ Security alerts

#### Versiones
- ✅ Mantener dependencias actualizadas
- ✅ Revisar CHANGELOGs antes de actualizar
- ✅ Testear después de updates

### Logging

#### Información Sensible
```typescript
// ❌ NO logear
console.log("Password:", password);
console.log("Token:", token);
console.log("Credit Card:", ccNumber);

// ✅ Logear (sin datos sensibles)
console.log("User logged in:", userId);
console.log("Payment processed for order:", orderId);
```

#### Producción
- ✅ Vercel Logs (últimas 24h en free tier)
- ✅ No incluye request bodies con datos sensibles
- ✅ Retention limitado

### File Uploads

#### UploadThing
- ✅ Validación de tipo de archivo
- ✅ Límite de tamaño (10MB por defecto)
- ✅ Escaneo de virus (UploadThing feature)
- ✅ Signed URLs

```typescript
// src/lib/uploadthing.ts
export const ourFileRouter = {
  documentUploader: f({ pdf: { maxFileSize: "10MB" } })
    .middleware(async ({ req }) => {
      const session = await auth();
      if (!session) throw new Error("Unauthorized");
      return { userId: session.user.id };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      // Guardar en BD
    }),
};
```

### Database

#### Conexión
- ✅ **SSL/TLS** habilitado (Neon default)
- ✅ Connection pooling
- ✅ Timeout configurado
- ✅ Credentials en variables de entorno

#### Backups
- ✅ Neon hace **backups automáticos** diarios
- ✅ Point-in-time recovery
- ✅ Retention: 7 días (free tier)

#### Acceso
- ✅ Mínimo privilegio (Prisma user solo necesita CRUD)
- ✅ No acceso directo desde cliente
- ✅ Todas las queries via Server Actions

### Monitoring

#### Errores
- ✅ Vercel error tracking
- ⏳ TODO: Integrar Sentry

#### Performance
- ✅ Vercel Analytics
- ✅ Web Vitals tracking

#### Security Events
- ⏳ TODO: Log de intentos de login fallidos
- ⏳ TODO: Alertas de actividad sospechosa

---

## Checklist de Seguridad

### Pre-Deploy
- [ ] Variables de entorno configuradas
- [ ] AUTH_SECRET generado aleatoriamente
- [ ] Database usa SSL
- [ ] HTTPS habilitado
- [ ] Security headers configurados
- [ ] npm audit limpio
- [ ] .env en .gitignore
- [ ] Secrets no hardcodeados

### Post-Deploy
- [ ] Login funciona correctamente
- [ ] OAuth funciona (si habilitado)
- [ ] Roles y permisos funcionan
- [ ] Rate limiting en webhooks
- [ ] Logs no contienen datos sensibles
- [ ] Backup database configurado

### Mantenimiento Regular
- [ ] npm audit mensual
- [ ] Actualizar dependencias críticas
- [ ] Revisar logs de seguridad
- [ ] Rotar secrets cada 90 días
- [ ] Revisar permisos de usuarios

---

## Vulnerabilidades Conocidas

### Ninguna actualmente

Última revisión: 2026-08-10

---

## Contacto de Seguridad

- **Email:** security@avantiacrm.com
- **PGP Key:** [Próximamente]
- **Bug Bounty:** No disponible actualmente

---

## Recursos

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Next.js Security](https://nextjs.org/docs/app/building-your-application/configuring/security)
- [Vercel Security](https://vercel.com/docs/security/secure-your-deployments)
- [Prisma Security](https://www.prisma.io/docs/concepts/components/prisma-client/security)

---

## Agradecimientos

Agradecemos a todos los investigadores de seguridad que reportan vulnerabilidades de manera responsable.

### Hall of Fame
- TBD

---

**Última actualización:** 2026-08-10  
**Versión:** 1.0.0
