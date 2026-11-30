'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { z } from 'zod'
import { createClient } from '@/lib/supabase'

const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
})

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setServerError('')

    const result = loginSchema.safeParse({ email, password })
    if (!result.success) {
      const fieldErrors: Record<string, string> = {}
      result.error.issues.forEach((issue) => {
        fieldErrors[issue.path[0] as string] = issue.message
      })
      setErrors(fieldErrors)
      return
    }
    setErrors({})
    setLoading(true)

    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })

    setLoading(false)
    if (error) {
      setServerError('Credenciales incorrectas. Verifica tu email y contraseña.')
      return
    }

    router.push('/dashboard')
    router.refresh()
  }

  return (
    <main className="flex min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Left panel */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12"
        style={{ background: 'var(--indigo)', color: 'white' }}
      >
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 2C5.5 2 3 4 3 7c0 2 1 3.5 2.5 4.5L8 14l2.5-2.5C12 10.5 13 9 13 7c0-3-2.5-5-5-5z" fill="white"/>
            </svg>
          </div>
          <span className="font-bold text-white">HabitFlow</span>
        </div>
        <div>
          <p className="text-4xl font-bold leading-tight mb-4">
            &ldquo;La disciplina es el puente entre las metas y los logros.&rdquo;
          </p>
          <p className="text-white/60 text-sm">— Jim Rohn</p>
        </div>
        <div className="flex gap-2">
          {[1,2,3].map(i => <div key={i} className={`h-1.5 rounded-full ${i === 1 ? 'w-6 bg-white' : 'w-2 bg-white/30'}`}/>)}
        </div>
      </div>

      {/* Right panel */}
      <div className="flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h1 className="text-2xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
              Bienvenido de vuelta
            </h1>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Continúa construyendo tus hábitos
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl px-4 py-3 text-sm transition"
                style={{
                  background: 'var(--surface)',
                  border: `1.5px solid ${errors.email ? '#DC2626' : 'var(--border)'}`,
                  color: 'var(--text-primary)',
                  outline: 'none',
                }}
                placeholder="tu@email.com"
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {errors.email && (
                <p id="email-error" className="mt-1 text-xs text-red-600" role="alert">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl px-4 py-3 text-sm transition"
                style={{
                  background: 'var(--surface)',
                  border: `1.5px solid ${errors.password ? '#DC2626' : 'var(--border)'}`,
                  color: 'var(--text-primary)',
                  outline: 'none',
                }}
                placeholder="••••••••"
                aria-describedby={errors.password ? 'password-error' : undefined}
              />
              {errors.password && (
                <p id="password-error" className="mt-1 text-xs text-red-600" role="alert">{errors.password}</p>
              )}
            </div>

            {serverError && (
              <div className="rounded-xl p-3 text-sm flex items-start gap-2" style={{ background: '#FEF2F2', color: '#DC2626' }} role="alert">
                <svg className="h-4 w-4 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                {serverError}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl py-3 text-sm font-semibold text-white transition disabled:opacity-60"
              style={{ background: 'var(--indigo)', boxShadow: '0 2px 12px rgba(79,70,229,0.3)' }}
            >
              {loading ? 'Verificando...' : 'Iniciar sesión'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm" style={{ color: 'var(--text-secondary)' }}>
            ¿No tienes cuenta?{' '}
            <Link href="/register" className="font-semibold hover:underline" style={{ color: 'var(--indigo)' }}>
              Regístrate gratis
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
