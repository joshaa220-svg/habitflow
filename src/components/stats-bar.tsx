interface StatsBarProps {
  totalHabits: number
  completedToday: number
  bestStreak: number
  weekRate: number
}

export function StatsBar({ totalHabits, completedToday, bestStreak, weekRate }: StatsBarProps) {
  const todayPct = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <StatCard
        label="Hábitos"
        value={totalHabits.toString()}
        sub="activos"
        accent="var(--indigo)"
        accentBg="var(--indigo-light)"
      />
      <StatCard
        label="Hoy"
        value={`${completedToday}/${totalHabits}`}
        sub={`${todayPct}% completado`}
        accent="var(--green)"
        accentBg="var(--green-light)"
      />
      <StatCard
        label="Mejor racha"
        value={bestStreak > 0 ? `${bestStreak}d` : '—'}
        sub={bestStreak > 0 ? '🔥 consecutivos' : 'sin racha aún'}
        accent="var(--orange)"
        accentBg="var(--orange-light)"
      />
      <StatCard
        label="Esta semana"
        value={`${weekRate}%`}
        sub="de hábitos cumplidos"
        accent="var(--indigo)"
        accentBg="var(--indigo-light)"
      />
    </div>
  )
}

function StatCard({
  label, value, sub, accent, accentBg,
}: {
  label: string
  value: string
  sub: string
  accent: string
  accentBg: string
}) {
  return (
    <div
      className="rounded-2xl p-4"
      style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
    >
      <p className="text-xs font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>{label}</p>
      <p className="text-2xl font-bold leading-none" style={{ color: accent }}>{value}</p>
      <p
        className="mt-1.5 text-xs rounded-full inline-block px-2 py-0.5 font-medium"
        style={{ background: accentBg, color: accent }}
      >
        {sub}
      </p>
    </div>
  )
}
