import type { FieldAccess } from 'payload'

import { isAdmin } from './roles'

/** Campo visible/editable solo para administradoras (IDs de Stripe, IDs de video, etc.). */
export const adminFieldOnly: FieldAccess = ({ req }) => isAdmin(req.user)
