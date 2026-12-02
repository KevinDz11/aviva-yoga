import { expect, test } from '@playwright/test'

test.describe('Portada', () => {
  test('muestra la marca, el título y los accesos principales', async ({ page }) => {
    await page.goto('/')

    await expect(page).toHaveTitle(/Áviva Yoga/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'es')
    await expect(page.getByRole('link', { name: 'Áviva Yoga, ir al inicio' })).toBeVisible()
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Tu práctica')
    await expect(page.getByRole('link', { name: 'Explorar cursos' })).toHaveAttribute('href', '/cursos')
  })

  test('no tiene scroll horizontal en móvil', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/')

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBe(0)
  })
})
