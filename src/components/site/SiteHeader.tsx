import Image from 'next/image'
import Link from 'next/link'

import { buttonClasses } from '@/components/ui/button'

import { MAIN_NAV } from './nav'

const linkClasses =
  'label-extended relative py-1 text-xs text-verde/80 transition-colors hover:text-vino ' +
  'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 ' +
  'after:bg-vino after:transition-transform hover:after:scale-x-100 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracota'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-verde/10 bg-marfil/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3" aria-label="Áviva Yoga, ir al inicio">
          <Image src="/brand/isotipo-verde.png" alt="" width={1126} height={1151} sizes="36px" className="h-9 w-auto" priority />
          <Image src="/brand/logotipo-verde.png" alt="" width={2054} height={861} sizes="60px" className="h-6 w-auto" priority />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {MAIN_NAV.map((item) => (
            <Link key={item.href} href={item.href} className={linkClasses}>
              {item.label}
            </Link>
          ))}
          <Link href="/cursos" className={buttonClasses('primary', 'px-5 py-2.5')}>
            Empezar
          </Link>
        </nav>

        {/* Menú móvil sin JavaScript: <details> es accesible por teclado y lector de pantalla. */}
        <details className="group relative md:hidden">
          <summary
            className="label-extended flex cursor-pointer list-none items-center gap-2 rounded-full border border-verde/20 px-4 py-2 text-xs [&::-webkit-details-marker]:hidden"
            aria-label="Abrir menú"
          >
            Menú
            <span aria-hidden="true" className="transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <nav
            aria-label="Principal móvil"
            className="absolute right-0 mt-3 flex w-60 flex-col gap-1 rounded-2xl border border-verde/10 bg-marfil p-3 shadow-[0_20px_50px_-20px_rgba(47,52,44,0.35)]"
          >
            {MAIN_NAV.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-xl px-3 py-2.5 text-sm hover:bg-marfil-200">
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  )
}
