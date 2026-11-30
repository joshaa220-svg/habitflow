import { createClient } from '@/lib/supabase'
import type { Habit, HabitInsert } from '@/types/database'

/**
 * Obtiene todos los hábitos de un usuario ordenados por fecha de creación.
 * @param userId - UUID del usuario autenticado
 * @returns Array de hábitos del usuario
 */
export async function getHabits(userId: string): Promise<Habit[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('habits')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)
  return (data ?? []) as Habit[]
}

/**
 * Crea un nuevo hábito para el usuario.
 * @param habit - Datos del hábito a crear
 * @returns El hábito creado con su ID generado
 */
export async function createHabit(habit: HabitInsert): Promise<Habit> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('habits')
    .insert(habit as unknown as Record<string, unknown>)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data as Habit
}

/**
 * Actualiza los campos de un hábito existente.
 * @param id - UUID del hábito
 * @param updates - Campos a actualizar
 * @returns El hábito actualizado
 */
export async function updateHabit(
  id: string,
  updates: { name?: string; description?: string; color?: string }
): Promise<Habit> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('habits')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data as Habit
}

/**
 * Elimina un hábito y todos sus registros asociados (cascade en DB).
 * @param id - UUID del hábito a eliminar
 */
export async function deleteHabit(id: string): Promise<void> {
  const supabase = createClient()
  const { error } = await supabase.from('habits').delete().eq('id', id)
  if (error) throw new Error(error.message)
}
