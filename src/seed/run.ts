/**
 * Contenido de EJEMPLO para desarrollo y demos con la clienta.
 * Uso: npm run seed
 *
 * - Es idempotente: si un curso con el mismo slug ya existe, no lo duplica.
 * - Se niega a correr en producción.
 * - Los precios y textos son de muestra; la clienta los reemplaza desde el panel.
 */
import config from '@payload-config'
import { getPayload } from 'payload'

import { SAMPLE_COURSES, SAMPLE_MEMBERSHIP, SAMPLE_SITE_SETTINGS } from './sampleContent'

if (process.env.NODE_ENV === 'production') {
  throw new Error('El seed de contenido de ejemplo no se puede correr en producción.')
}

const payload = await getPayload({ config })
const context = { disableRevalidate: true }

await payload.updateGlobal({ slug: 'membership', data: SAMPLE_MEMBERSHIP, context })
await payload.updateGlobal({ slug: 'site-settings', data: SAMPLE_SITE_SETTINGS, context })
payload.logger.info('Membresía y datos del sitio de ejemplo guardados.')

for (const { lessons, ...course } of SAMPLE_COURSES) {
  const existing = await payload.find({
    collection: 'courses',
    where: { slug: { equals: course.slug } },
    limit: 1,
    depth: 0,
  })
  if (existing.docs.length > 0) {
    payload.logger.info(`Curso "${course.title}" ya existe, se omite.`)
    continue
  }

  const created = await payload.create({ collection: 'courses', data: course, context })
  for (const lesson of lessons) {
    await payload.create({ collection: 'lessons', data: { ...lesson, course: created.id }, context })
  }
  payload.logger.info(`Curso "${course.title}" creado con ${lessons.length} lecciones.`)
}

process.exit(0)
