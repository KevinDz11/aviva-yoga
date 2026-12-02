import type { CollectionConfig } from 'payload'

import { adminFieldOnly } from '@/access/fields'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidateSite'
import { adminsOnly } from '@/access/roles'

/**
 * Lecciones de un curso. El temario (título, duración) es público porque ayuda a vender;
 * el ID del video NO: solo lo leen las administradoras. El acceso al video se entrega
 * en la fase 5 con URLs firmadas de Bunny tras validar `canWatchLesson`.
 */
export const Lessons: CollectionConfig = {
  slug: 'lessons',
  labels: { singular: 'Lección', plural: 'Lecciones' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'course', 'module', 'order', 'isFreePreview'],
    group: 'Contenido',
  },
  defaultSort: 'order',
  access: {
    read: () => true,
    create: adminsOnly,
    update: adminsOnly,
    delete: adminsOnly,
  },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'title', label: 'Título', type: 'text', required: true },
    {
      name: 'course',
      label: 'Curso',
      type: 'relationship',
      relationTo: 'courses',
      required: true,
      index: true,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'module',
          label: 'Módulo',
          type: 'text',
          admin: { description: 'Para agrupar el temario. Ej.: "Semana 1".' },
        },
        {
          name: 'order',
          label: 'Orden',
          type: 'number',
          required: true,
          defaultValue: 1,
          min: 1,
          admin: { description: '1 = primera lección del curso.' },
        },
        { name: 'durationMinutes', label: 'Duración (min)', type: 'number', min: 0 },
      ],
    },
    {
      name: 'isFreePreview',
      label: 'Clase de prueba gratuita',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Cualquier visitante puede verla sin pagar. Normalmente la primera.' },
    },
    { name: 'description', label: 'Descripción', type: 'textarea' },
    {
      name: 'bunnyVideoId',
      label: 'ID del video en Bunny Stream',
      type: 'text',
      access: { read: adminFieldOnly, create: adminFieldOnly, update: adminFieldOnly },
    },
    {
      name: 'resources',
      label: 'Material descargable',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
    },
  ],
}
