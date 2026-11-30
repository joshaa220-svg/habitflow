'use client'

import { useState, useEffect } from 'react'
import type { Habit } from '@/types/database'
import { calculateStreak } from '@/lib/utils'
import { toggleHabitLog } from '@/lib/db/habit-logs'
import { deleteHabit } from '@/lib/db/habits'

interface HabitCardProps {
  habit: Habit
  completedDates: string[]
  onUpdate: () => void
}

/** Genera los últimos N días como strings YYYY-MM-DD */
function getLastDays(n: number): string[] {
  const days: string[] = []
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    days.push(d.toISOString().split('T')[0])
  }
  return days
}

const DAY_LABELS = ['L', 'M', 'X', 'J', 'V', 'S', 'D']

export function HabitCard({ habit, completedDates, onUpdate }: HabitCardProps) {
  const [today, setToday] = useState('')
  const [lastSevenDays, setLastSevenDays] = useState<string[]>([])

  useEffect(() => {
    const now = new Date()
    setToday(now.toISOString().split('T')[0])
    setLastSevenDays(getLastDays(7))
  }, [])

  const isCompletedToday = today ? completedDates.includes(today) : false
  const streak = calculateStreak(completedDates)
  const [loading, setLoading] = useState(false)
  const [deleting, setDeleting] = useState(false)

  async function handleToggle() {
    setLoading(true)
    try {
      await toggleHabitLog(habit.id, habit.user_id, today)
      onUpdate()
    } catch {
      // silent — UI stays consistent
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete() {
    if (!confirm(`¿Eliminar el hábito "${habit.name}"?`)) return
    setDeleting(true)
    try {
      await deleteHabit(habit.id)
      onUpdate()
    } catch {
      setDeleting(false)
    }
  }

  const dateSet = new Set(completedDates)

  return (
    <div
      className="rounded-2xl p-4 transition-shadow hover:shadow-md"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderLeft: `3px solid ${habit.color}`,
      }}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={handleToggle}
            disabled={loading || !today}
            aria-label={isCompletedToday ? `Desmarcar "${habit.name}"` : `Marcar "${habit.name}" como completado`}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition-all disabled:opacity-50"
            style={{
              borderColor: isCompletedToday ? habit.color : 'var(--border)',
              background: isCompletedToday ? habit.color : 'transparent',
              color: 'white',
            }}
          >
            {loading ? (
              <svg className="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
              </svg>
            ) : isCompletedToday ? (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            ) : null}
          </button>

          <div className="min-w-0">
            <p className="font-semibold leading-tight truncate" style={{ color: 'var(--text-primary)' }}>
              {habit.name}
            </p>
            {habit.description && (
              <p className="mt-0.5 text-xs truncate" style={{ color: 'var(--text-secondary)' }}>
                {habit.description}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {streak > 0 && (
            <span
              className="flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold"
              style={{ background: 'var(--orange-light)', color: 'var(--orange)' }}
            >
              🔥 {streak}
            </span>
          )}
          <button
            onClick={handleDelete}
            disabled={deleting}
            aria-label={`Eliminar hábito ${habit.name}`}
            className="rounded-lg p-1.5 transition-colors disabled:opacity-50"
            style={{ color: 'var(--text-secondary)' }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = '#DC2626'; (e.currentTarget as HTMLButtonElement).style.background = '#FEF2F2' }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-secondary)'; (e.currentTarget as HTMLButtonElement).style.background = 'transparent' }}
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Weekly dots */}
      {lastSevenDays.length > 0 && (
        <div className="mt-3 flex items-center gap-1.5 pl-11" aria-label="Progreso de los últimos 7 días">
          {lastSevenDays.map((day, i) => {
            const done = dateSet.has(day)
            const isToday = day === today
            const dow = new Date(day + 'T00:00:00').getDay()
            const label = DAY_LABELS[(dow + 6) % 7]
            return (
              <div key={day} className="flex flex-col items-center gap-1" title={day}>
                <div
                  className="h-2 w-2 rounded-full transition-all"
                  style={{
                    background: done ? habit.color : 'var(--border)',
                    transform: isToday ? 'scale(1.3)' : 'scale(1)',
                    outline: isToday ? `2px solid ${habit.color}` : 'none',
                    outlineOffset: '2px',
                    opacity: done ? 1 : 0.5,
                  }}
                />
                <span className="text-[9px] font-medium" style={{ color: isToday ? habit.color : 'var(--text-secondary)', opacity: 0.7 }}>
                  {label}
                </span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
