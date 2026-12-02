import type { Metadata } from 'next'
import { Archivo, Yeseva_One } from 'next/font/google'
import type { ReactNode } from 'react'

import { SiteFooter } from '@/components/site/SiteFooter'
import { SiteHeader } from '@/components/site/SiteHeader'

import './styles.css'

const yeseva = Yeseva_One({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-yeseva',
  display: 'swap',
})

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Áviva Yoga · Cursos de yoga en línea',
    template: '%s · Áviva Yoga',
  },
  description: 'Cursos de yoga en línea para practicar a tu ritmo, desde casa.',
  icons: { icon: '/brand/isotipo-verde.png' },
  // Las vistas previas (Vercel) no deben aparecer en Google; solo el sitio final con SITE_INDEXING=true.
  robots: process.env.SITE_INDEXING === 'true' ? undefined : { index: false, follow: false },
}

type Props = { children: ReactNode }

export default function RootLayout({ children }: Props) {
  return (
    <html lang="es" className={`${yeseva.variable} ${archivo.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#contenido"
          className="label-extended sr-only z-50 rounded-full bg-verde px-4 py-2 text-xs text-marfil focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Saltar al contenido
        </a>
        <SiteHeader />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  )
}
