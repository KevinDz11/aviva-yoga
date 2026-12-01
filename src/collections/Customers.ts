import type { CollectionConfig } from 'payload'

import { adminFieldOnly } from '@/access/fields'
import { adminsOnly, adminsOrSelf } from '@/access/roles'

/** Alumnas: se registran en el sitio público para comprar y ver cursos. */
export const Customers: CollectionConfig = {
  slug: 'customers',
  labels: { singular: 'Alumna', plural: 'Alumnas' },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'name', 'createdAt'],
    group: 'Ventas',
  },
  auth: true,
  access: {
    // Registro abierto desde el sitio; los campos sensibles están protegidos abajo.
    create: () => true,
    read: adminsOrSelf,
    update: adminsOrSelf,
    delete: adminsOnly,
  },
  fields: [
    { name: 'name', label: 'Nombre', type: 'text' },
    {
      name: 'stripeCustomerId',
      label: 'ID de cliente en Stripe',
      type: 'text',
      index: true,
      access: { create: adminFieldOnly, read: adminFieldOnly, update: adminFieldOnly },
      admin: { readOnly: true },
    },
  ],
}
