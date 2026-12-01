import { describe, expect, it } from 'vitest'

import {
  adminsOnly,
  adminsOrOwner,
  adminsOrSelf,
  isAdmin,
  publishedOrAdmin,
} from '@/access/roles'

type FakeUser = { id: string; collection: 'users' | 'customers' } | null

// Payload access functions only read `req.user`; the rest of the args are irrelevant here.
const call = (fn: (args: never) => unknown, user: FakeUser) =>
  fn({ req: { user } } as never)

const admin: FakeUser = { id: 'a1', collection: 'users' }
const customer: FakeUser = { id: 'u1', collection: 'customers' }

describe('isAdmin', () => {
  it('is true only for users of the admin collection', () => {
    expect(isAdmin(admin)).toBe(true)
    expect(isAdmin(customer)).toBe(false)
    expect(isAdmin(null)).toBe(false)
  })
})

describe('adminsOnly', () => {
  it('allows admins and blocks everyone else', () => {
    expect(call(adminsOnly, admin)).toBe(true)
    expect(call(adminsOnly, customer)).toBe(false)
    expect(call(adminsOnly, null)).toBe(false)
  })
})

describe('adminsOrSelf', () => {
  it('gives admins full access', () => {
    expect(call(adminsOrSelf, admin)).toBe(true)
  })

  it('limits a customer to their own document', () => {
    expect(call(adminsOrSelf, customer)).toEqual({ id: { equals: 'u1' } })
  })

  it('blocks anonymous visitors', () => {
    expect(call(adminsOrSelf, null)).toBe(false)
  })
})

describe('adminsOrOwner', () => {
  const access = adminsOrOwner('customer')

  it('gives admins full access', () => {
    expect(call(access, admin)).toBe(true)
  })

  it('limits a customer to documents they own', () => {
    expect(call(access, customer)).toEqual({ customer: { equals: 'u1' } })
  })

  it('blocks anonymous visitors', () => {
    expect(call(access, null)).toBe(false)
  })
})

describe('publishedOrAdmin', () => {
  it('shows everything to admins', () => {
    expect(call(publishedOrAdmin, admin)).toBe(true)
  })

  it('shows only published documents to everyone else', () => {
    expect(call(publishedOrAdmin, customer)).toEqual({ published: { equals: true } })
    expect(call(publishedOrAdmin, null)).toEqual({ published: { equals: true } })
  })
})
