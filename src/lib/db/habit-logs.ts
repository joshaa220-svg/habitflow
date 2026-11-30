import { createClient } from '@/lib/supabase'

interface HabitLogRecord {
  id: string
  habit_id: string
  completed_date: string
}

/**
 * Obtiene las fechas completadas de un hábito específico.
 * @param habitId - UUID del hábito
 * @returns Array de fechas en formato 'YYYY-MM-DD'
 */
export async function getHabitLogs(habitId: string): Promise<string[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('habit_logs')
    .select('completed_date')
    .eq('habit_id', habitId)
    .order('completed_date', { ascending: false })

  if (error) throw new Error(error.message)
  return ((data ?? []) as Array<{ completed_date: string }>).map(
    (r) => r.completed_date
  )
}

/**
 * Obtiene todos los registros de hábitos completados de un usuario.
 * @param userId - UUID del usuario autenticado
 * @returns Array de {habit_id, completed_date}
 */
export async function getAllLogsForUser(
  userId: string
): Promise<Array<{ habit_id: string; completed_date: string }>> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('habit_logs')
    .select('habit_id, completed_date')
    .eq('user_id', userId)

  if (error) throw new Error(error.message)
  return (data ?? []) as Array<{ habit_id: string; completed_date: string }>
}

/**
 * Alterna el estado completado de un hábito en una fecha dada.
 * Si ya existe un log para esa fecha, lo elimina. Si no, lo crea.
 * @param habitId - UUID del hábito
 * @param userId - UUID del usuario
 * @param date - Fecha en formato 'YYYY-MM-DD'
 * @returns true si se marcó como completado, false si se desmarcó
 */
export async function toggleHabitLog(
  habitId: string,
  userId: string,
  date: string
): Promise<boolean> {
  const supabase = createClient()

  const { data: existing } = await supabase
    .from('habit_logs')
    .select('id')
    .eq('habit_id', habitId)
    .eq('user_id', userId)
    .eq('completed_date', date)
    .maybeSingle()

  const existingRecord = existing as HabitLogRecord | null

  if (existingRecord) {
    const { error } = await supabase
      .from('habit_logs')
      .delete()
      .eq('id', existingRecord.id)
    if (error) throw new Error(error.message)
    return false
  } else {
    const { error } = await supabase.from('habit_logs').insert({
      habit_id: habitId,
      user_id: userId,
      completed_date: date,
    } as Record<string, unknown>)
    if (error) throw new Error(error.message)
    return true
  }
}
