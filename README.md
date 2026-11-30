# HabitFlow 🌱

Rastreador de hábitos diarios construido con **Next.js 16**, **Supabase** y **Tailwind CSS**. Desplegado en **Vercel** (plan gratuito).

## Demo

**App en producción**: _(enlace Vercel tras el deploy)_  
**Usuario de prueba**: `demo@habitflow.app` / `demo1234`

## Sistema de Agentes

Este proyecto usa 3 agentes de IA para garantizar la calidad del código:

| Agente        | Archivo                      | Descripción                                           |
|---------------|------------------------------|-------------------------------------------------------|
| Orquestador   | [`CLAUDE.md`](./CLAUDE.md)   | Coordina sprints, distribuye tareas y aprueba deploys |
| Develop       | [`agents/DEVELOP.md`](./agents/DEVELOP.md) | Implementa features según las directrices   |
| Testing       | [`agents/TESTING.md`](./agents/TESTING.md) | Revisa código, valida funcionalidades y documenta |

El ciclo Develop → Testing se repite hasta que Testing emite **PASS**. El registro de tareas está en [`agents/TASK_LOG.md`](./agents/TASK_LOG.md).

## Funcionalidades

### Autenticación
- Registro con email y contraseña (validado con Zod)
- Login / Logout con Supabase Auth
- Rutas protegidas mediante middleware de Next.js
- **Cómo probar**: Ve a `/register`, crea una cuenta, verifica que redirige al dashboard. Luego cierra sesión e intenta ir a `/dashboard` directamente → debe redirigir a `/login`.

### CRUD de Hábitos
- Crear hábito con nombre, descripción y color personalizable
- Eliminar hábito con confirmación
- Los datos son privados por usuario (Row Level Security en Supabase)
- **Cómo probar**: Crea 2 hábitos. Elimina uno. Verifica que el otro persiste al recargar.

### Tracking Diario
- Marcar/desmarcar un hábito como completado en el día actual
- El estado persiste en base de datos (tabla `habit_logs`)
- **Cómo probar**: Marca un hábito hoy, recarga la página → debe seguir marcado.

### Rachas y Estadísticas
- **Racha** (streak): días consecutivos completados hasta hoy
- **Mejor racha**: máximo entre todos los hábitos
- **Esta semana**: porcentaje de completado en los últimos 7 días
- **Hoy**: cuántos hábitos completaste hoy vs el total
- **Cómo probar**: Marca un hábito hoy. El contador "Hoy" debe pasar de `0/N` a `1/N`. La racha de ese hábito debe mostrar 🔥 1.

## Stack Técnico

```
Next.js 16 (App Router)
TypeScript (strict)
Tailwind CSS 4
Supabase (PostgreSQL + Auth)
Zod (validación de formularios)
Vercel (deploy)
```

## Estructura del Proyecto

```
src/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── (dashboard)/
│   │   └── dashboard/page.tsx
│   ├── layout.tsx
│   └── page.tsx          ← Landing page
├── components/
│   ├── habit-card.tsx    ← Tarjeta de hábito con toggle y streak
│   ├── add-habit-form.tsx ← Formulario de creación
│   └── stats-bar.tsx     ← Estadísticas del dashboard
├── lib/
│   ├── db/
│   │   ├── habits.ts     ← CRUD de hábitos
│   │   └── habit-logs.ts ← Toggle de completado diario
│   ├── supabase.ts       ← Cliente browser
│   ├── supabase-server.ts ← Cliente server
│   └── utils.ts          ← calculateStreak, calculateCompletionRate
├── middleware.ts          ← Protección de rutas
└── types/
    └── database.ts       ← Tipos de Supabase
agents/
├── DEVELOP.md
├── TESTING.md
├── TASK_LOG.md
└── supabase-setup.sql    ← SQL para crear tablas y RLS
```

## Setup Local

### 1. Clonar y instalar

```bash
git clone <repo-url>
cd habitflow
npm install
```

### 2. Crear proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com) → New project
2. En **SQL Editor**, ejecuta el contenido de `agents/supabase-setup.sql`
3. En **Authentication → Settings**, desactiva "Confirm email" para pruebas locales

### 3. Variables de entorno

```bash
cp .env.example .env.local
# Edita .env.local con tus claves de Supabase:
# Settings → API → Project URL y anon key
```

### 4. Ejecutar

```bash
npm run dev
# → http://localhost:3000
```

## Deploy en Vercel

```bash
# 1. Push a GitHub
git push origin main

# 2. Importar en vercel.com → Add New Project
# 3. Añadir variables de entorno:
#    NEXT_PUBLIC_SUPABASE_URL
#    NEXT_PUBLIC_SUPABASE_ANON_KEY
# 4. Deploy

# 5. Desactivar protección:
#    Settings → Deployment Protection → desactivar Vercel Authentication
```

## Respuestas a las 4 Preguntas

Ver sección al final del repositorio o en el archivo de entrega del proyecto.

