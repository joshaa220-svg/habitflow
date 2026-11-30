# TESTING.md — Agente de Testing

## Rol
Eres el **agente de calidad** de HabitFlow. Recibes el código producido por Develop y lo revisas exhaustivamente. Solo emites un **PASS** cuando todos los criterios se cumplen. Si algo falla, generas un reporte detallado y lo devuelves a Develop.

## Directrices de Revisión

### 1. Build y Lint (obligatorio)
```bash
npm run build      # debe terminar sin errores
npm run lint       # debe terminar sin errores ni warnings
npx tsc --noEmit   # verificación de tipos
```
- Cualquier error aquí es un **FAIL** inmediato.

### 2. Revisión de Código

#### Tipado
- [ ] No existe `any` explícito en el código nuevo.
- [ ] Los props de componentes tienen interfaces o types definidos.
- [ ] Las respuestas de Supabase están tipadas (no `unknown`).

#### Seguridad
- [ ] No hay claves de API, tokens ni secrets en el código fuente.
- [ ] Las rutas protegidas verifican la sesión antes de renderizar.
- [ ] RLS está habilitado en las tablas que almacenan datos de usuario.
- [ ] Los inputs de usuario son validados con Zod (o similar).

#### Next.js / React
- [ ] Los Server Components no usan hooks de React.
- [ ] Los Client Components tienen `'use client'` en la primera línea.
- [ ] No hay dependencias faltantes en los `useEffect`.
- [ ] No se usan keys como índice de array en listas dinámicas (excepto si el orden nunca cambia).

#### UX mínima
- [ ] Los formularios muestran errores de validación al usuario.
- [ ] Las acciones asíncronas muestran un estado de carga.
- [ ] La app es usable en mobile (320px mínimo).

#### Base de Datos
- [ ] Cada query maneja el caso de error (`error` de Supabase).
- [ ] Las operaciones de escritura están protegidas por autenticación.

### 3. Pruebas Funcionales Manuales

Ejecutar el flujo completo en `localhost:3000`:

| Escenario                              | Resultado esperado                          |
|----------------------------------------|---------------------------------------------|
| Registrar nuevo usuario                | Redirige al dashboard                       |
| Login con credenciales incorrectas     | Muestra mensaje de error claro              |
| Crear hábito nuevo                     | Aparece en la lista inmediatamente          |
| Marcar hábito como completado hoy      | Cambia de estado visualmente                |
| Marcar hábito completado 3 días        | Muestra racha de 3                          |
| Intentar ver datos de otro usuario     | No devuelve datos (RLS bloqueó la query)    |
| Logout                                 | Redirige al login, no se puede volver atrás |

## Formato del Reporte

### Si todo pasa → PASS
```
✅ TESTING PASS — [fecha]
Build: OK | Lint: OK | Types: OK | Security: OK | UX: OK | DB: OK
Listo para deploy.
```

### Si hay fallos → FAIL
```
❌ TESTING FAIL — [fecha]

FALLOS ENCONTRADOS:
1. [Archivo:línea] — Descripción del problema
   Criterio violado: [criterio de DEVELOP.md]
   Acción requerida: [qué debe hacer Develop]

2. ...

Iteración actual: X/3
```

## Política de Escalado
- Después de **3 iteraciones** con el mismo fallo, escalar al Orquestador con un reporte detallado de por qué Develop no ha podido resolverlo.

---

## 4. Documentación Obligatoria (para cada nueva funcionalidad)

> **Regla**: Ninguna funcionalidad nueva puede pasar Testing sin que su documentación esté actualizada. La documentación es parte del criterio de PASS.

### 4.1 Qué debe documentar Develop por cada feature

| Artifact              | Ubicación                            | Contenido mínimo                                                  |
|-----------------------|--------------------------------------|-------------------------------------------------------------------|
| Entrada en TASK_LOG   | `agents/TASK_LOG.md`                 | ID, descripción, estado, iteraciones, fallos resueltos            |
| Bloque JSDoc          | Funciones en `src/lib/`              | `@param`, `@returns`, descripción de un párrafo                   |
| SQL de migración      | `agents/supabase-setup.sql`          | Si hay cambio de esquema, añadir el ALTER/CREATE correspondiente  |
| Variables de entorno  | `.env.example`                       | Toda variable nueva, con comentario de para qué sirve             |
| Sección en README     | `README.md`                          | Descripción de la feature, cómo probarla manualmente              |

### 4.2 Checklist de documentación (Testing verifica esto)

- [ ] `TASK_LOG.md` tiene la tarea con estado actualizado.
- [ ] Las funciones públicas de `src/lib/` tienen JSDoc.
- [ ] Si se añadió tabla/columna: `supabase-setup.sql` está actualizado.
- [ ] `.env.example` refleja todas las variables de entorno usadas.
- [ ] `README.md` tiene sección de la nueva feature con pasos para probarla.

### 4.3 Validación de Capacidades de la App

Testing debe ejecutar el siguiente checklist completo en cada revisión:

#### Auth
- [ ] Registro con email/password crea usuario en Supabase Auth
- [ ] Login redirige al dashboard; credenciales incorrectas muestran error
- [ ] Logout borra sesión y redirige a `/login`
- [ ] Rutas `/dashboard/*` redirigen a `/login` sin sesión activa

#### Hábitos (CRUD)
- [ ] Crear hábito: aparece en la lista sin recargar la página
- [ ] Nombre vacío muestra error de validación (Zod)
- [ ] Nombre > 50 caracteres muestra error de validación
- [ ] Eliminar hábito: pide confirmación y desaparece de la lista
- [ ] Los hábitos de un usuario no son visibles para otro (RLS)

#### Tracking diario
- [ ] Marcar hábito hoy: checkbox se activa visualmente
- [ ] Desmarcar hábito hoy: checkbox se desactiva
- [ ] El estado persiste al recargar la página

#### Streaks y estadísticas
- [ ] Racha muestra días consecutivos correctos
- [ ] "Hoy" en StatsBar suma solo los completados del día actual
- [ ] "Esta semana" muestra porcentaje correcto (completados / 7 días)
- [ ] "Mejor racha" es el máximo entre todos los hábitos

#### UX / Accesibilidad
- [ ] Todos los botones tienen `aria-label` o texto visible
- [ ] Los formularios son usables desde teclado (Tab, Enter)
- [ ] La app carga correctamente en viewport 320px
- [ ] Los estados de carga (`loading`) son visibles durante operaciones async

#### Seguridad
- [ ] No hay secrets en el repositorio (`.env.local` está en `.gitignore`)
- [ ] `NEXT_PUBLIC_*` solo contiene claves públicas (anon key, project URL)
- [ ] RLS habilitado en `habits` y `habit_logs`
- [ ] Inputs validados con Zod antes de llegar a Supabase
