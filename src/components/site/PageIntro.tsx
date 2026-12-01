import type { ReactNode } from 'react'

type Props = {
  eyebrow: string
  title: string
  children?: ReactNode
}

/** Encabezado editorial de página: etiqueta pequeña, título grande y bajada opcional. */
export function PageIntro({ eyebrow, title, children }: Props) {
  return (
    <header className="mx-auto max-w-6xl px-4 pb-12 pt-16 sm:px-6 md:pt-24">
      <p className="label-extended mb-5 text-xs text-salvia">{eyebrow}</p>
      <h1 className="max-w-3xl text-5xl md:text-6xl">{title}</h1>
      {children && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-verde/80">{children}</div>}
    </header>
  )
}
