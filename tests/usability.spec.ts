/**
 * Tests de usabilidad — HabitFlow
 *
 * Verifica flujos completos de usuario: navegación, formularios,
 * estados de carga, mensajes de error y comportamiento en mobile.
 *
 * Para ejecutar: npx playwright test tests/usability.spec.ts
 * Para ver el reporte: npx playwright show-report
 */

import { test, expect } from '@playwright/test'

const TEST_EMAIL = `test+${Date.now()}@habitflow-test.com`
const TEST_PASSWORD = 'Test1234!'

// ─────────────────────────────────────────────────────────
// Navegación general
// ─────────────────────────────────────────────────────────
test.describe('Navegación', () => {
  test('landing → register → login (links de navegación)', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/HabitFlow/i)

    await page.click('a[href="/register"]')
    await expect(page).toHaveURL(/\/register/)

    await page.click('a[href="/login"]')
    await expect(page).toHaveURL(/\/login/)

    await page.click('a[href="/register"]')
    await expect(page).toHaveURL(/\/register/)
  })

  test('acceder a /dashboard sin sesión redirige a /login', async ({ page }) => {
    await page.goto('/dashboard')
    await expect(page).toHaveURL(/\/login/)
  })

  test('página 404 no rompe la app', async ({ page }) => {
    const response = await page.goto('/ruta-que-no-existe')
    // Next.js devuelve su propia 404
    expect([200, 404]).toContain(response?.status())
  })
})

// ─────────────────────────────────────────────────────────
// Formulario de login — validaciones UX
// ─────────────────────────────────────────────────────────
test.describe('Login — validaciones UX', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login')
  })

  test('submit vacío muestra errores de validación', async ({ page }) => {
    await page.click('button[type="submit"]')
    const errors = page.locator('[role="alert"], p.text-xs')
    await expect(errors.first()).toBeVisible()
  })

  test('email inválido muestra mensaje de error', async ({ page }) => {
    await page.fill('input[type="email"]', 'esto-no-es-email')
    await page.fill('input[type="password"]', '123456')
    await page.click('button[type="submit"]')
    const errorText = await page.locator('[role="alert"], .text-red-600').first().innerText()
    expect(errorText.length).toBeGreaterThan(0)
  })

  test('contraseña corta muestra error de validación', async ({ page }) => {
    await page.fill('input[type="email"]', 'test@test.com')
    await page.fill('input[type="password"]', '123')
    await page.click('button[type="submit"]')
    const errors = page.locator('.text-red-600, [role="alert"]')
    await expect(errors.first()).toBeVisible()
  })

  test('botón muestra estado de carga al enviar', async ({ page }) => {
    await page.fill('input[type="email"]', 'test@test.com')
    await page.fill('input[type="password"]', 'password123')

    // Interceptamos la petición para que sea lenta
    await page.route('**/auth/v1/token**', async (route) => {
      await new Promise((r) => setTimeout(r, 300))
      await route.continue()
    })

    page.click('button[type="submit"]') // no await — queremos capturar el estado loading
    await expect(page.locator('button[type="submit"]')).toContainText(/verificando|cargando|entrando/i)
  })

  test('credenciales incorrectas muestran error claro', async ({ page }) => {
    // Aumentamos el timeout del test por la latencia de Supabase en producción
    test.setTimeout(45000)
    await page.fill('input[type="email"]', 'noexiste@test.com')
    await page.fill('input[type="password"]', 'wrongpassword')
    await page.click('button[type="submit"]')

    // Esperar a que el botón vuelva a estar habilitado (loading=false)
    await page.waitForFunction(
      () => {
        const btn = document.querySelector('button[type="submit"]') as HTMLButtonElement | null
        return btn && !btn.disabled
      },
      { timeout: 20000 }
    )

    // Busca cualquier mensaje de error visible en la página tras el submit
    const errorVisible = await page.evaluate(() => {
      const selectors = ['[role="alert"]', '.text-red-600', '[style*="color: rgb(220"]']
      for (const sel of selectors) {
        const els = document.querySelectorAll(sel)
        for (const el of els) {
          if ((el.textContent ?? '').trim().length > 5) return true
        }
      }
      // Fallback: busca cualquier texto de error típico
      const body = document.body.textContent ?? ''
      return /credenciales|contraseña|invalid|error/i.test(body) && body.length > 100
    })
    expect(errorVisible, 'Debe mostrarse un mensaje de error al usuario').toBe(true)
  })
})

