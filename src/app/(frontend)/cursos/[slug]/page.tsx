import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CourseCover } from '@/components/course/CourseCover'
import { Curriculum } from '@/components/course/Curriculum'
import { buttonClasses } from '@/components/ui/button'
import { totalMinutes } from '@/lib/curriculum'
import { formatDuration, formatPrice, levelLabel } from '@/lib/format'
import { getCourseBySlug, getCourseLessons, getMembership } from '@/lib/queries'

export const revalidate = 300

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const course = await getCourseBySlug(slug)
  if (!course) return { title: 'Curso no encontrado' }
  return { title: course.title, description: course.shortDescription }
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params
  const course = await getCourseBySlug(slug)
  if (!course) notFound()

  const [lessons, membership] = await Promise.all([getCourseLessons(course.id), getMembership()])
  const duration = formatDuration(totalMinutes(lessons))
  const hasFreePreview = lessons.some((l) => l.isFreePreview)

  return (
    <article>
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <nav aria-label="Ruta" className="label-extended text-[11px] text-verde/60">
          <Link href="/cursos" className="hover:text-vino">
            Cursos
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{course.title}</span>
        </nav>
      </div>

      <header className="mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-10 sm:px-6 md:grid-cols-[1.2fr_1fr] md:items-end">
        <div>
          <p className="label-extended mb-5 text-xs text-salvia">{levelLabel(course.level)}</p>
          <h1 className="text-5xl leading-[1.05] md:text-6xl">{course.title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-verde/80">{course.shortDescription}</p>
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            <Fact label="Lecciones" value={String(lessons.length)} />
            {duration && <Fact label="Duración total" value={duration} />}
          </dl>
        </div>
        <CourseCover course={course} sizes="(min-width: 768px) 40vw, 100vw" priority className="aspect-[4/3] rounded-[2rem]" />
      </header>

      <div className="mx-auto grid max-w-6xl gap-16 px-4 sm:px-6 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-16">
          {course.description && (
            <section aria-labelledby="about-course">
              <h2 id="about-course" className="mb-6 text-3xl">
                Sobre este curso
              </h2>
              <RichText data={course.description} className="prose-aviva" />
            </section>
          )}
          <section aria-labelledby="curriculum">
            <h2 id="curriculum" className="mb-8 text-3xl">
              Temario
            </h2>
            <Curriculum lessons={lessons} />
          </section>
        </div>

        <aside aria-label="Precio y compra" className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[2rem] border border-verde/10 bg-marfil-200/60 p-8">
            <p className="label-extended text-[11px] text-verde/60">Curso completo</p>
            <p className="font-display mt-2 text-5xl text-vino">{formatPrice(course.priceMxn, 'mxn')}</p>
            <p className="mt-1 text-sm text-verde/60">o {formatPrice(course.priceUsd, 'usd')} fuera de México</p>

            {/* La compra se conecta con Stripe en la fase 4. */}
            <button type="button" disabled className={buttonClasses('primary', 'mt-8 w-full cursor-not-allowed opacity-60')}>
              Comprar curso
            </button>
            <p className="mt-3 text-center text-xs text-verde/60">La compra en línea se activa muy pronto.</p>

            {hasFreePreview && (
              <p className="mt-6 border-t border-verde/10 pt-6 text-sm leading-relaxed">
                <span className="text-terracota">Prueba antes de comprar:</span> la primera clase es gratis.
              </p>
            )}
            {membership.enabled && (
              <p className="mt-4 text-sm leading-relaxed text-verde/75">
                También incluido en la{' '}
                <Link href="/membresia" className="text-vino underline underline-offset-4">
                  membresía
                </Link>{' '}
                desde {formatPrice(membership.monthlyPriceMxn, 'mxn')} al mes.
              </p>
            )}
          </div>
        </aside>
      </div>
    </article>
  )
}

type FactProps = { label: string; value: string }

function Fact({ label, value }: FactProps) {
  return (
    <div>
      <dt className="label-extended text-[10px] text-verde/55">{label}</dt>
      <dd className="font-display mt-1 text-2xl">{value}</dd>
    </div>
  )
}
