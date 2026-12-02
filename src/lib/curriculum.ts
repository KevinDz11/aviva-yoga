export interface CurriculumLesson {
  readonly id: string | number
  readonly title: string
  readonly order: number
  readonly module?: string | null
  readonly durationMinutes?: number | null
  readonly isFreePreview?: boolean | null
}

export interface CurriculumModule<T extends CurriculumLesson> {
  readonly title: string | null
  readonly lessons: readonly T[]
}

/** Agrupa las lecciones por módulo, en el orden en que aparece cada módulo. */
export function groupLessonsByModule<T extends CurriculumLesson>(
  lessons: readonly T[],
): CurriculumModule<T>[] {
  const sorted = [...lessons].sort((a, b) => a.order - b.order)

  return sorted.reduce<CurriculumModule<T>[]>((groups, lesson) => {
    const title = lesson.module?.trim() || null
    const last = groups.at(-1)
    if (last && last.title === title) {
      return [...groups.slice(0, -1), { title, lessons: [...last.lessons, lesson] }]
    }
    return [...groups, { title, lessons: [lesson] }]
  }, [])
}

export function totalMinutes(lessons: readonly CurriculumLesson[]): number {
  return lessons.reduce((sum, l) => sum + (l.durationMinutes ?? 0), 0)
}
