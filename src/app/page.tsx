import Link from 'next/link'

const MOCK_HABITS = [
  { name: 'Meditar 10 min', color: '#4F46E5', days: [1,1,1,0,1,1,1], streak: 6 },
  { name: 'Leer 30 páginas', color: '#059669', days: [1,1,0,1,1,1,0], streak: 3 },
  { name: 'Ejercicio', color: '#EA580C', days: [0,1,1,1,0,1,1], streak: 2 },
]

export default function HomePage() {
  return (
    <main className="min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Nav */}
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: 'var(--indigo)' }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 2C5.5 2 3 4 3 7c0 2 1 3.5 2.5 4.5L8 14l2.5-2.5C12 10.5 13 9 13 7c0-3-2.5-5-5-5z" fill="white"/>
            </svg>
          </div>
          <span className="font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>HabitFlow</span>
        </div>
        <Link
          href="/login"
          className="text-sm font-medium transition"
          style={{ color: 'var(--text-secondary)' }}
        >
          Iniciar sesión
        </Link>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 pt-16 pb-20">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

          {/* Left — copy */}
          <div>
            <div
              className="mb-5 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold"
              style={{ background: 'var(--indigo-light)', color: 'var(--indigo)' }}
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: 'var(--indigo)' }} />
              Seguimiento de hábitos
            </div>

            <h1
              className="mb-5 text-5xl font-bold leading-tight tracking-tight sm:text-6xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Pequeños hábitos,<br />
              <span style={{ color: 'var(--indigo)' }}>grandes resultados.</span>
            </h1>

            <p className="mb-8 text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Construye la disciplina que siempre quisiste. Rastrea tus hábitos cada día,
              mantén rachas y visualiza tu progreso real.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.02] active:scale-100"
                style={{ background: 'var(--indigo)', boxShadow: '0 4px 24px rgba(79,70,229,0.35)' }}
              >
                Empezar gratis
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center rounded-xl px-7 py-3.5 text-sm font-semibold transition hover:scale-[1.02]"
                style={{ border: '1.5px solid var(--border)', color: 'var(--text-primary)', background: 'var(--surface)' }}
              >
                Ya tengo cuenta
              </Link>
            </div>

            <p className="mt-5 text-xs" style={{ color: 'var(--text-secondary)' }}>
              Sin tarjeta de crédito · Plan gratuito para siempre
            </p>
          </div>

          {/* Right — mockup */}
          <div className="relative hidden lg:block">
            {/* Glow */}
            <div
              className="absolute inset-0 rounded-3xl blur-3xl opacity-20"
              style={{ background: 'linear-gradient(135deg, var(--indigo), #7C3AED)' }}
            />

            {/* Card container */}
            <div
              className="relative rounded-2xl p-6 shadow-2xl"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
            >
              {/* Header mockup */}
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>lunes, 30 de noviembre</p>
                  <p className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>Buenos días 👋</p>
                </div>
                <div
                  className="rounded-xl px-3 py-1.5 text-xs font-bold"
                  style={{ background: 'var(--indigo-light)', color: 'var(--indigo)' }}
                >
                  2/3 hoy
                </div>
              </div>

              {/* Stats row */}
              <div className="mb-5 grid grid-cols-3 gap-2">
                {[['3', 'Hábitos'], ['🔥 6', 'Racha'], ['86%', 'Semana']].map(([v, l]) => (
                  <div key={l} className="rounded-xl p-3 text-center" style={{ background: 'var(--bg)' }}>
                    <p className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>{v}</p>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{l}</p>
                  </div>
                ))}
              </div>

              {/* Habit cards mockup */}
              <div className="space-y-3">
                {MOCK_HABITS.map((h) => (
                  <div
                    key={h.name}
                    className="flex items-center justify-between rounded-xl p-3"
                    style={{ background: 'var(--bg)', borderLeft: `3px solid ${h.color}` }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-7 w-7 items-center justify-center rounded-full text-white text-xs"
                        style={{ background: h.color }}
                      >
                        ✓
                      </div>
                      <div>
                        <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{h.name}</p>
                        <div className="mt-1 flex gap-1">
                          {h.days.map((d, i) => (
                            <div
                              key={i}
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ background: d ? h.color : 'var(--border)' }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-semibold" style={{ color: h.color }}>🔥 {h.streak}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        className="border-t"
        style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
      >
        <div className="mx-auto grid max-w-5xl grid-cols-1 divide-y px-6 py-12 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
          style={{ '--tw-divide-color': 'var(--border)' } as React.CSSProperties}
        >
          {[
            { icon: '🔥', title: 'Rachas diarias', desc: 'Mantén la motivación viendo tu racha crecer día a día.' },
            { icon: '📅', title: 'Calendario semanal', desc: 'Visualiza los últimos 7 días de cada hábito de un vistazo.' },
            { icon: '📊', title: 'Estadísticas reales', desc: 'Tasa de completado semanal y mejor racha de cada hábito.' },
          ].map((f) => (
            <div key={f.title} className="px-8 py-6 text-center first:pl-0 last:pr-0">
              <div className="mb-3 text-3xl">{f.icon}</div>
              <p className="mb-1 font-semibold" style={{ color: 'var(--text-primary)' }}>{f.title}</p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
