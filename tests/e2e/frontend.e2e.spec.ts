import { expect, test } from '@playwright/test'

test.describe('Portada', () => {
  test('muestra la marca y el título en español', async ({ page }) => {
    await page.goto('/')

    await expect(page).toHaveTitle(/Áviva Yoga/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'es')
    await expect(page.getByRole('img', { name: 'Áviva Yoga' })).toBeVisible()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Practica a tu ritmo, desde casa')
  })
})
