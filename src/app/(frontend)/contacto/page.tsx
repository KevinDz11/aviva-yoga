import type { Metadata } from 'next'

import { PageIntro } from '@/components/site/PageIntro'
import { getSiteSettings } from '@/lib/queries'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Escríbenos si tienes dudas sobre los cursos o la membresía.',
}

interface Channel {
  readonly label: string
  readonly value: string
  readonly href: string
  readonly external: boolean
}

export default async function ContactPage() {
  const settings = await getSiteSettings()

  const channels: Channel[] = [
    settings.contactEmail && {
      label: 'Correo',
      value: settings.contactEmail,
      href: `mailto:${settings.contactEmail}`,
      external: false,
    },
    settings.whatsapp && {
      label: 'WhatsApp',
      value: `+${settings.whatsapp}`,
      href: `https://wa.me/${settings.whatsapp}`,
      external: true,
    },
    settings.instagram && {
      label: 'Instagram',
      value: `@${settings.instagram}`,
      href: `https://instagram.com/${settings.instagram}`,
      external: true,
    },
  ].filter((c): c is Channel => Boolean(c))

  return (
    <>
      <PageIntro eyebrow="Contacto" title="Hablemos">
        ¿Tienes dudas sobre un curso, la membresía o tu cuenta? Escríbenos por el medio que prefieras.
      </PageIntro>

      <section aria-label="Medios de contacto" className="mx-auto max-w-6xl px-4 sm:px-6">
        {channels.length > 0 ? (
          <ul className="grid gap-6 md:grid-cols-3">
            {channels.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group block rounded-[2rem] border border-verde/10 bg-marfil-200/50 p-8 transition-colors hover:border-vino focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracota"
                >
                  <p className="label-extended text-[11px] text-salvia">{channel.label}</p>
                  <p className="font-display mt-3 break-words text-2xl transition-colors group-hover:text-vino">
                    {channel.value}
                  </p>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-verde/70">Muy pronto publicaremos nuestros datos de contacto.</p>
        )}
      </section>
    </>
  )
}
