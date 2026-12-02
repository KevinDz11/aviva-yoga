import type { Metadata } from 'next'
import Link from 'next/link'

import { PageIntro } from '@/components/site/PageIntro'
import { FAQ } from '@/content/faq'

export const metadata: Metadata = {
  title: 'Preguntas frecuentes',
  description: 'Respuestas sobre los cursos, la membresía, los pagos y las cancelaciones.',
}

export default function FaqPage() {
  return (
    <>
      <PageIntro eyebrow="Ayuda" title="Preguntas frecuentes">
        ¿No encuentras tu respuesta?{' '}
        <Link href="/contacto" className="text-vino underline underline-offset-4">
          Escríbenos
        </Link>
        .
      </PageIntro>

      <section aria-label="Preguntas" className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="divide-y divide-verde/10 border-y border-verde/10">
          {FAQ.map((item) => (
            <details key={item.question} className="group py-2">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracota [&::-webkit-details-marker]:hidden">
                {item.question}
                <span aria-hidden="true" className="font-display text-2xl text-vino transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-verde/75">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
