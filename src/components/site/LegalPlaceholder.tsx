import Link from 'next/link'

import { PageIntro } from './PageIntro'

type Props = { title: string; summary: string }

/**
 * Página legal provisional. El texto definitivo lo debe redactar o revisar la clienta
 * (idealmente con asesoría legal) antes de abrir las ventas.
 */
export function LegalPlaceholder({ title, summary }: Props) {
  return (
    <>
      <PageIntro eyebrow="Legal" title={title}>
        {summary}
      </PageIntro>
      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="rounded-[2rem] border border-terracota/30 bg-terracota/5 p-8">
          <p className="label-extended text-[11px] text-terracota">Documento en preparación</p>
          <p className="mt-3 leading-relaxed text-verde/80">
            Estamos terminando este documento. Si tienes alguna duda mientras tanto,{' '}
            <Link href="/contacto" className="text-vino underline underline-offset-4">
              escríbenos
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  )
}
