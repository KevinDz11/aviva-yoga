import Image from 'next/image'

/**
 * Portada temporal (fase 1): solo valida marca, fuentes y colores.
 * El inicio real se diseña en la fase 2 con la propuesta aprobada por la clienta.
 */
export default function HomePage() {
  return (
    <>
      <section
        aria-labelledby="hero-heading"
        className="mx-auto flex min-h-[80vh] max-w-3xl flex-col items-center justify-center gap-8 px-4 py-16 text-center"
      >
        <Image
          src="/brand/imagotipo-verde.png"
          alt="Áviva Yoga"
          width={912}
          height={1055}
          priority
          className="h-auto w-40 sm:w-48"
        />
        <p className="label-extended text-sm text-salvia">Cursos de yoga en línea</p>
        <h1 id="hero-heading" className="text-4xl sm:text-5xl">
          Practica a tu ritmo, desde casa
        </h1>
        <p className="max-w-xl text-lg leading-relaxed">
          Muy pronto vas a encontrar aquí cursos guiados para cada etapa de tu práctica.
        </p>
        <span className="label-extended rounded-full bg-verde px-6 py-3 text-sm text-marfil">
          Próximamente
        </span>
      </section>

      {/* El patrón va solo como fondo decorativo, nunca detrás de texto (guía de marca). */}
      <div
        aria-hidden="true"
        className="h-40 w-full bg-salvia bg-cover bg-center"
        style={{ backgroundImage: 'url(/brand/patron-salvia.webp)' }}
      />
    </>
  )
}
