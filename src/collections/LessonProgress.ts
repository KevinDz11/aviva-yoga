import type { CollectionBeforeChangeHook, CollectionConfig } from 'payload'

import { adminsOnly, adminsOrOwner, isAdmin } from '@/access/roles'

/** Una alumna solo puede registrar progreso a su nombre, aunque envíe otro `customer`. */
const forceOwnCustomer: CollectionBeforeChangeHook = ({ data, req }) => {
  if (isAdmin(req.user) || !req.user) return data
  return { ...data, customer: req.user.id }
}

export const LessonProgress: CollectionConfig = {
  slug: 'lesson-progress',
  labels: { singular: 'Progreso', plural: 'Progreso de lecciones' },
  admin: {
    defaultColumns: ['customer', 'lesson', 'completed', 'updatedAt'],
    group: 'Ventas',
  },
  access: {
    read: adminsOrOwner('customer'),
    create: ({ req }) => Boolean(req.user),
    update: adminsOrOwner('customer'),
    delete: adminsOnly,
  },
  hooks: { beforeChange: [forceOwnCustomer] },
  indexes: [{ fields: ['customer', 'lesson'], unique: true }],
  fields: [
    {
      name: 'customer',
      label: 'Alumna',
      type: 'relationship',
      relationTo: 'customers',
      required: true,
      index: true,
    },
    { name: 'lesson', label: 'Lección', type: 'relationship', relationTo: 'lessons', required: true },
    { name: 'secondsWatched', label: 'Segundos vistos', type: 'number', min: 0, defaultValue: 0 },
    { name: 'completed', label: 'Completada', type: 'checkbox', defaultValue: false },
  ],
}
