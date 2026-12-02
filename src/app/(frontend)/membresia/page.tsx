import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'

import { PageIntro } from '@/components/site/PageIntro'
import { buttonClasses } from '@/components/ui/button'
import { formatPrice } from '@/lib/format'
import { annualSavingsPercent, monthlyEquivalent } from '@/lib/pricing'
import { getMembership, getPublishedCourses } from '@/lib/queries'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Membresía',
  description: 'Accede a todos los cursos con la membresía mensual o anual, o compra solo el curso que quieras.',
}

export default async function MembershipPage() {
  const [membership, courses] = await Promise.all([getMembership(), getPublishedCourses()])
  if (!membership.enabled) notFound()

  const savings = annualSavingsPercent(membership.monthlyPriceMxn, membership.annualPriceMxn)
  const cheapestCourse = courses.length > 0 ? Math.min(...courses.map((c) => c.priceMxn)) : null
  const benefits = membership.benefits ?? []

  return (
    <>
      <PageIntro eyebrow="Planes" title="Elige cómo practicar">
        Compra solo el curso que te interesa, o suscríbete y accede a todo el catálogo mientras tu
        membresía esté activa.
      </PageIntro>

      <section aria-label="Planes" className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-3 lg:items-stretch">
        <PlanCard
          name="Curso individual"
          price={cheapestCourse === null ? 'Por curso' : `Desde ${formatPrice(cheapestCourse, 'mxn')}`}
          note="Pago único por curso"
          features={['Acceso al curso que elijas', 'Primera clase gratis para probar', 'Ideal si te interesa un tema concreto']}
          cta={
            <Link href="/cursos" className={buttonClasses('secondary', 'w-full')}>
              Ver cursos
            </Link>
          }
        />
        <PlanCard
          name="Mensual"
          price={formatPrice(membership.monthlyPriceMxn, 'mxn')}
          priceSuffix="/ mes"
          note={`o ${formatPrice(membership.monthlyPriceUsd, 'usd')} al mes fuera de México`}
          features={benefits.map((b) => b.text)}
          cta={<ComingSoonButton variant="secondary" />}
        />
        <PlanCard
          highlighted
          badge={savings > 0 ? `Ahorra ${savings}%` : undefined}
          name="Anual"
          price={formatPrice(membership.annualPriceMxn, 'mxn')}
          priceSuffix="/ año"
          note={`Equivale a ${formatPrice(monthlyEquivalent(membership.annualPriceMxn), 'mxn')} al mes · ${formatPrice(membership.annualPriceUsd, 'usd')} al año fuera de México`}
          features={benefits.map((b) => b.text)}
          cta={<ComingSoonButton variant="inverse" />}
        />
      </section>

      <p className="mx-auto mt-10 max-w-6xl px-4 text-sm text-verde/60 sm:px-6">
        ¿Dudas sobre pagos o cancelaciones? Revisa las{' '}
        <Link href="/preguntas-frecuentes" className="text-vino underline underline-offset-4">
          preguntas frecuentes
        </Link>
        .
      </p>
    </>
  )
}

type PlanCardProps = {
  name: string
  price: string
  priceSuffix?: string
  note: string
  features: readonly string[]
  cta: ReactNode
  highlighted?: boolean
  badge?: string
}

function PlanCard({ name, price, priceSuffix, note, features, cta, highlighted = false, badge }: PlanCardProps) {
  const surface = highlighted
    ? 'bg-verde text-marfil shadow-[0_30px_70px_-30px_rgba(47,52,44,0.6)] lg:-translate-y-4'
    : 'border border-verde/10 bg-marfil-200/50'

  return (
    <article className={`relative flex flex-col rounded-[2rem] p-8 ${surface}`}>
      {badge && (
        <span className="label-extended absolute right-6 top-6 rounded-full bg-terracota px-3 py-1.5 text-[10px] text-marfil">
          {badge}
        </span>
      )}
      <h2 className="text-2xl">{name}</h2>
      <p className="mt-6">
        <span className="font-display text-4xl">{price}</span>
        {priceSuffix && <span className="opacity-70"> {priceSuffix}</span>}
      </p>
      <p className="mt-2 text-sm opacity-70">{note}</p>
      <ul className="mt-8 flex-1 space-y-3 text-sm">
        {features.map((feature) => (
          <li key={feature} className="flex gap-3">
            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracota" />
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-10">{cta}</div>
    </article>
  )
}

type ComingSoonButtonProps = { variant: 'secondary' | 'inverse' }

/** Las suscripciones se conectan con Stripe en la fase 4. */
function ComingSoonButton({ variant }: ComingSoonButtonProps) {
  return (
    <>
      <button type="button" disabled className={buttonClasses(variant, 'w-full cursor-not-allowed opacity-60')}>
        Suscribirme
      </button>
      <p className="mt-3 text-center text-xs opacity-60">Disponible muy pronto</p>
    </>
  )
}
