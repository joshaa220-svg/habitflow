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

export function HabitCard({ habit, completedDates, onUpdate }: HabitCardProps) {
  const [today, setToday] = useState('')
  useEffect(() => {
    setToday(new Date().toISOString().split('T')[0])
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

  return (
    <div
      className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm border border-gray-100"
      style={{ borderLeftColor: habit.color, borderLeftWidth: 4 }}
    >
      <div className="flex items-center gap-3">
        <button
          onClick={handleToggle}
          disabled={loading}
          aria-label={isCompletedToday ? 'Desmarcar hábito' : 'Marcar como completado'}
          className={`flex h-8 w-8 items-center justify-center rounded-full border-2 transition ${
            isCompletedToday
              ? 'border-green-500 bg-green-500 text-white'
              : 'border-gray-300 hover:border-indigo-500'
          } disabled:opacity-50`}
        >
          {isCompletedToday && (
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        <div>
          <p className="font-semibold text-gray-900">{habit.name}</p>
          {habit.description && (
            <p className="text-xs text-gray-500">{habit.description}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        {streak > 0 && (
          <span className="flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-600">
            🔥 {streak}
          </span>
        )}
        <button
          onClick={handleDelete}
          disabled={deleting}
          aria-label="Eliminar hábito"
          className="rounded-lg p-1.5 text-gray-400 transition hover:bg-red-50 hover:text-red-500 disabled:opacity-50"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  )
}
