import { describe, expect, it } from 'vitest'

import {
  type AccessContext,
  canWatchLesson,
  hasActiveMembership,
  hasCourseAccess,
} from '@/lib/entitlements'

const NOW = new Date('2026-12-01T12:00:00Z')
const TOMORROW = new Date('2026-12-02T12:00:00Z')
const YESTERDAY = new Date('2026-11-30T12:00:00Z')

const emptyContext = (overrides: Partial<AccessContext> = {}): AccessContext => ({
  now: NOW,
  purchases: [],
  subscriptions: [],
  ...overrides,
})

describe('hasActiveMembership', () => {
  it('is true for an active subscription whose period has not ended', () => {
    const ctx = emptyContext({ subscriptions: [{ status: 'active', currentPeriodEnd: TOMORROW }] })
    expect(hasActiveMembership(ctx)).toBe(true)
  })

  it('is true while trialing', () => {
    const ctx = emptyContext({ subscriptions: [{ status: 'trialing', currentPeriodEnd: TOMORROW }] })
    expect(hasActiveMembership(ctx)).toBe(true)
  })

  it('is false when the period already ended', () => {
    const ctx = emptyContext({ subscriptions: [{ status: 'active', currentPeriodEnd: YESTERDAY }] })
    expect(hasActiveMembership(ctx)).toBe(false)
  })

  it('is false exactly at the end of the period', () => {
    const ctx = emptyContext({ subscriptions: [{ status: 'active', currentPeriodEnd: NOW }] })
    expect(hasActiveMembership(ctx)).toBe(false)
  })

  it.each(['canceled', 'past_due', 'unpaid', 'incomplete'] as const)(
    'is false for a %s subscription',
    (status) => {
      const ctx = emptyContext({ subscriptions: [{ status, currentPeriodEnd: TOMORROW }] })
      expect(hasActiveMembership(ctx)).toBe(false)
    },
  )

  it('is true if any of several subscriptions is active', () => {
    const ctx = emptyContext({
      subscriptions: [
        { status: 'canceled', currentPeriodEnd: YESTERDAY },
        { status: 'active', currentPeriodEnd: TOMORROW },
      ],
    })
    expect(hasActiveMembership(ctx)).toBe(true)
  })
})

describe('hasCourseAccess', () => {
  it('is true with a paid purchase of that course', () => {
    const ctx = emptyContext({ purchases: [{ courseId: 'c1', status: 'paid' }] })
    expect(hasCourseAccess('c1', ctx)).toBe(true)
  })

  it('is false with a paid purchase of a different course', () => {
    const ctx = emptyContext({ purchases: [{ courseId: 'c2', status: 'paid' }] })
    expect(hasCourseAccess('c1', ctx)).toBe(false)
  })

  it.each(['pending', 'refunded'] as const)('is false when the purchase is %s', (status) => {
    const ctx = emptyContext({ purchases: [{ courseId: 'c1', status }] })
    expect(hasCourseAccess('c1', ctx)).toBe(false)
  })

  it('is true for any course with an active membership', () => {
    const ctx = emptyContext({ subscriptions: [{ status: 'active', currentPeriodEnd: TOMORROW }] })
    expect(hasCourseAccess('any-course', ctx)).toBe(true)
  })
})

describe('canWatchLesson', () => {
  const previewLesson = { courseId: 'c1', isFreePreview: true }
  const paidLesson = { courseId: 'c1', isFreePreview: false }

  it('lets anonymous visitors watch a free preview lesson', () => {
    expect(canWatchLesson(previewLesson, null)).toBe(true)
  })

  it('blocks anonymous visitors from a paid lesson', () => {
    expect(canWatchLesson(paidLesson, null)).toBe(false)
  })

  it('blocks a signed-in customer without purchase or membership', () => {
    expect(canWatchLesson(paidLesson, emptyContext())).toBe(false)
  })

  it('allows a customer who bought the course', () => {
    const ctx = emptyContext({ purchases: [{ courseId: 'c1', status: 'paid' }] })
    expect(canWatchLesson(paidLesson, ctx)).toBe(true)
  })

  it('allows a customer with an active membership', () => {
    const ctx = emptyContext({ subscriptions: [{ status: 'active', currentPeriodEnd: TOMORROW }] })
    expect(canWatchLesson(paidLesson, ctx)).toBe(true)
  })
})
