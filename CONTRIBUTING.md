# Guía de Contribución

¡Gracias por tu interés en contribuir a Avantia CRM! Esta guía te ayudará a comenzar.

---

## Tabla de Contenidos

- [Código de Conducta](#código-de-conducta)
- [Cómo Contribuir](#cómo-contribuir)
- [Configuración del Entorno](#configuración-del-entorno)
- [Flujo de Trabajo](#flujo-de-trabajo)
- [Estándares de Código](#estándares-de-código)
- [Commits](#commits)
- [Pull Requests](#pull-requests)
- [Testing](#testing)
- [Documentación](#documentación)

---

## Código de Conducta

Al participar en este proyecto, te comprometes a mantener un ambiente respetuoso y colaborativo.

### Nuestros Estándares

✅ **Hacer:**
- Usar lenguaje inclusivo y respetuoso
- Ser receptivo a críticas constructivas
- Enfocarse en lo mejor para la comunidad
- Mostrar empatía hacia otros miembros

❌ **No hacer:**
- Usar lenguaje sexualizado o inapropiado
- Hacer ataques personales o políticos
- Acosar públicamente o privadamente
- Publicar información privada de otros sin permiso

---

## Cómo Contribuir

Hay muchas formas de contribuir a Avantia CRM:

### 🐛 Reportar Bugs

Si encuentras un bug:

1. **Revisa** si ya existe un issue similar
2. **Crea** un nuevo issue con el template de bug
3. **Incluye**:
   - Descripción clara del problema
   - Pasos para reproducirlo
   - Comportamiento esperado vs actual
   - Screenshots si aplica
   - Versión de Node.js, navegador, OS

### 💡 Proponer Features

Para sugerir nuevas funcionalidades:

1. **Revisa** el roadmap y issues existentes
2. **Crea** un nuevo issue con el template de feature
3. **Describe**:
   - El problema que resuelve
   - La solución propuesta
   - Alternativas consideradas
   - Mockups o wireframes si aplica

### 📝 Mejorar Documentación

La documentación siempre puede mejorar:

- Corregir typos
- Clarificar explicaciones
- Agregar ejemplos
- Traducir a otros idiomas

### 🔨 Contribuir Código

Lee el resto de esta guía para contribuir con código.

---

## Configuración del Entorno

### 1. Fork y Clone

```bash
# Fork el repositorio en GitHub

# Clonar tu fork
git clone https://github.com/TU-USUARIO/avantia-crm.git
cd avantia-crm

# Agregar upstream remote
git remote add upstream https://github.com/avantia/avantia-crm.git
```

### 2. Instalar Dependencias

```bash
npm install
```

### 3. Variables de Entorno

```bash
cp .env.example .env
# Edita .env con tus valores locales
```

### 4. Base de Datos

```bash
npm run db:push
npm run db:seed
```

### 5. Verificar Instalación

```bash
npm run dev
# Abre http://localhost:3000
```

---

## Flujo de Trabajo

### 1. Sincronizar con Upstream

Antes de empezar cualquier trabajo:

```bash
git checkout main
git fetch upstream
git merge upstream/main
git push origin main
```

### 2. Crear Branch

Usa nombres descriptivos:

```bash
# Features
git checkout -b feature/nombre-descriptivo

# Bug fixes
git checkout -b fix/descripcion-del-bug

# Documentación
git checkout -b docs/que-documenta

# Refactoring
git checkout -b refactor/que-refactoriza
```

### 3. Hacer Cambios

- Escribe código limpio y documentado
- Sigue los estándares de código
- Agrega tests si aplica
- Actualiza documentación si es necesario

### 4. Commit

```bash
git add .
git commit -m "tipo: descripción breve"
```

### 5. Push

```bash
git push origin nombre-de-tu-branch
```

### 6. Pull Request

Abre un PR en GitHub siguiendo el template.

---

## Estándares de Código

### TypeScript

- ✅ **Usa TypeScript estricto** - `strict: true`
- ✅ **Tipar todo** - Sin `any` a menos que sea absolutamente necesario
- ✅ **Interfaces sobre tipos** - Para objetos complejos
- ✅ **Exportar tipos** - Reutilización en toda la app

```typescript
// ✅ Bien
interface UserProfile {
  id: string;
  name: string;
  email: string;
}

export async function getUser(id: string): Promise<UserProfile> {
  // ...
}

// ❌ Evitar
function getUser(id: any): any {
  // ...
}
```

### React / Next.js

- ✅ **Server Components por defecto**
- ✅ **"use client" solo cuando sea necesario**
- ✅ **Server Actions para mutaciones**
- ✅ **Hooks en el top level**
- ✅ **Props destructuring**

```typescript
// ✅ Server Component
export default async function UsersPage() {
  const users = await getUsers();
  return <UserList users={users} />;
}

// ✅ Client Component (solo si necesita interactividad)
"use client";
export function UserDialog({ user }: { user: User }) {
  const [open, setOpen] = useState(false);
  // ...
}
```

### Naming Conventions

```typescript
// Componentes: PascalCase
export function UserProfile() {}

// Hooks: camelCase con "use"
export function useUserData() {}

// Server Actions: camelCase con verbo
export async function createUser() {}

// Constantes: UPPER_SNAKE_CASE
export const MAX_USERS = 100;

// Tipos/Interfaces: PascalCase
export interface UserData {}

// Archivos: kebab-case
// user-profile.tsx
// use-user-data.ts
```

### Estructura de Componentes

```typescript
"use client";

// 1. Imports
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { createUser } from "@/server/actions/users";

// 2. Types
interface UserFormProps {
  onSuccess?: () => void;
}

// 3. Component
export function UserForm({ onSuccess }: UserFormProps) {
  // 3.1 Hooks
  const [name, setName] = useState("");
  
  // 3.2 Handlers
  const handleSubmit = async () => {
    await createUser({ name });
    onSuccess?.();
  };
  
  // 3.3 Render
  return (
    <form>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <Button onClick={handleSubmit}>Guardar</Button>
    </form>
  );
}
```

### Server Actions

```typescript
"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";

// 1. Schema de validación
const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
});

// 2. Server Action
export async function createUser(data: unknown) {
  // 2.1 Autenticación
  const session = await auth();
  if (!session?.user) {
    throw new Error("No autorizado");
  }
  
  // 2.2 Validación
  const parsed = schema.safeParse(data);
  if (!parsed.success) {
    throw new Error(parsed.error.message);
  }
  
  // 2.3 Autorización
  if (session.user.role !== "ADMIN") {
    throw new Error("Sin permisos");
  }
  
  // 2.4 Mutación
  const user = await prisma.user.create({
    data: parsed.data,
  });
  
  // 2.5 Revalidación
  revalidatePath("/users");
  
  return user;
}
```

### Estilos (TailwindCSS)

- ✅ **Utility classes** - No CSS custom a menos que sea necesario
- ✅ **Responsive** - Mobile-first
- ✅ **Dark mode** - Usar variables CSS
- ✅ **Componentes Shadcn** - Reutilizar cuando sea posible

```typescript
// ✅ Bien
<div className="flex items-center gap-2 p-4 rounded-lg bg-card">
  <Avatar />
  <div className="flex-1">
    <h3 className="font-semibold">Nombre</h3>
    <p className="text-sm text-muted-foreground">Email</p>
  </div>
</div>

// ❌ Evitar inline styles
<div style={{ display: "flex", padding: "16px" }}>
```

---

## Commits

Usamos [Conventional Commits](https://www.conventionalcommits.org/):

### Formato

```
tipo(scope): descripción breve

[cuerpo opcional]

[footer opcional]
```

### Tipos

- **feat**: Nueva funcionalidad
- **fix**: Corrección de bug
- **docs**: Cambios en documentación
- **style**: Formateo, no afecta código
- **refactor**: Refactorización de código
- **perf**: Mejora de performance
- **test**: Agregar o modificar tests
- **chore**: Tareas de mantenimiento

### Ejemplos

```bash
# Feature
git commit -m "feat(companies): agregar importación desde CSV"

# Bug fix
git commit -m "fix(pipeline): corregir drag & drop en Safari"

# Docs
git commit -m "docs(readme): actualizar guía de instalación"

# Refactor
git commit -m "refactor(dashboard): extraer lógica de KPIs a hook"
```

### Mejores Prácticas

- ✅ Commits atómicos (un cambio lógico por commit)
- ✅ Descripción clara y concisa
- ✅ Tiempo presente ("agregar" no "agregado")
- ✅ Lowercase en descripción
- ❌ No terminar con punto

---

## Pull Requests

### Antes de Abrir el PR

- [ ] Código funciona localmente
- [ ] Tests pasan (si hay)
- [ ] Build exitoso (`npm run build`)
- [ ] Lint sin errores (`npm run lint`)
- [ ] Documentación actualizada
- [ ] Commits limpios y descriptivos
- [ ] Branch actualizado con main

### Template del PR

```markdown
## Descripción
Breve descripción de los cambios

## Tipo de Cambio
- [ ] Bug fix
- [ ] Nueva feature
- [ ] Breaking change
- [ ] Documentación

## ¿Cómo se probó?
Descripción de las pruebas realizadas

## Screenshots
Si aplica, agregar capturas de pantalla

## Checklist
- [ ] Código sigue los estándares del proyecto
- [ ] Tests agregados/actualizados
- [ ] Documentación actualizada
- [ ] Build exitoso
```

### Proceso de Review

1. **Automated checks** - CI/CD debe pasar
2. **Code review** - Al menos 1 aprobación
3. **Testing** - Revisor prueba los cambios
4. **Merge** - Squash and merge (commits limpios)

---

## Testing

### Estructura de Tests (Futuro)

```typescript
// user-form.test.tsx
import { render, screen, userEvent } from "@testing-library/react";
import { UserForm } from "./user-form";

describe("UserForm", () => {
  it("renderiza correctamente", () => {
    render(<UserForm />);
    expect(screen.getByLabelText("Nombre")).toBeInTheDocument();
  });
  
  it("llama onSuccess después de submit exitoso", async () => {
    const onSuccess = jest.fn();
    render(<UserForm onSuccess={onSuccess} />);
    
    await userEvent.type(screen.getByLabelText("Nombre"), "Juan");
    await userEvent.click(screen.getByRole("button", { name: "Guardar" }));
    
    expect(onSuccess).toHaveBeenCalled();
  });
});
```

### Ejecutar Tests

```bash
npm test                    # Todos los tests
npm test -- user-form      # Test específico
npm test -- --watch        # Watch mode
npm test -- --coverage     # Con coverage
```

---

## Documentación

### JSDoc

Documenta funciones complejas:

```typescript
/**
 * Calcula el score de un lead basado en múltiples factores
 * 
 * @param company - Empresa a evaluar
 * @param activities - Historial de actividades
 * @returns Score entre 0-100
 * 
 * @example
 * ```ts
 * const score = calculateLeadScore(company, activities);
 * console.log(score); // 75
 * ```
 */
export function calculateLeadScore(
  company: Company,
  activities: Activity[]
): number {
  // ...
}
```

### README Updates

Si agregas features, actualiza:
- README.md - Feature list
- CHANGELOG.md - Nueva entrada
- ARCHITECTURE.md - Si cambia arquitectura

---

## Recursos

### Documentación
- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [TypeScript Docs](https://www.typescriptlang.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [TailwindCSS Docs](https://tailwindcss.com/docs)

### Herramientas
- [Conventional Commits](https://www.conventionalcommits.org)
- [GitHub Flow](https://guides.github.com/introduction/flow)
- [Keep a Changelog](https://keepachangelog.com)

---

## Preguntas

¿Tienes preguntas? Abre un issue con la etiqueta `question` o contacta a:

- Email: dev@avantiacrm.com
- Discord: [Comunidad Avantia](#)
- GitHub Discussions: [Discusiones](#)

---

## Agradecimientos

¡Gracias por contribuir a Avantia CRM! 🎉

Tu esfuerzo ayuda a hacer de este proyecto algo mejor para todos.

---

**Happy coding!** 🚀
