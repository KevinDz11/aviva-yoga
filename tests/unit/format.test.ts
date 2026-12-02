import { describe, expect, it } from 'vitest'

import { formatDuration, formatPrice, levelLabel } from '@/lib/format'

describe('formatPrice', () => {
  it('formats whole Mexican pesos without decimals', () => {
    expect(formatPrice(499, 'mxn')).toBe('$499 MXN')
  })

  it('uses thousands separators', () => {
    expect(formatPrice(2990, 'mxn')).toBe('$2,990 MXN')
  })

  it('formats US dollars', () => {
    expect(formatPrice(29, 'usd')).toBe('$29 USD')
  })

  it('shows "Gratis" for zero', () => {
    expect(formatPrice(0, 'mxn')).toBe('Gratis')
  })
})

describe('formatDuration', () => {
  it('shows minutes under an hour', () => {
    expect(formatDuration(45)).toBe('45 min')
  })

  it('shows hours and minutes', () => {
    expect(formatDuration(95)).toBe('1 h 35 min')
  })

  it('omits minutes on exact hours', () => {
    expect(formatDuration(120)).toBe('2 h')
  })

  it('returns an empty string when there is no duration', () => {
    expect(formatDuration(0)).toBe('')
    expect(formatDuration(null)).toBe('')
  })
})

describe('levelLabel', () => {
  it('translates course levels to Spanish', () => {
    expect(levelLabel('beginner')).toBe('Principiante')
    expect(levelLabel('intermediate')).toBe('Intermedio')
    expect(levelLabel('advanced')).toBe('Avanzado')
    expect(levelLabel('all')).toBe('Todos los niveles')
  })
})
