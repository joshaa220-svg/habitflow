'use client'

import { useEffect, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import { getHabits } from '@/lib/db/habits'
import { getAllLogsForUser } from '@/lib/db/habit-logs'
import { HabitCard } from '@/components/habit-card'
import { AddHabitForm } from '@/components/add-habit-form'
import { StatsBar } from '@/components/stats-bar'
import { calculateStreak, calculateCompletionRate } from '@/lib/utils'
import type { Habit } from '@/types/database'

export default function DashboardPage() {
  const router = useRouter()
  const [userId, setUserId] = useState<string | null>(null)
  const [email, setEmail] = useState('')
  const [habits, setHabits] = useState<Habit[]>([])
  const [logsByHabit, setLogsByHabit] = useState<Record<string, string[]>>({})
  const [loading, setLoading] = useState(true)
  const [today, setToday] = useState('')
  const [dateLabel, setDateLabel] = useState('')

  useEffect(() => {
    const now = new Date()
    setToday(now.toISOString().split('T')[0])
    setDateLabel(now.toLocaleDateString('es-ES', {
      weekday: 'long', day: 'numeric', month: 'long',
    }))
  }, [])

  const loadData = useCallback(async (uid: string) => {
    try {
      const [fetchedHabits, allLogs] = await Promise.all([
        getHabits(uid),
        getAllLogsForUser(uid),
      ])
      setHabits(fetchedHabits)

      const grouped: Record<string, string[]> = {}
      for (const log of allLogs) {
        if (!grouped[log.habit_id]) grouped[log.habit_id] = []
        grouped[log.habit_id].push(log.completed_date)
      }
      setLogsByHabit(grouped)
    } catch {
      // keep existing data on error
    }
  }, [])

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        router.push('/login')
        return
      }
      setUserId(data.user.id)
      setEmail(data.user.email ?? '')
      loadData(data.user.id).finally(() => setLoading(false))
    })
  }, [router, loadData])

  async function handleLogout() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  const completedToday = today
    ? habits.filter((h) => logsByHabit[h.id]?.includes(today)).length
    : 0

  const bestStreak = habits.reduce((max, h) => {
    const s = calculateStreak(logsByHabit[h.id] ?? [])
    return s > max ? s : max
  }, 0)

  const weekRate =
    habits.length > 0
      ? Math.round(
          habits.reduce(
            (sum, h) => sum + calculateCompletionRate(logsByHabit[h.id] ?? []),
            0
          ) / habits.length
        )
      : 0

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center text-gray-500">
          <div className="mb-2 text-3xl">🌱</div>
          <p>Cargando tu progreso...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌱</span>
            <span className="font-bold text-indigo-700">HabitFlow</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-gray-500 sm:block">{email}</span>
            <button
              onClick={handleLogout}
              className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              Salir
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-2xl space-y-6 px-4 py-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {completedToday === habits.length && habits.length > 0
              ? '¡Día completado! 🎉'
              : 'Buenos días 👋'}
          </h1>
          <p className="text-sm text-gray-500">{dateLabel}</p>
        </div>

        <StatsBar
          totalHabits={habits.length}
          completedToday={completedToday}
          bestStreak={bestStreak}
          weekRate={weekRate}
        />

        <div className="space-y-3">
          <h2 className="font-semibold text-gray-700">Mis hábitos</h2>

          {habits.length === 0 && (
            <div className="rounded-2xl bg-white p-6 text-center text-gray-400 shadow-sm">
              <div className="mb-2 text-3xl">✨</div>
              <p className="text-sm">Crea tu primer hábito para empezar</p>
            </div>
          )}

          {habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              completedDates={logsByHabit[habit.id] ?? []}
              onUpdate={() => userId && loadData(userId)}
            />
          ))}

          {userId && (
            <AddHabitForm
              userId={userId}
              onAdd={() => userId && loadData(userId)}
            />
          )}
        </div>
      </main>
    </div>
  )
}
