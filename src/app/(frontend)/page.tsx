import Image from 'next/image'
import Link from 'next/link'

import { CourseCard } from '@/components/course/CourseCard'
import { buttonClasses } from '@/components/ui/button'
import { formatPrice } from '@/lib/format'
import { annualSavingsPercent } from '@/lib/pricing'
import { getCourseStats, getMembership, getPublishedCourses, getSiteSettings } from '@/lib/queries'

export const revalidate = 300

const FEATURED_COUNT = 3

const STEPS = [
  {
    title: 'Elige tu curso',
    text: 'Explora el catálogo y mira la primera clase de cada curso sin pagar nada.',
  },
  {
    title: 'Desbloquéalo',
    text: 'Compra solo el curso que te interesa, o activa la membresía para tenerlos todos.',
  },
  {
    title: 'Practica a tu ritmo',
    text: 'Entra cuando quieras, desde tu celular o computadora. Tu avance se guarda solo.',
  },
] as const

export default async function HomePage() {
  const [courses, membership, settings] = await Promise.all([
    getPublishedCourses(),
    getMembership(),
    getSiteSettings(),
  ])
  const featured = courses.slice(0, FEATURED_COUNT)
  const stats = await getCourseStats(featured.map((c) => c.id))
  const savings = annualSavingsPercent(membership.monthlyPriceMxn, membership.annualPriceMxn)

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-heading" className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-14 sm:px-6 md:grid-cols-[1.15fr_1fr] md:pt-20">
        <div>
          <p className="label-extended mb-6 text-xs text-salvia">Cursos de yoga en línea</p>
          <h1 id="hero-heading" className="text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
            Tu práctica,
            <br />
            <span className="text-vino">a tu ritmo.</span>
          </h1>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-verde/80">
            Clases guiadas para practicar desde casa, sin horarios. Empieza con una clase gratis en
            cualquier curso.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/cursos" className={buttonClasses('primary')}>
              Explorar cursos
            </Link>
            <Link href="/membresia" className={buttonClasses('secondary')}>
              Conoce la membresía
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="flex aspect-[4/5] items-center justify-center rounded-t-[12rem] rounded-b-[2rem] bg-salvia">
            <Image src="/brand/isotipo-marfil.png" alt="" width={1126} height={1151} priority sizes="(min-width: 768px) 260px, 50vw" className="h-auto w-1/2" />
          </div>
          <div className="absolute -bottom-6 -left-4 max-w-[15rem] rounded-2xl bg-marfil p-5 shadow-[0_24px_60px_-24px_rgba(47,52,44,0.45)] sm:-left-10">
            <p className="label-extended text-[10px] text-terracota">Sin compromiso</p>
            <p className="font-display mt-2 text-xl leading-snug">La primera clase de cada curso es gratis</p>
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section aria-labelledby="steps-heading" className="border-y border-verde/10 bg-marfil-200/60">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 id="steps-heading" className="mb-14 max-w-md text-4xl">
            Así de sencillo
          </h2>
          <ol className="grid gap-12 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <li key={step.title} className="relative pl-14">
                <span aria-hidden="true" className="font-display absolute left-0 top-0 text-5xl leading-none text-terracota/80">
                  {i + 1}
                </span>
                <h3 className="text-2xl">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-verde/75">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Cursos destacados */}
      <section aria-labelledby="courses-heading" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label-extended mb-4 text-xs text-salvia">Catálogo</p>
            <h2 id="courses-heading" className="text-4xl md:text-5xl">
              Cursos para cada etapa
            </h2>
          </div>
          <Link href="/cursos" className={buttonClasses('secondary')}>
            Ver todos
          </Link>
        </div>
        {featured.length > 0 ? (
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((course) => (
              <CourseCard key={course.id} course={course} stats={stats.get(course.id)} />
            ))}
          </div>
        ) : (
          <p className="text-verde/70">Muy pronto publicaremos los primeros cursos.</p>
        )}
      </section>

      {/* Membresía */}
      {membership.enabled && (
        <section aria-labelledby="membership-heading" className="px-4 sm:px-6">
          <div className="mx-auto grid max-w-6xl gap-10 overflow-hidden rounded-[2.5rem] bg-vino px-8 py-16 text-marfil md:grid-cols-[1.3fr_1fr] md:px-16">
            <div>
              <p className="label-extended mb-5 text-xs text-marfil/60">Membresía</p>
              <h2 id="membership-heading" className="text-4xl md:text-5xl">
                Todos los cursos, una sola suscripción
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-marfil/80">
                Incluye los cursos que se publiquen después. Cancela cuando quieras.
              </p>
            </div>
            <div className="flex flex-col justify-center gap-4 md:items-end md:text-right">
              <p>
                <span className="font-display text-5xl">{formatPrice(membership.monthlyPriceMxn, 'mxn')}</span>
                <span className="text-marfil/70"> / mes</span>
              </p>
              {savings > 0 && (
                <p className="label-extended text-[11px] text-marfil/70">
                  o anual con {savings}% de ahorro
                </p>
              )}
              <Link href="/membresia" className={buttonClasses('inverse', 'mt-2 self-start md:self-end')}>
                Ver planes
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Sobre la instructora */}
      <section aria-labelledby="about-heading" className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-24 sm:px-6 md:grid-cols-[auto_1fr]">
        <Image src="/brand/isotipo-verde.png" alt="" width={1126} height={1151} sizes="144px" className="h-auto w-28 md:w-36" />
        <div>
          <p className="label-extended mb-4 text-xs text-salvia">Tu instructora</p>
          <h2 id="about-heading" className="text-4xl">
            {settings.instructorName}
          </h2>
          {settings.instructorTagline && <p className="mt-3 text-lg text-verde/75">{settings.instructorTagline}</p>}
          <Link href="/sobre" className={buttonClasses('secondary', 'mt-8')}>
            Conócela
          </Link>
        </div>
      </section>
    </>
  )
}
