import type { Metadata } from 'next'
import { Archivo, Yeseva_One } from 'next/font/google'
import type { ReactNode } from 'react'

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
    default: 'Áviva Yoga',
    template: '%s · Áviva Yoga',
  },
  description: 'Cursos de yoga en línea para practicar a tu ritmo, desde casa.',
  icons: { icon: '/brand/isotipo-verde.png' },
}

type Props = { children: ReactNode }

export default function RootLayout({ children }: Props) {
  return (
    <html lang="es" className={`${yeseva.variable} ${archivo.variable}`}>
      <body>
        <main>{children}</main>
      </body>
    </html>
  )
}
