import { groupLessonsByModule } from '@/lib/curriculum'
import { formatDuration } from '@/lib/format'
import type { PublicLesson } from '@/lib/queries'

type Props = { lessons: readonly PublicLesson[] }

/** Temario del curso agrupado por módulo. Las clases gratuitas se marcan. */
export function Curriculum({ lessons }: Props) {
  const modules = groupLessonsByModule(lessons)

  if (modules.length === 0) {
    return <p className="text-verde/70">El temario de este curso se publicará pronto.</p>
  }

  // Numeración continua a través de los módulos: 01, 02, 03…
  const lessonNumbers = new Map(modules.flatMap((m) => m.lessons).map((l, i) => [l.id, i + 1]))

  return (
    <div className="space-y-10">
      {modules.map((mod) => (
        <section key={mod.title ?? 'sin-modulo'} aria-label={mod.title ?? 'Lecciones'}>
          {mod.title && <h3 className="label-extended mb-4 text-xs text-salvia">{mod.title}</h3>}
          <ol className="divide-y divide-verde/10 border-y border-verde/10">
            {mod.lessons.map((lesson) => {
              const lessonNumber = lessonNumbers.get(lesson.id) ?? 0
              return (
                <li key={lesson.id} className="flex items-baseline gap-5 py-4">
                  <span className="font-display w-8 shrink-0 text-lg text-verde/40" aria-hidden="true">
                    {String(lessonNumber).padStart(2, '0')}
                  </span>
                  <span className="flex-1">{lesson.title}</span>
                  {lesson.isFreePreview && (
                    <span className="label-extended rounded-full bg-terracota/10 px-2.5 py-1 text-[10px] text-terracota">
                      Gratis
                    </span>
                  )}
                  <span className="label-extended w-16 shrink-0 text-right text-[10px] text-verde/50">
                    {formatDuration(lesson.durationMinutes)}
                  </span>
                </li>
              )
            })}
          </ol>
        </section>
      ))}
    </div>
  )
}
