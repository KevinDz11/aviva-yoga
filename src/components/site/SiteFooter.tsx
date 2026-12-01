import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { getSiteSettings } from '@/lib/queries'

import { LEGAL_NAV, MAIN_NAV } from './nav'

const footerLink = 'text-sm text-marfil/75 transition-colors hover:text-marfil'

export async function SiteFooter() {
  const settings = await getSiteSettings()
  const year = new Date().getFullYear()

  return (
    <footer className="mt-24">
      {/* Patrón como fondo decorativo, sin texto encima (guía de marca). */}
      <div
        aria-hidden="true"
        className="h-28 bg-salvia bg-repeat-x bg-center"
        style={{ backgroundImage: 'url(/brand/patron-salvia.webp)', backgroundSize: 'auto 200%' }}
      />
      <div className="bg-verde text-marfil">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="space-y-5">
            <Image src="/brand/imagotipo-marfil.png" alt="Áviva Yoga" width={912} height={1055} sizes="96px" className="h-auto w-24" />
            <p className="max-w-xs text-sm leading-relaxed text-marfil/75">
              Cursos de yoga en línea para practicar a tu ritmo, desde casa.
            </p>
          </div>

          <FooterColumn title="Explora">
            {MAIN_NAV.map((item) => (
              <Link key={item.href} href={item.href} className={footerLink}>
                {item.label}
              </Link>
            ))}
          </FooterColumn>

          <FooterColumn title="Contacto">
            <Link href="/contacto" className={footerLink}>
              Escríbenos
            </Link>
            {settings.instagram && (
              <a
                href={`https://instagram.com/${settings.instagram}`}
                className={footerLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            )}
          </FooterColumn>

          <FooterColumn title="Legal">
            {LEGAL_NAV.map((item) => (
              <Link key={item.href} href={item.href} className={footerLink}>
                {item.label}
              </Link>
            ))}
          </FooterColumn>
        </div>
        <div className="border-t border-marfil/10">
          <p className="label-extended mx-auto max-w-6xl px-4 py-6 text-[10px] text-marfil/50 sm:px-6">
            © {year} Áviva Yoga
          </p>
        </div>
      </div>
    </footer>
  )
}

type FooterColumnProps = { title: string; children: ReactNode }

function FooterColumn({ title, children }: FooterColumnProps) {
  return (
    <div>
      <p className="label-extended mb-4 text-[11px] text-salvia">{title}</p>
      <div className="flex flex-col gap-2.5">{children}</div>
    </div>
  )
}
