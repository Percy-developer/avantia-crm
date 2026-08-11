# 🎨 Guía para Agregar Logo y Favicon

Esta carpeta (`/public`) es donde colocas todos los assets estáticos del proyecto.

---

## 📁 Estructura de Archivos

```
public/
├── favicon.ico              # Favicon principal (32x32 o 16x16)
├── logo.svg                 # Logo principal (SVG recomendado)
├── logo-dark.svg            # Logo para dark mode (opcional)
├── logo.png                 # Logo en PNG (fallback)
├── icon.png                 # Icono de la app (512x512)
├── apple-touch-icon.png     # Icono para iOS (180x180)
├── android-chrome-192x192.png
├── android-chrome-512x512.png
└── images/                  # Otras imágenes
```

---

## 🎨 1. Favicon

### Ubicación
Coloca tu favicon en: `public/favicon.ico`

### Especificaciones
- **Formato:** `.ico` (preferido) o `.png`
- **Tamaños:** 16x16, 32x32, 48x48 (en un solo archivo .ico)
- **Herramienta recomendada:** https://www.favicon-generator.org/

### Uso
El favicon se carga automáticamente desde `src/app/layout.tsx`:
```tsx
export const metadata = {
  icons: {
    icon: '/favicon.ico',
  },
}
```

### Archivos adicionales (opcional)
```
public/
├── favicon.ico              # Navegadores
├── favicon-16x16.png        # 16x16
├── favicon-32x32.png        # 32x32
├── apple-touch-icon.png     # 180x180 para iOS
└── android-chrome-512x512.png  # 512x512 para Android
```

---

## 🏢 2. Logo Principal

### Ubicación
Coloca tu logo en: `public/logo.svg` (o `logo.png`)

### Especificaciones

#### SVG (Recomendado) ✨
- **Formato:** `.svg`
- **Ventajas:** Escala perfectamente, tamaño pequeño
- **Recomendación:** Usa SVG siempre que sea posible

#### PNG (Alternativa)
- **Formato:** `.png` con fondo transparente
- **Tamaño:** 200x200px mínimo (mejor 512x512px)
- **Resolución:** 72 DPI para web

### Logo para Dark Mode (Opcional)
Si tu logo tiene colores oscuros que no se ven bien en dark mode:
- `public/logo.svg` - Logo para light mode
- `public/logo-dark.svg` - Logo para dark mode

---

## 🎯 3. Integración en el CRM

### A. En el Sidebar (Navegación)

El logo ya está configurado en `src/components/layout/app-sidebar.tsx`:

```tsx
<Link href="/dashboard" className="flex items-center gap-2">
  <Image
    src="/logo.svg"
    alt="Avantia CRM"
    width={32}
    height={32}
    className="dark:invert"  // Se invierte en dark mode
  />
  <span className="text-xl font-bold">Avantia</span>
</Link>
```

### B. En el Header (Opcional)

Si quieres el logo en el header, edita `src/components/layout/app-header.tsx`:

```tsx
<div className="flex items-center gap-2">
  <Image src="/logo.svg" alt="Logo" width={24} height={24} />
  <span className="font-semibold">Avantia CRM</span>
</div>
```

### C. En la Página de Login

El logo ya está en `src/components/auth/login-form.tsx`:

```tsx
<div className="flex flex-col items-center mb-8">
  <Image
    src="/logo.svg"
    alt="Avantia CRM"
    width={64}
    height={64}
    className="mb-4"
  />
  <h1>Avantia CRM</h1>
</div>
```

---

## 📱 4. PWA Icons (Opcional)

Si quieres que el CRM sea instalable como PWA:

### Archivos necesarios:
```
public/
├── icon-192x192.png         # 192x192
├── icon-512x512.png         # 512x512
└── manifest.json            # PWA manifest
```

### manifest.json
```json
{
  "name": "Avantia CRM",
  "short_name": "Avantia",
  "description": "B2B Commercial Representation CRM",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#6b7a46",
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

---

## 🛠️ Herramientas Recomendadas

### Crear Favicon
- **Favicon Generator:** https://www.favicon-generator.org/
- **RealFaviconGenerator:** https://realfavicongenerator.net/
- Sube tu logo y genera todos los tamaños automáticamente

### Optimizar SVG
- **SVGOMG:** https://jakearchibald.github.io/svgomg/
- Reduce el tamaño del SVG sin perder calidad

### Redimensionar Imágenes
- **TinyPNG:** https://tinypng.com/
- **Squoosh:** https://squoosh.app/

### Crear Logo Online
- **Canva:** https://www.canva.com/
- **LogoMakr:** https://logomakr.com/
- **Figma:** https://www.figma.com/

---

## 📝 Checklist

- [ ] Logo principal agregado (`public/logo.svg` o `logo.png`)
- [ ] Favicon agregado (`public/favicon.ico`)
- [ ] Logo visible en sidebar
- [ ] Logo visible en login
- [ ] Logo se ve bien en light mode
- [ ] Logo se ve bien en dark mode
- [ ] Favicon visible en pestaña del navegador
- [ ] Imágenes optimizadas (< 100KB cada una)

---

## 💡 Tips

1. **SVG vs PNG:**
   - Usa SVG para logos con formas simples
   - Usa PNG para logos con fotografías o gradientes complejos

2. **Dark Mode:**
   - Si tu logo es oscuro, usa `className="dark:invert"` para invertir colores
   - O crea un logo específico para dark mode

3. **Tamaño:**
   - Mantén los archivos pequeños (< 100KB)
   - Optimiza las imágenes antes de subirlas

4. **Formato:**
   - SVG es escalable y se ve perfecto en cualquier tamaño
   - PNG con fondo transparente es más compatible

---

## 🔄 Actualizar Logo

Después de agregar o cambiar el logo:

1. **Reinicia el servidor:**
   ```bash
   Ctrl + C  # Detener
   npm run dev  # Reiniciar
   ```

2. **Limpia la caché (si es necesario):**
   ```bash
   rm -rf .next
   npm run dev
   ```

3. **Recarga el navegador:**
   - `Ctrl + Shift + R` (Windows)
   - `Cmd + Shift + R` (Mac)

---

## 📂 Estructura Final Recomendada

```
public/
├── favicon.ico              ✅ Favicon principal
├── logo.svg                 ✅ Logo principal (SVG)
├── logo-dark.svg            ⚠️ Logo dark mode (opcional)
├── logo.png                 ⚠️ Fallback PNG (opcional)
├── apple-touch-icon.png     ⚠️ iOS icon (opcional)
├── icon-192x192.png         ⚠️ PWA icon (opcional)
├── icon-512x512.png         ⚠️ PWA icon (opcional)
└── manifest.json            ⚠️ PWA manifest (opcional)
```

**✅ = Esencial**  
**⚠️ = Opcional pero recomendado**

---

## 🚀 Inicio Rápido

1. **Copia tu logo a:**
   ```
   c:\Proyects\avantia\public\logo.svg
   ```

2. **Copia tu favicon a:**
   ```
   c:\Proyects\avantia\public\favicon.ico
   ```

3. **Reinicia el servidor:**
   ```bash
   npm run dev
   ```

4. **Abre tu navegador:**
   ```
   http://localhost:3000
   ```

¡Listo! Tu logo y favicon ya estarán visibles.

---

**¿Necesitas ayuda creando un logo?**  
Puedo ayudarte a crear uno temporal con tus iniciales o letras.
