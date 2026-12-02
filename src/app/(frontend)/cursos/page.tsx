import type { Metadata } from 'next'

import { CourseCard } from '@/components/course/CourseCard'
import { PageIntro } from '@/components/site/PageIntro'
import { getCourseStats, getPublishedCourses } from '@/lib/queries'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Cursos',
  description: 'Catálogo de cursos de yoga en línea. La primera clase de cada curso es gratis.',
}

export default async function CoursesPage() {
  const courses = await getPublishedCourses()
  const stats = await getCourseStats(courses.map((c) => c.id))

  return (
    <>
      <PageIntro eyebrow="Catálogo" title="Cursos">
        Elige por dónde empezar. Cada curso incluye una clase de prueba gratis, y con la membresía
        tienes acceso a todos.
      </PageIntro>

      <section aria-label="Lista de cursos" className="mx-auto max-w-6xl px-4 sm:px-6">
        {courses.length > 0 ? (
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} stats={stats.get(course.id)} />
            ))}
          </div>
        ) : (
          <p className="text-verde/70">Muy pronto publicaremos los primeros cursos.</p>
        )}
      </section>
    </>
  )
}
