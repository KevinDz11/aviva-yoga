import { getPayload } from 'payload'

import config from '../../src/payload.config.js'

export const E2E_PUBLISHED = {
  title: 'E2E Curso publicado',
  slug: 'e2e-curso-publicado',
  priceMxn: 123,
  freeLesson: 'E2E Clase gratuita',
  paidLesson: 'E2E Clase de pago',
} as const

export const E2E_DRAFT_SLUG = 'e2e-curso-borrador'

const SLUGS = [E2E_PUBLISHED.slug, E2E_DRAFT_SLUG]
// Fuera de Next no existe la caché de páginas; se evita llamar a revalidatePath.
const context = { disableRevalidate: true }

/** Crea un curso publicado (con 2 lecciones) y uno en borrador para las pruebas E2E. */
export async function seedTestCourses(): Promise<void> {
  await cleanupTestCourses()
  const payload = await getPayload({ config })

  const published = await payload.create({
    collection: 'courses',
    context,
    data: {
      title: E2E_PUBLISHED.title,
      slug: E2E_PUBLISHED.slug,
      published: true,
      level: 'beginner',
      priceMxn: E2E_PUBLISHED.priceMxn,
      priceUsd: 7,
      shortDescription: 'Curso creado por las pruebas automáticas.',
    },
  })

  await payload.create({
    collection: 'lessons',
    context,
    data: { title: E2E_PUBLISHED.freeLesson, course: published.id, order: 1, durationMinutes: 10, isFreePreview: true },
  })
  await payload.create({
    collection: 'lessons',
    context,
    data: { title: E2E_PUBLISHED.paidLesson, course: published.id, order: 2, durationMinutes: 20, isFreePreview: false },
  })

  await payload.create({
    collection: 'courses',
    context,
    data: {
      title: 'E2E Curso en borrador',
      slug: E2E_DRAFT_SLUG,
      published: false,
      level: 'all',
      priceMxn: 1,
      priceUsd: 1,
      shortDescription: 'No debe verse en el sitio.',
    },
  })
}

export async function cleanupTestCourses(): Promise<void> {
  const payload = await getPayload({ config })
  const courses = await payload.find({ collection: 'courses', where: { slug: { in: SLUGS } }, depth: 0, limit: 10 })
  const ids = courses.docs.map((c) => c.id)
  if (ids.length === 0) return

  await payload.delete({ collection: 'lessons', where: { course: { in: ids } }, context })
  await payload.delete({ collection: 'courses', where: { id: { in: ids } }, context })
}
