import 'server-only'

import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import type { Course, Lesson, Membership, SiteSetting } from '@/payload-types'

/**
 * Lecturas del sitio público. Todas usan `overrideAccess: false` sin usuario, así que
 * aplican las reglas de un visitante anónimo: solo cursos publicados y sin IDs de video.
 */

const getClient = cache(() => getPayload({ config }))

const MAX_COURSES = 100
const MAX_LESSONS = 500

export type PublicLesson = Pick<
  Lesson,
  'id' | 'title' | 'module' | 'order' | 'durationMinutes' | 'isFreePreview' | 'description'
>

export interface CourseStats {
  readonly lessonCount: number
  readonly minutes: number
}

export const getPublishedCourses = cache(async (): Promise<Course[]> => {
  const payload = await getClient()
  const result = await payload.find({
    collection: 'courses',
    where: { published: { equals: true } },
    sort: '-createdAt',
    depth: 1,
    limit: MAX_COURSES,
    joins: false,
    overrideAccess: false,
  })
  return result.docs
})

export const getCourseBySlug = cache(async (slug: string): Promise<Course | null> => {
  const payload = await getClient()
  const result = await payload.find({
    collection: 'courses',
    where: { and: [{ slug: { equals: slug } }, { published: { equals: true } }] },
    depth: 1,
    limit: 1,
    joins: false,
    overrideAccess: false,
  })
  return result.docs[0] ?? null
})

export const getCourseLessons = cache(async (courseId: number): Promise<PublicLesson[]> => {
  const payload = await getClient()
  const result = await payload.find({
    collection: 'lessons',
    where: { course: { equals: courseId } },
    sort: 'order',
    depth: 0,
    limit: MAX_LESSONS,
    overrideAccess: false,
    select: {
      title: true,
      module: true,
      order: true,
      durationMinutes: true,
      isFreePreview: true,
      description: true,
    },
  })
  return result.docs
})

/** Número de lecciones y minutos por curso, en una sola consulta (sin N+1). */
export const getCourseStats = cache(
  async (courseIds: readonly number[]): Promise<ReadonlyMap<number, CourseStats>> => {
    if (courseIds.length === 0) return new Map()
    const payload = await getClient()
    const result = await payload.find({
      collection: 'lessons',
      where: { course: { in: [...courseIds] } },
      depth: 0,
      limit: MAX_LESSONS,
      overrideAccess: false,
      select: { course: true, durationMinutes: true },
    })

    return result.docs.reduce((stats, lesson) => {
      const courseId = typeof lesson.course === 'number' ? lesson.course : lesson.course.id
      const prev = stats.get(courseId) ?? { lessonCount: 0, minutes: 0 }
      return new Map(stats).set(courseId, {
        lessonCount: prev.lessonCount + 1,
        minutes: prev.minutes + (lesson.durationMinutes ?? 0),
      })
    }, new Map<number, CourseStats>())
  },
)

export const getMembership = cache(async (): Promise<Membership> => {
  const payload = await getClient()
  return payload.findGlobal({ slug: 'membership', depth: 0, overrideAccess: false })
})

export const getSiteSettings = cache(async (): Promise<SiteSetting> => {
  const payload = await getClient()
  return payload.findGlobal({ slug: 'site-settings', depth: 1, overrideAccess: false })
})
