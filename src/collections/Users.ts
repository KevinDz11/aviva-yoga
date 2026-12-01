import type { CollectionConfig } from 'payload'

import { adminsOnly } from '@/access/roles'

/** Cuentas del panel de administración (instructora y desarrollador). No son alumnas. */
export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Administradora', plural: 'Administradoras' },
  admin: {
    useAsTitle: 'email',
    group: 'Configuración',
  },
  auth: true,
  access: {
    read: adminsOnly,
    create: adminsOnly,
    update: adminsOnly,
    delete: adminsOnly,
  },
  fields: [{ name: 'name', label: 'Nombre', type: 'text' }],
}
