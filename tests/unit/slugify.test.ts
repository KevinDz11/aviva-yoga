import { describe, expect, it } from 'vitest'

import { slugify } from '@/lib/slugify'

describe('slugify', () => {
  it('lowercases and joins words with dashes', () => {
    expect(slugify('Yoga para Principiantes')).toBe('yoga-para-principiantes')
  })

  it('removes Spanish accents and ñ', () => {
    expect(slugify('Respiración y Montaña: Año 1')).toBe('respiracion-y-montana-ano-1')
  })

  it('collapses symbols and repeated spaces into a single dash', () => {
    expect(slugify('  Flujo   matutino!!  (20 min) ')).toBe('flujo-matutino-20-min')
  })

  it('returns an empty string when there is nothing usable', () => {
    expect(slugify('¡¿?!')).toBe('')
  })
})
