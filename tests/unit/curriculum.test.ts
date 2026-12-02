import { describe, expect, it } from 'vitest'

import { groupLessonsByModule, totalMinutes } from '@/lib/curriculum'

const lesson = (id: string, order: number, module?: string | null, durationMinutes?: number | null) => ({
  id,
  title: `Lección ${id}`,
  order,
  module,
  durationMinutes,
  isFreePreview: false,
})

describe('groupLessonsByModule', () => {
  it('groups lessons by module keeping first-appearance order', () => {
    const groups = groupLessonsByModule([
      lesson('a', 1, 'Semana 1'),
      lesson('b', 2, 'Semana 1'),
      lesson('c', 3, 'Semana 2'),
    ])

    expect(groups.map((g) => g.title)).toEqual(['Semana 1', 'Semana 2'])
    expect(groups[0].lessons.map((l) => l.id)).toEqual(['a', 'b'])
  })

  it('sorts lessons by order before grouping', () => {
    const groups = groupLessonsByModule([lesson('c', 3, 'B'), lesson('a', 1, 'A'), lesson('b', 2, 'A')])

    expect(groups.map((g) => g.title)).toEqual(['A', 'B'])
    expect(groups[0].lessons.map((l) => l.id)).toEqual(['a', 'b'])
  })

  it('puts lessons without module in a single untitled group', () => {
    const groups = groupLessonsByModule([lesson('a', 1), lesson('b', 2, '')])

    expect(groups).toHaveLength(1)
    expect(groups[0].title).toBeNull()
    expect(groups[0].lessons).toHaveLength(2)
  })

  it('does not mutate the input array', () => {
    const input = [lesson('b', 2, 'A'), lesson('a', 1, 'A')]
    groupLessonsByModule(input)
    expect(input.map((l) => l.id)).toEqual(['b', 'a'])
  })

  it('returns an empty list for no lessons', () => {
    expect(groupLessonsByModule([])).toEqual([])
  })
})

describe('totalMinutes', () => {
  it('adds lesson durations ignoring missing ones', () => {
    expect(totalMinutes([lesson('a', 1, null, 20), lesson('b', 2, null, null), lesson('c', 3, null, 15)])).toBe(35)
  })
})
