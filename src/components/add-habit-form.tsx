'use client'

import { useState } from 'react'
import { z } from 'zod'
import { createHabit } from '@/lib/db/habits'

const COLORS = [
  '#6366f1', // indigo
  '#8b5cf6', // violet
  '#ec4899', // pink
  '#f97316', // orange
  '#22c55e', // green
  '#06b6d4', // cyan
]

const habitSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(50, 'Máximo 50 caracteres'),
  description: z.string().max(100, 'Máximo 100 caracteres').optional(),
})

interface AddHabitFormProps {
  userId: string
  onAdd: () => void
}

export function AddHabitForm({ userId, onAdd }: AddHabitFormProps) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [color, setColor] = useState(COLORS[0])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const result = habitSchema.safeParse({ name, description })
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

    try {
      await createHabit({ name, description: description || null, color, user_id: userId })
      setName('')
      setDescription('')
      setColor(COLORS[0])
      setOpen(false)
      onAdd()
    } catch {
      setErrors({ name: 'Error al crear el hábito. Inténtalo de nuevo.' })
    } finally {
      setLoading(false)
    }
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-sm font-semibold transition"
        style={{
          border: '1.5px dashed var(--border)',
          color: 'var(--indigo)',
          background: 'transparent',
        }}
        aria-label="Añadir nuevo hábito"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Añadir hábito
      </button>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl p-5"
      style={{ background: 'var(--surface)', border: '1.5px solid var(--indigo)', boxShadow: '0 0 0 4px rgba(79,70,229,0.06)' }}
      aria-label="Formulario nuevo hábito"
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold" style={{ color: 'var(--text-primary)' }}>Nuevo hábito</h3>
        <button
          type="button"
          onClick={() => { setOpen(false); setErrors({}) }}
          aria-label="Cerrar formulario"
          className="rounded-lg p-1"
          style={{ color: 'var(--text-secondary)' }}
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>

      <div className="space-y-3">
        <div>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nombre (ej: Meditar 10 min)"
            className="w-full rounded-xl px-4 py-2.5 text-sm"
            style={{
              background: 'var(--bg)',
              border: `1.5px solid ${errors.name ? '#DC2626' : 'var(--border)'}`,
              color: 'var(--text-primary)',
              outline: 'none',
            }}
            aria-label="Nombre del hábito"
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && <p id="name-error" className="mt-1 text-xs text-red-600" role="alert">{errors.name}</p>}
        </div>

        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Descripción opcional"
          className="w-full rounded-xl px-4 py-2.5 text-sm"
          style={{
            background: 'var(--bg)',
            border: '1.5px solid var(--border)',
            color: 'var(--text-primary)',
            outline: 'none',
          }}
          aria-label="Descripción del hábito (opcional)"
        />

        <div>
          <p className="mb-2 text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>Color</p>
          <div className="flex gap-2" role="group" aria-label="Seleccionar color">
            {COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className="h-7 w-7 rounded-full transition-transform hover:scale-110"
                style={{
                  backgroundColor: c,
                  outline: color === c ? `2px solid ${c}` : '2px solid transparent',
                  outlineOffset: '2px',
                }}
                aria-label={`Color ${c}`}
                aria-pressed={color === c}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 rounded-xl py-2.5 text-sm font-semibold text-white transition disabled:opacity-60"
          style={{ background: 'var(--indigo)' }}
        >
          {loading ? 'Guardando...' : 'Guardar hábito'}
        </button>
        <button
          type="button"
          onClick={() => { setOpen(false); setErrors({}) }}
          className="rounded-xl px-4 py-2.5 text-sm font-semibold transition"
          style={{ border: '1.5px solid var(--border)', color: 'var(--text-primary)' }}
        >
          Cancelar
        </button>
      </div>
    </form>
  )
}
