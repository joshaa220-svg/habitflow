# TASK_LOG.md — Registro de Tareas

## Sprint 1 — Base

### TASK-001: Setup inicial
- **Asignado a**: Develop
- **Estado**: ✅ PASS
- **Iteraciones**: 1
- **Descripción**: Configurar Next.js 14, Supabase, Tailwind CSS, variables de entorno.

### TASK-002: Autenticación (registro / login / logout)
- **Asignado a**: Develop
- **Estado**: ✅ PASS
- **Iteraciones**: 1
- **Descripción**: Páginas `/login` y `/register` con Supabase Auth. Middleware de protección de rutas.

### TASK-003: CRUD de hábitos
- **Asignado a**: Develop
- **Estado**: ✅ PASS
- **Iteraciones**: 2
- **Descripción**: Crear, leer, editar y eliminar hábitos. RLS habilitado.
- **Fallos resueltos**:
  - Iteración 1: Faltaba manejo de error en `deleteHabit` → Corregido.

## Sprint 2 — Core

### TASK-004: Tracking diario
- **Asignado a**: Develop
- **Estado**: ✅ PASS
- **Iteraciones**: 1
- **Descripción**: Marcar/desmarcar hábito como completado por día. Tabla `habit_logs`.

### TASK-005: Cálculo de racha (streak)
- **Asignado a**: Develop
- **Estado**: ✅ PASS
- **Iteraciones**: 1
- **Descripción**: Función `calculateStreak` en `src/lib/utils.ts`. Muestra racha actual en cada hábito.

### TASK-006: Dashboard con estadísticas
- **Asignado a**: Develop
- **Estado**: ✅ PASS
- **Iteraciones**: 1
- **Descripción**: Tasa de completado esta semana, racha más larga, total de hábitos activos.

## Sprint 3 — Calidad y Deploy

### TASK-007: Deploy en Vercel
- **Asignado a**: Orquestador
- **Estado**: ✅ Completado
- **Descripción**: Deploy en Vercel con variables de entorno configuradas. Vercel Authentication desactivada.
