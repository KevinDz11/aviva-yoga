import Link from 'next/link'

import { formatDuration, formatPrice, levelLabel } from '@/lib/format'
import type { CourseStats } from '@/lib/queries'
import type { Course } from '@/payload-types'

import { CourseCover } from './CourseCover'

type Props = {
  course: Course
  stats?: CourseStats
}

export function CourseCard({ course, stats }: Props) {
  const lessonCount = stats?.lessonCount ?? 0
  const duration = formatDuration(stats?.minutes)
  const meta = [`${lessonCount} ${lessonCount === 1 ? 'lección' : 'lecciones'}`, duration].filter(Boolean)

  return (
    <article className="group relative flex flex-col">
      <CourseCover course={course} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="aspect-[4/5] rounded-[2rem]" />

      <span className="label-extended absolute left-4 top-4 rounded-full bg-marfil/90 px-3 py-1.5 text-[10px] text-verde">
        {levelLabel(course.level)}
      </span>

      <div className="flex flex-1 flex-col gap-3 pt-5">
        <h3 className="text-2xl">
          {/* El enlace cubre toda la tarjeta, pero el texto accesible es solo el título. */}
          <Link
            href={`/cursos/${course.slug}`}
            className="after:absolute after:inset-0 after:rounded-[2rem] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-terracota"
          >
            {course.title}
          </Link>
        </h3>
        <p className="text-sm leading-relaxed text-verde/75">{course.shortDescription}</p>
        <div className="mt-auto flex items-end justify-between gap-4 border-t border-verde/10 pt-4">
          <p className="label-extended text-[10px] text-verde/60">{meta.join(' · ')}</p>
          <p className="font-display text-xl text-vino">{formatPrice(course.priceMxn, 'mxn')}</p>
        </div>
      </div>
    </article>
  )
}
