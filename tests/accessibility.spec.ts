/**
 * Tests de accesibilidad — HabitFlow
 *
 * Verifica que las páginas públicas cumplan criterios WCAG básicos:
 * contraste, landmarks, labels, roles ARIA y navegación por teclado.
 *
 * Para ejecutar: npx playwright test tests/accessibility.spec.ts
 */

import { test, expect } from '@playwright/test'

// ─────────────────────────────────────────────────────────
// Landing page
// ─────────────────────────────────────────────────────────
test.describe('Landing page — accesibilidad', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('tiene título de página descriptivo', async ({ page }) => {
    await expect(page).toHaveTitle(/HabitFlow/i)
  })

  test('tiene un único elemento <main>', async ({ page }) => {
    const mains = page.locator('main')
    await expect(mains).toHaveCount(1)
  })

  test('tiene encabezado h1 visible', async ({ page }) => {
    const h1 = page.locator('h1').first()
    await expect(h1).toBeVisible()
    const text = await h1.innerText()
    expect(text.length).toBeGreaterThan(2)
  })

  test('links de navegación son accesibles por teclado', async ({ page }) => {
    await page.keyboard.press('Tab')
    // El primer elemento enfocable debe ser visible
    const focused = page.locator(':focus')
    await expect(focused).toBeVisible()
  })

  test('botón "Empezar gratis" lleva a /register', async ({ page }) => {
    await page.click('a[href="/register"]')
    await expect(page).toHaveURL(/\/register/)
  })

  test('botón "Iniciar sesión" lleva a /login', async ({ page }) => {
    await page.goto('/')
    await page.click('a[href="/login"]')
    await expect(page).toHaveURL(/\/login/)
  })

  test('las imágenes tienen alt o son decorativas', async ({ page }) => {
    const imgs = page.locator('img')
    const count = await imgs.count()
    for (let i = 0; i < count; i++) {
      const alt = await imgs.nth(i).getAttribute('alt')
      const role = await imgs.nth(i).getAttribute('role')
      // Debe tener alt o role="presentation"
      expect(alt !== null || role === 'presentation').toBe(true)
    }
  })
})

// ─────────────────────────────────────────────────────────
// Login
// ─────────────────────────────────────────────────────────
test.describe('Login — accesibilidad', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login')
  })

  test('tiene título h1', async ({ page }) => {
    await expect(page.locator('h1')).toBeVisible()
  })

  test('campo email tiene label asociado', async ({ page }) => {
    const input = page.locator('input[type="email"]')
    const id = await input.getAttribute('id')
    expect(id).toBeTruthy()
    const label = page.locator(`label[for="${id}"]`)
    await expect(label).toBeVisible()
  })

  test('campo password tiene label asociado', async ({ page }) => {
    const input = page.locator('input[type="password"]').first()
    const id = await input.getAttribute('id')
    expect(id).toBeTruthy()
    const label = page.locator(`label[for="${id}"]`)
    await expect(label).toBeVisible()
  })

  test('validación muestra error cuando email es inválido', async ({ page }) => {
    await page.fill('input[type="email"]', 'no-es-email')
    await page.fill('input[type="password"]', '123456')
    await page.click('button[type="submit"]')
    // Debe aparecer algún mensaje de error
    const errors = page.locator('[role="alert"], .text-red-600')
    await expect(errors.first()).toBeVisible()
  })

  test('formulario es navegable por teclado', async ({ page }) => {
    await page.keyboard.press('Tab') // foco en email
    await page.keyboard.type('test@test.com')
    await page.keyboard.press('Tab') // foco en password
    await page.keyboard.type('password123')
    await page.keyboard.press('Tab') // foco en botón submit
    const focused = page.locator(':focus')
    const tag = await focused.evaluate((el) => el.tagName.toLowerCase())
    expect(['button', 'input', 'a']).toContain(tag)
  })

  test('botón submit tiene texto descriptivo', async ({ page }) => {
    const btn = page.locator('button[type="submit"]')
    const text = await btn.innerText()
    expect(text.trim().length).toBeGreaterThan(0)
  })
})

// ─────────────────────────────────────────────────────────
// Register
// ─────────────────────────────────────────────────────────
test.describe('Registro — accesibilidad', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/register')
  })

  test('tiene título h1', async ({ page }) => {
    await expect(page.locator('h1')).toBeVisible()
  })

  test('validación muestra error si contraseñas no coinciden', async ({ page }) => {
    await page.fill('#email', 'test@test.com')
    await page.fill('#password', 'password123')
    await page.fill('#confirm', 'diferente456')
    await page.click('button[type="submit"]')
    const error = page.locator('[role="alert"], .text-red-600')
    await expect(error.first()).toBeVisible()
  })

  test('todos los campos de formulario tienen labels', async ({ page }) => {
    const inputs = page.locator('input')
    const count = await inputs.count()
    for (let i = 0; i < count; i++) {
      const id = await inputs.nth(i).getAttribute('id')
      if (id) {
        const label = page.locator(`label[for="${id}"]`)
        const labelCount = await label.count()
        expect(labelCount).toBeGreaterThan(0)
      }
    }
  })
})
