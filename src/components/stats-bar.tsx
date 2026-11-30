interface StatsBarProps {
  totalHabits: number
  completedToday: number
  bestStreak: number
  weekRate: number
}

export function StatsBar({ totalHabits, completedToday, bestStreak, weekRate }: StatsBarProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <StatCard label="Hábitos" value={totalHabits.toString()} emoji="📋" />
      <StatCard label="Hoy" value={`${completedToday}/${totalHabits}`} emoji="✅" />
      <StatCard label="Mejor racha" value={`${bestStreak}d`} emoji="🔥" />
      <StatCard label="Esta semana" value={`${weekRate}%`} emoji="📊" />
    </div>
  )
}

function StatCard({ label, value, emoji }: { label: string; value: string; emoji: string }) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm border border-gray-100 text-center">
      <div className="text-2xl">{emoji}</div>
      <div className="mt-1 text-xl font-bold text-gray-900">{value}</div>
      <div className="text-xs text-gray-500">{label}</div>
    </div>
  )
}
