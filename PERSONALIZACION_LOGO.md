# 🎨 Personalización de Logo y Favicon

Guía rápida para personalizar el logo y favicon de Avantia CRM.

---

## 📍 Ubicación de Archivos

### Logo y Favicon están en:
```
c:\Proyects\avantia\public\
├── logo.svg              # Logo principal (actualmente: letra "A")
├── favicon.svg           # Favicon (icono de pestaña)
└── README.md             # Guía completa de personalización
```

---

## 🚀 Inicio Rápido - 3 Pasos

### 1. Reemplaza el Logo
Copia tu logo (preferiblemente SVG) y sobrescribe:
```
c:\Proyects\avantia\public\logo.svg
```

**Especificaciones recomendadas:**
- Formato: SVG o PNG
- Tamaño: 128x128px (o cualquier tamaño, SVG escala perfectamente)
- Fondo: Transparente

### 2. Reemplaza el Favicon
Copia tu favicon y sobrescribe:
```
c:\Proyects\avantia\public\favicon.svg
```

**Especificaciones:**
- Formato: SVG, ICO o PNG
- Tamaño: 32x32px o 16x16px
- Diseño: Simple y reconocible (se verá pequeño)

### 3. Reinicia el Servidor
```bash
# En el terminal donde corre npm run dev:
Ctrl + C

# Reinicia:
npm run dev
```

**Recarga el navegador:**
- Windows: `Ctrl + Shift + R`
- Mac: `Cmd + Shift + R`

---

## 📂 Dónde se Usa el Logo

El logo se muestra en **3 lugares**:

### 1. **Sidebar (Navegación Izquierda)**
Archivo: `src/components/layout/app-sidebar.tsx`
```tsx
<Image
  src="/logo.svg"
  alt="Avantia CRM"
  width={28}
  height={28}
/>
```

### 2. **Página de Login**
Archivo: `src/components/auth/login-form.tsx`
```tsx
<Image
  src="/logo.svg"
  alt="Avantia CRM"
  width={64}
  height={64}
/>
```

### 3. **Favicon (Pestaña del Navegador)**
Archivo: `src/app/layout.tsx`
```tsx
icons: {
  icon: [
    { url: "/favicon.svg", type: "image/svg+xml" },
  ],
}
```

---

## 🎨 Logo Actual (Temporal)

