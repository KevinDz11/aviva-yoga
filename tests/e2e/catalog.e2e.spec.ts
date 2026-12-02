import { expect, test } from '@playwright/test'

import { cleanupTestCourses, E2E_DRAFT_SLUG, E2E_PUBLISHED, seedTestCourses } from '../helpers/seedCourse'

test.describe('Catálogo de cursos', () => {
  test.beforeAll(async () => {
    await seedTestCourses()
  })

  test.afterAll(async () => {
    await cleanupTestCourses()
  })

  test('lista el curso publicado y lleva a su detalle', async ({ page }) => {
    await page.goto('/cursos')

    const link = page.getByRole('link', { name: E2E_PUBLISHED.title })
    await expect(link).toBeVisible()
    await expect(page.getByRole('link', { name: 'E2E Curso en borrador' })).toHaveCount(0)

    await link.click()
    await expect(page).toHaveURL(`/cursos/${E2E_PUBLISHED.slug}`)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(E2E_PUBLISHED.title)
  })

  test('muestra temario, clase gratuita y precio en el detalle', async ({ page }) => {
    await page.goto(`/cursos/${E2E_PUBLISHED.slug}`)

    await expect(page.getByRole('heading', { name: 'Temario' })).toBeVisible()
    const freeRow = page.getByRole('listitem').filter({ hasText: E2E_PUBLISHED.freeLesson })
    await expect(freeRow.getByText('Gratis')).toBeVisible()
    const paidRow = page.getByRole('listitem').filter({ hasText: E2E_PUBLISHED.paidLesson })
    await expect(paidRow.getByText('Gratis')).toHaveCount(0)
    await expect(page.getByLabel('Precio y compra')).toContainText('$123 MXN')
  })

  test('responde 404 para un curso en borrador', async ({ page }) => {
    const response = await page.goto(`/cursos/${E2E_DRAFT_SLUG}`)

    expect(response?.status()).toBe(404)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('No encontramos esta página')
  })
})

test.describe('Navegación del sitio', () => {
  const pages = [
    { path: '/membresia', heading: 'Elige cómo practicar' },
    { path: '/preguntas-frecuentes', heading: 'Preguntas frecuentes' },
    { path: '/contacto', heading: 'Hablemos' },
    { path: '/aviso-de-privacidad', heading: 'Aviso de privacidad' },
    { path: '/terminos', heading: 'Términos y condiciones' },
    { path: '/reembolsos', heading: 'Política de reembolsos' },
  ]

  for (const { path, heading } of pages) {
    test(`${path} carga con su título`, async ({ page }) => {
      const response = await page.goto(path)

      expect(response?.status()).toBe(200)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading)
    })
  }

  test('el menú principal lleva al catálogo', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('navigation', { name: 'Principal', exact: true }).getByRole('link', { name: 'Cursos' }).click()

    await expect(page).toHaveURL('/cursos')
  })
})
