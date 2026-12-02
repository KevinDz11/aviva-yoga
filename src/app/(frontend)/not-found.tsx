import Link from 'next/link'

import { buttonClasses } from '@/components/ui/button'

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-start px-4 py-24 sm:px-6">
      <p className="label-extended mb-5 text-xs text-salvia">Error 404</p>
      <h1 className="text-5xl md:text-6xl">No encontramos esta página</h1>
      <p className="mt-6 text-lg text-verde/75">Puede que el enlace haya cambiado o que el curso ya no esté disponible.</p>
      <Link href="/cursos" className={buttonClasses('primary', 'mt-10')}>
        Ver cursos
      </Link>
    </section>
  )
}
