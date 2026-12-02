import Image from 'next/image'

import type { Course, Media } from '@/payload-types'

// Colores base de la marca (70–85 % de la composición) para portadas sin foto.
const FALLBACK_SURFACES = ['bg-salvia', 'bg-verde', 'bg-vino'] as const

type Props = {
  course: Pick<Course, 'id' | 'title' | 'coverImage'>
  sizes: string
  priority?: boolean
  className?: string
}

/** Portada del curso. Sin foto todavía, muestra un panel de marca con el isotipo. */
export function CourseCover({ course, sizes, priority = false, className = '' }: Props) {
  const cover = typeof course.coverImage === 'object' ? (course.coverImage as Media | null) : null

  if (cover?.url) {
    return (
      <div className={`relative overflow-hidden bg-marfil-200 ${className}`}>
        <Image
          src={cover.url}
          alt={cover.alt || course.title}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    )
  }

  const surface = FALLBACK_SURFACES[course.id % FALLBACK_SURFACES.length]

  return (
    <div className={`relative flex items-center justify-center overflow-hidden ${surface} ${className}`}>
      <Image
        src="/brand/isotipo-marfil.png"
        alt=""
        width={1126}
        height={1151}
        sizes="(min-width: 768px) 160px, 33vw" className="h-auto w-1/3 opacity-90 transition-transform duration-500 group-hover:scale-105"
      />
    </div>
  )
}
