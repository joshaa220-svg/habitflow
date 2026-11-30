/**
 * Calcula la racha actual (días consecutivos completados hasta hoy).
 * @param completedDates - Array de fechas en formato 'YYYY-MM-DD'
 */
export function calculateStreak(completedDates: string[]): number {
  if (completedDates.length === 0) return 0

  const sorted = [...completedDates].sort((a, b) => (a > b ? -1 : 1))
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  let streak = 0
  let checkDate = new Date(today)

  for (const dateStr of sorted) {
    const date = new Date(dateStr + 'T00:00:00')
    const diff = Math.round(
      (checkDate.getTime() - date.getTime()) / (1000 * 60 * 60 * 24)
    )

    if (diff === 0) {
      streak++
      checkDate.setDate(checkDate.getDate() - 1)
    } else if (diff === 1) {
      streak++
      checkDate = new Date(date)
      checkDate.setDate(checkDate.getDate() - 1)
    } else {
      break
    }
  }

  return streak
}

/**
 * Calcula el porcentaje de completado en los últimos N días.
 */
export function calculateCompletionRate(
  completedDates: string[],
  days: number = 7
): number {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const dateSet = new Set(completedDates)
  let count = 0

  for (let i = 0; i < days; i++) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    const key = d.toISOString().split('T')[0]
    if (dateSet.has(key)) count++
  }

  return Math.round((count / days) * 100)
}

export function getTodayString(): string {
  return new Date().toISOString().split('T')[0]
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('es-ES', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })
}
