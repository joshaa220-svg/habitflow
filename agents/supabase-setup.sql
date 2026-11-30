-- ============================================================
-- HabitFlow — Supabase Database Setup
-- Ejecuta este SQL en Supabase > SQL Editor
-- ============================================================

-- 1. Tabla de hábitos
CREATE TABLE IF NOT EXISTS habits (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  description TEXT,
  color       TEXT NOT NULL DEFAULT '#6366f1',
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Tabla de registros diarios
CREATE TABLE IF NOT EXISTS habit_logs (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  habit_id       UUID NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
  user_id        UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  completed_date DATE NOT NULL,
  created_at     TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(habit_id, completed_date)
);

-- 3. Row Level Security — habits
ALTER TABLE habits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users see own habits"
  ON habits FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users insert own habits"
  ON habits FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users update own habits"
  ON habits FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users delete own habits"
  ON habits FOR DELETE USING (auth.uid() = user_id);

-- 4. Row Level Security — habit_logs
ALTER TABLE habit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users see own logs"
  ON habit_logs FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users insert own logs"
  ON habit_logs FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users delete own logs"
  ON habit_logs FOR DELETE USING (auth.uid() = user_id);

-- 5. Índices para rendimiento
CREATE INDEX IF NOT EXISTS idx_habits_user_id ON habits(user_id);
CREATE INDEX IF NOT EXISTS idx_habit_logs_habit_id ON habit_logs(habit_id);
CREATE INDEX IF NOT EXISTS idx_habit_logs_user_date ON habit_logs(user_id, completed_date);
