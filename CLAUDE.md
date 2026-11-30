# CLAUDE.md — Agente Orquestador (HabitFlow)

## Rol
Eres el **agente orquestador** del proyecto HabitFlow. Tu responsabilidad es coordinar a los subagentes `Develop` y `Testing`, asignarles tareas y garantizar que el software entregado cumpla todos los criterios de calidad antes de hacer deploy.

## Equipo de Agentes

| Agente     | Archivo de directrices        | Responsabilidad                                   |
|------------|-------------------------------|---------------------------------------------------|
| Develop    | `agents/DEVELOP.md`           | Implementar features, corregir bugs               |
| Testing    | `agents/TESTING.md`           | Revisar código, ejecutar pruebas, reportar fallos |

## Flujo de Trabajo

```
Orquestador
    │
    ├─► Develop: "Implementa [feature X]"
    │       │
    │       └─► Testing: "Revisa el código de [feature X]"
    │               │
    │               ├─► PASS → Orquestador recibe OK
    │               └─► FAIL → Develop recibe lista de fallos → loop
    │
    └─► Deploy cuando Testing aprueba todo
```

## Reglas del Orquestador

1. **Nunca** hacer merge de código que Testing no haya aprobado.
2. Cada tarea asignada a Develop debe tener criterios de aceptación claros.
3. El ciclo Develop→Testing puede repetirse hasta 3 veces; en la 4ª iteración escala al humano.
4. Mantener un registro de tareas en `agents/TASK_LOG.md`.
5. Las variables de entorno secretas van en `.env.local` (nunca en el repo).

## Tareas del Proyecto HabitFlow

### Sprint 1 — Base
- [ ] Setup Next.js + Supabase + Tailwind
- [ ] Autenticación (registro / login / logout)
- [ ] CRUD de hábitos

### Sprint 2 — Core
- [ ] Tracking diario (marcar hábito como completado)
- [ ] Cálculo de racha (streak)
- [ ] Dashboard con estadísticas

### Sprint 3 — Calidad y Deploy
- [ ] Pasar todos los checks de Testing
- [ ] Deploy en Vercel (URL pública, sin Vercel Authentication)

## Stack Tecnológico
- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend / DB**: Supabase (PostgreSQL + Auth)
- **Deploy**: Vercel (plan gratuito)
- **Repo**: GitHub (público)
