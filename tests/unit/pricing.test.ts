import { describe, expect, it } from 'vitest'

import { annualSavingsPercent, monthlyEquivalent } from '@/lib/pricing'

describe('annualSavingsPercent', () => {
  it('compares the annual price against twelve monthly payments', () => {
    // 12 × 299 = 3588; 2490 / 3588 ≈ 0.694 → ahorro 31 %
    expect(annualSavingsPercent(299, 2490)).toBe(31)
  })

  it('returns 0 when the annual plan saves nothing', () => {
    expect(annualSavingsPercent(100, 1200)).toBe(0)
    expect(annualSavingsPercent(100, 1500)).toBe(0)
  })

  it('returns 0 when the monthly price is missing', () => {
    expect(annualSavingsPercent(0, 1000)).toBe(0)
  })
})

describe('monthlyEquivalent', () => {
  it('rounds the annual price divided by twelve', () => {
    expect(monthlyEquivalent(2490)).toBe(208)
  })
})
