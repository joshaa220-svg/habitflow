import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50 p-6">
      <div className="max-w-lg text-center">
        <div className="mb-6 text-6xl">🌱</div>
        <h1 className="mb-4 text-5xl font-bold text-indigo-700">HabitFlow</h1>
        <p className="mb-8 text-lg text-gray-600">
          Construye hábitos poderosos, un día a la vez. Rastrea tu progreso,
          mantén tu racha y conviértete en la mejor versión de ti mismo.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/register"
            className="rounded-xl bg-indigo-600 px-8 py-3 font-semibold text-white shadow-lg transition hover:bg-indigo-700"
          >
            Empezar gratis
          </Link>
          <Link
            href="/login"
            className="rounded-xl border-2 border-indigo-600 px-8 py-3 font-semibold text-indigo-600 transition hover:bg-indigo-50"
          >
            Iniciar sesión
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-2xl">🔥</div>
            <p className="mt-1 text-sm font-medium text-gray-700">Rachas diarias</p>
          </div>
          <div>
            <div className="text-2xl">📊</div>
            <p className="mt-1 text-sm font-medium text-gray-700">Estadísticas</p>
          </div>
          <div>
            <div className="text-2xl">✅</div>
            <p className="mt-1 text-sm font-medium text-gray-700">Seguimiento fácil</p>
          </div>
        </div>
      </div>
    </main>
  )
}
