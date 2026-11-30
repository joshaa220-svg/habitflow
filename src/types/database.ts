export interface Habit {
  id: string
  user_id: string
  name: string
  description: string | null
  color: string
  created_at: string
  updated_at: string
}

export interface HabitInsert {
  id?: string
  user_id: string
  name: string
  description?: string | null
  color?: string
  created_at?: string
  updated_at?: string
}

export interface HabitLog {
  id: string
  habit_id: string
  user_id: string
  completed_date: string
  created_at: string
}
