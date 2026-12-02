import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { buttonClasses } from '@/components/ui/button'
import type { Media } from '@/payload-types'
import { getSiteSettings } from '@/lib/queries'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Sobre Áviva',
  description: 'Conoce a la instructora detrás de Áviva Yoga y su forma de enseñar.',
}

export default async function AboutPage() {
  const settings = await getSiteSettings()
  const photo = typeof settings.instructorPhoto === 'object' ? (settings.instructorPhoto as Media | null) : null

  return (
    <section aria-labelledby="about-heading" className="mx-auto grid max-w-6xl gap-14 px-4 pt-16 sm:px-6 md:grid-cols-[1fr_1.2fr] md:pt-24">
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-[12rem] rounded-b-[2rem] bg-salvia">
        {photo?.url ? (
          <Image src={photo.url} alt={photo.alt || settings.instructorName} fill sizes="(min-width: 768px) 45vw, 100vw" priority className="object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Image src="/brand/isotipo-marfil.png" alt="" width={1126} height={1151} sizes="(min-width: 768px) 260px, 50vw" className="h-auto w-1/2" />
          </div>
        )}
      </div>

      <div className="md:pt-10">
        <p className="label-extended mb-5 text-xs text-salvia">Sobre Áviva</p>
        <h1 id="about-heading" className="text-5xl md:text-6xl">
          {settings.instructorName}
        </h1>
        {settings.instructorTagline && <p className="mt-4 text-lg text-verde/75">{settings.instructorTagline}</p>}
        {settings.bio && <RichText data={settings.bio} className="prose-aviva mt-10" />}
        <Link href="/cursos" className={buttonClasses('primary', 'mt-12')}>
          Ver sus cursos
        </Link>
      </div>
    </section>
  )
}
