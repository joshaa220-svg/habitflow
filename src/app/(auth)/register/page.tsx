'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { z } from 'zod'
import { createClient } from '@/lib/supabase'

const registerSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
  confirm: z.string(),
}).refine((d) => d.password === d.confirm, {
  message: 'Las contraseñas no coinciden',
  path: ['confirm'],
})

export default function RegisterPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setServerError('')

    const result = registerSchema.safeParse({ email, password, confirm })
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
    const { error } = await supabase.auth.signUp({ email, password })

    setLoading(false)
    if (error) {
      setServerError(error.message)
      return
    }

    router.push('/dashboard')
    router.refresh()
  }

  const inputStyle = (hasError: boolean) => ({
    background: 'var(--surface)',
    border: `1.5px solid ${hasError ? '#DC2626' : 'var(--border)'}`,
    color: 'var(--text-primary)',
    outline: 'none',
  })

  return (
    <main className="flex min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Left panel */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12"
        style={{ background: '#1A1730', color: 'white' }}
      >
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: 'var(--indigo)' }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 2C5.5 2 3 4 3 7c0 2 1 3.5 2.5 4.5L8 14l2.5-2.5C12 10.5 13 9 13 7c0-3-2.5-5-5-5z" fill="white"/>
            </svg>
          </div>
          <span className="font-bold text-white">HabitFlow</span>
        </div>
        <div>
          <div className="mb-6 space-y-3">
            {['Rachas diarias que te motivan', 'Calendario semanal visual', 'Estadísticas de progreso real'].map(item => (
              <div key={item} className="flex items-center gap-3">
                <div className="flex h-5 w-5 items-center justify-center rounded-full" style={{ background: 'var(--indigo)' }}>
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="white">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                <span className="text-sm text-white/80">{item}</span>
              </div>
            ))}
          </div>
          <p className="text-2xl font-bold leading-snug text-white">
            Comienza hoy.<br />
            <span className="text-white/50">Tu yo del futuro te lo agradecerá.</span>
          </p>
        </div>
        <p className="text-xs text-white/30">Gratis para siempre · Sin tarjeta de crédito</p>
      </div>

      {/* Right panel */}
      <div className="flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h1 className="text-2xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
              Crea tu cuenta
            </h1>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Empieza a construir mejores hábitos hoy
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {(['email', 'password', 'confirm'] as const).map((field) => (
              <div key={field}>
                <label
                  htmlFor={field}
                  className="block text-xs font-semibold uppercase tracking-wide mb-1.5"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {field === 'email' ? 'Email' : field === 'password' ? 'Contraseña' : 'Confirmar contraseña'}
                </label>
                <input
                  id={field}
                  type={field === 'email' ? 'email' : 'password'}
                  value={field === 'email' ? email : field === 'password' ? password : confirm}
                  onChange={(e) =>
                    field === 'email' ? setEmail(e.target.value)
                    : field === 'password' ? setPassword(e.target.value)
                    : setConfirm(e.target.value)
                  }
                  className="w-full rounded-xl px-4 py-3 text-sm"
                  style={inputStyle(!!errors[field])}
                  placeholder={field === 'email' ? 'tu@email.com' : '••••••••'}
                  aria-describedby={errors[field] ? `${field}-error` : undefined}
                />
                {errors[field] && (
                  <p id={`${field}-error`} className="mt-1 text-xs text-red-600" role="alert">
                    {errors[field]}
                  </p>
                )}
              </div>
            ))}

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
              {loading ? 'Creando cuenta...' : 'Crear cuenta gratis'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm" style={{ color: 'var(--text-secondary)' }}>
            ¿Ya tienes cuenta?{' '}
            <Link href="/login" className="font-semibold hover:underline" style={{ color: 'var(--indigo)' }}>
              Inicia sesión
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
