import type { Access, Where } from 'payload'

/**
 * Hay dos tipos de cuenta:
 *   - `users`: administradoras del panel (la instructora y el desarrollador).
 *   - `customers`: alumnas que compran cursos.
 */
export const ADMIN_COLLECTION = 'users'

type MaybeUser = { id: string | number; collection?: string } | null | undefined

export function isAdmin(user: MaybeUser): boolean {
  return user?.collection === ADMIN_COLLECTION
}

export const adminsOnly: Access = ({ req }) => isAdmin(req.user)

/** Admins ven todo; una alumna solo su propio documento (colección `customers`). */
export const adminsOrSelf: Access = ({ req }) => {
  if (isAdmin(req.user)) return true
  if (!req.user) return false
  return { id: { equals: req.user.id } }
}

/** Admins ven todo; una alumna solo los documentos donde `field` apunta a ella. */
export function adminsOrOwner(field: string): Access {
  return ({ req }) => {
    if (isAdmin(req.user)) return true
    if (!req.user) return false
    const ownedByUser: Where = { [field]: { equals: req.user.id } }
    return ownedByUser
  }
}

/** Contenido público solo si está publicado; los admins ven también borradores. */
export const publishedOrAdmin: Access = ({ req }) => {
  if (isAdmin(req.user)) return true
  return { published: { equals: true } }
}