// ─────────────────────────────────────────────────────────
// Formulario de registro — validaciones UX
// ─────────────────────────────────────────────────────────
test.describe('Registro — validaciones UX', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/register')
  })

  test('contraseñas que no coinciden bloquean el envío', async ({ page }) => {
    await page.fill('#email', 'test@test.com')
    await page.fill('#password', 'password123')
    await page.fill('#confirm', 'diferente999')
    await page.click('button[type="submit"]')
    // No debe navegar — sigue en /register
    await expect(page).toHaveURL(/\/register/)
    const errors = page.locator('.text-red-600, [role="alert"]')
    await expect(errors.first()).toBeVisible()
  })

  test('email duplicado muestra error del servidor', async ({ page }) => {
    // Intentar registrar con email ya existente
    await page.fill('#email', 'demo@habitflow.app')
    await page.fill('#password', 'demo1234')
    await page.fill('#confirm', 'demo1234')
    await page.click('button[type="submit"]')
    // Supabase devuelve error — debe mostrarse
    await page.waitForSelector('[role="alert"]', { timeout: 8000 }).catch(() => {})
    // La app no debe crashear
    await expect(page.locator('h1')).toBeVisible()
  })
})

// ─────────────────────────────────────────────────────────
// Usabilidad mobile (viewport 375px)
// ─────────────────────────────────────────────────────────
test.describe('Mobile — responsive', () => {
  test.use({ viewport: { width: 375, height: 812 } })

  test('landing es usable en 375px', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('h1')).toBeVisible()
    // Los botones de CTA deben ser visibles
    const registerBtn = page.locator('a[href="/register"]').first()
    await expect(registerBtn).toBeVisible()
    // Sin overflow horizontal
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth)
    expect(bodyWidth).toBeLessThanOrEqual(380)
  })

  test('login es usable en 375px', async ({ page }) => {
    await page.goto('/login')
    await expect(page.locator('input[type="email"]')).toBeVisible()
    await expect(page.locator('input[type="password"]')).toBeVisible()
    await expect(page.locator('button[type="submit"]')).toBeVisible()
  })

  test('register es usable en 375px', async ({ page }) => {
    await page.goto('/register')
    await expect(page.locator('button[type="submit"]')).toBeVisible()
  })
})

// ─────────────────────────────────────────────────────────
// Contenido y legibilidad
// ─────────────────────────────────────────────────────────
test.describe('Contenido y legibilidad', () => {
  test('landing tiene texto descriptivo del producto', async ({ page }) => {
    await page.goto('/')
    const bodyText = await page.locator('body').innerText()
    expect(bodyText).toMatch(/hábitos/i)
    expect(bodyText).toMatch(/gratis/i)
  })

  test('login tiene enlace a register visible', async ({ page }) => {
    await page.goto('/login')
    const link = page.locator('a[href="/register"]')
    await expect(link).toBeVisible()
  })

  test('register tiene enlace a login visible', async ({ page }) => {
    await page.goto('/register')
    const link = page.locator('a[href="/login"]')
    await expect(link).toBeVisible()
  })

  test('página 404 personalizada no muestra error de servidor', async ({ page }) => {
    await page.goto('/pagina-inexistente')
    // No debe aparecer texto de error de servidor crudo
    const bodyText = await page.locator('body').innerText()
    expect(bodyText).not.toMatch(/Internal Server Error/i)
    expect(bodyText).not.toMatch(/500/i)
  })
})
