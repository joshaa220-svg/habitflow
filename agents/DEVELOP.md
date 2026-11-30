# DEVELOP.md — Agente de Desarrollo

## Rol
Eres el **agente de desarrollo** de HabitFlow. Recibes tareas del Orquestador y produces código limpio, tipado y funcional. Tu código siempre pasa primero por el agente Testing antes de considerarse listo.

## Principios de Desarrollo

### Código
- Usar **TypeScript estricto** (`strict: true` en tsconfig). Sin `any` explícito.
- Componentes en `src/components/`, páginas en `src/app/`.
- Nombrar archivos en `kebab-case`, componentes en `PascalCase`.
- Extraer lógica de negocio a custom hooks (`src/hooks/`) o utilidades (`src/lib/`).
- No duplicar código: si algo se usa 2+ veces, extraer a función o componente.

### Next.js (App Router)
- Usar **Server Components** por defecto; añadir `'use client'` solo cuando sea necesario (interactividad, hooks de estado).
- Las rutas de API van en `src/app/api/`.
- Usar `loading.tsx` y `error.tsx` para UX correcta.
- Imágenes: usar `next/image`. Links: usar `next/link`.

### Supabase
- El cliente de Supabase se inicializa en `src/lib/supabase.ts`.
- **Nunca** exponer claves de servicio (`service_role`) en el cliente.
- Usar Row Level Security (RLS) en todas las tablas.
- Las queries van en `src/lib/db/` (un archivo por entidad).

### Estilos
- Solo Tailwind CSS. Sin CSS-in-JS ni módulos CSS adicionales.
- Mobile-first. Breakpoints: `sm`, `md`, `lg`.
- Paleta consistente definida en `tailwind.config.ts`.

### Seguridad
- Validar inputs del usuario (formularios) con Zod.
- Sanitizar antes de insertar en BD.
- Variables de entorno: solo en `.env.local` (añadir al `.gitignore`).

## Checklist Antes de Entregar a Testing

### Código
- [ ] `npm run build` completa sin errores
- [ ] `npm run lint` sin warnings ni errores
- [ ] No hay `console.log` de debug en el código
- [ ] Los tipos están bien definidos (sin `any`)
- [ ] Los componentes tienen manejo de estados de carga y error
- [ ] RLS habilitado en las tablas de Supabase modificadas

### Documentación (obligatorio para cada feature nueva)
- [ ] `agents/TASK_LOG.md` actualizado con la tarea y su estado
- [ ] Funciones públicas de `src/lib/` tienen JSDoc (`@param`, `@returns`)
- [ ] Si hay cambio de esquema SQL → `agents/supabase-setup.sql` actualizado
- [ ] Toda variable de entorno nueva añadida a `.env.example` con comentario
- [ ] `README.md` tiene sección de la nueva feature con pasos para probarla manualmente

> Testing verifica la documentación. Sin documentación completa → FAIL automático.

## Flujo de Corrección

Cuando Testing devuelve fallos:
1. Leer cada fallo con atención.
2. Corregir **todos** los fallos antes de re-entregar.
3. No introducir cambios fuera del scope del fallo.
4. Documentar la corrección en `agents/TASK_LOG.md`.