El logo actual es una **letra "A" simple** con:
- Color: Verde olivo (#6b7a46)
- Fondo: Círculo
- Diseño: Minimalista

**Puedes reemplazarlo con:**
- ✅ Tu logo de empresa
- ✅ Logotipo personalizado
- ✅ Iniciales de tu empresa
- ✅ Icono representativo

---

## 💡 Opciones de Logo

### Opción 1: Usar tu Logo Existente
Si ya tienes un logo:

1. **Formato SVG (Recomendado):**
   - Copia `tu-logo.svg` → `public/logo.svg`
   - Ventaja: Escala perfectamente

2. **Formato PNG:**
   - Copia `tu-logo.png` → `public/logo.png`
   - Actualiza los 3 archivos mencionados arriba
   - Cambia `src="/logo.svg"` → `src="/logo.png"`

### Opción 2: Crear un Logo Simple

**Con Canva (Gratis):**
1. Ve a https://www.canva.com/
2. Busca "Logo" en templates
3. Personaliza con tus colores
4. Descarga como SVG o PNG
5. Copia a `public/logo.svg`

**Con Figma (Gratis):**
1. Ve a https://www.figma.com/
2. Crea un frame de 128x128px
3. Diseña tu logo
4. Exporta como SVG
5. Copia a `public/logo.svg`

### Opción 3: Contratar un Diseñador

**Plataformas:**
- Fiverr: Logos desde $5 USD
- 99designs: Concursos de diseño
- Upwork: Freelancers profesionales

---

## 🎯 Favicon

### Crear Favicon desde Logo

**Herramienta automática:**
1. Ve a https://www.favicon-generator.org/
2. Sube tu logo
3. Descarga el paquete completo
4. Copia los archivos a `public/`

**Genera:**
- `favicon.ico` (múltiples tamaños)
- `favicon-16x16.png`
- `favicon-32x32.png`
- `apple-touch-icon.png` (para iOS)
- Y más...

---

## 🌗 Dark Mode

Si tu logo no se ve bien en dark mode:

### Solución 1: Logo con Fondo Transparente
Usa un logo que funcione en ambos modos.

### Solución 2: Dos Versiones del Logo
```
public/
├── logo-light.svg  # Para light mode
└── logo-dark.svg   # Para dark mode
```

Actualiza el código:
```tsx
<Image
  src="/logo-light.svg"
  alt="Logo"
  className="block dark:hidden"
/>
<Image
  src="/logo-dark.svg"
  alt="Logo"
  className="hidden dark:block"
/>
```

### Solución 3: Invertir Colores
```tsx
<Image
  src="/logo.svg"
  alt="Logo"
  className="dark:invert"  // Invierte colores en dark mode
/>
```

---

## 📱 PWA (Opcional)

Si quieres que el CRM sea instalable:

### 1. Crea iconos PWA
```
public/
├── icon-192x192.png
└── icon-512x512.png
```

### 2. Crea manifest.json
```json
{
  "name": "Avantia CRM",
  "short_name": "Avantia",
  "icons": [
    {
      "src": "/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

### 3. Referencia en layout.tsx
```tsx
export const metadata = {
  manifest: "/manifest.json",
}
```

---

## 🛠️ Solución de Problemas

### El logo no aparece
```bash
# 1. Verifica que el archivo existe
dir public\logo.svg

# 2. Limpia cache y reinicia
rm -rf .next
npm run dev

# 3. Recarga el navegador (forzar)
Ctrl + Shift + R
```

### El logo se ve borroso
- Usa SVG en lugar de PNG
- O aumenta el tamaño del PNG (512x512px mínimo)

### El logo es muy grande/pequeño
Ajusta el `width` y `height` en el código:
```tsx
<Image
  src="/logo.svg"
  width={64}    // Cambia este número
  height={64}   // Cambia este número
/>
```

### El favicon no cambia
```bash
# Limpia cache del navegador
Ctrl + Shift + Delete

# O abre en modo incógnito
Ctrl + Shift + N
```

---

## ✅ Checklist Final

- [ ] Logo copiado a `public/logo.svg` (o `.png`)
- [ ] Favicon copiado a `public/favicon.svg` (o `.ico`)
- [ ] Servidor reiniciado (`npm run dev`)
- [ ] Navegador refrescado (`Ctrl + Shift + R`)
- [ ] Logo visible en sidebar ✓
- [ ] Logo visible en login ✓
- [ ] Favicon visible en pestaña ✓
- [ ] Logo se ve bien en light mode ✓
- [ ] Logo se ve bien en dark mode ✓

---

## 🎨 Paleta de Colores del CRM

Si quieres que tu logo combine con el diseño:

**Color principal:**
- Olive Green: `#6b7a46`
- Tonos claros: `#8fa55e`, `#a3b86a`
- Tonos oscuros: `#546038`, `#414b2c`

**Colores secundarios:**
- Gris claro: `#94a3b8`
- Gris oscuro: `#64748b`

---

## 📧 ¿Necesitas Ayuda?

**Documentación completa:**
- Revisa `public/README.md` para guía detallada

**Crear logo temporal:**
Si necesitas un logo rápido mientras diseñas uno profesional, puedo ayudarte a crear uno simple con:
- Iniciales de tu empresa
- Icono representativo
- Colores personalizados

---

## 🚀 Resultado Esperado

Después de personalizar, verás:
- ✅ Tu logo en la navegación lateral
- ✅ Tu logo en la página de login
- ✅ Tu favicon en las pestañas del navegador
- ✅ Branding consistente en todo el CRM

---

**¡Tu CRM, tu marca!** 🎨
