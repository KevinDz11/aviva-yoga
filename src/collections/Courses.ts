import type { CollectionConfig, FieldHook } from 'payload'

import { adminsOnly, publishedOrAdmin } from '@/access/roles'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidateSite'
import { slugify } from '@/lib/slugify'

const slugFromTitle: FieldHook = ({ value, data }) => {
  if (typeof value === 'string' && value.trim() !== '') return slugify(value)
  return typeof data?.title === 'string' ? slugify(data.title) : value
}

export const Courses: CollectionConfig = {
  slug: 'courses',
  labels: { singular: 'Curso', plural: 'Cursos' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'level', 'priceMxn', 'published'],
    group: 'Contenido',
  },
  access: {
    read: publishedOrAdmin,
    create: adminsOnly,
    update: adminsOnly,
    delete: adminsOnly,
  },
  hooks: { afterChange: [revalidateAfterChange], afterDelete: [revalidateAfterDelete] },
  fields: [
    { name: 'title', label: 'Título', type: 'text', required: true },
    {
      name: 'slug',
      label: 'URL',
      type: 'text',
      unique: true,
      index: true,
      hooks: { beforeValidate: [slugFromTitle] },
      admin: {
        position: 'sidebar',
        description: 'Se genera sola a partir del título. Ej.: "yoga-para-principiantes".',
      },
    },
    {
      name: 'published',
      label: 'Publicado',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Solo los cursos publicados aparecen en el sitio.' },
    },
    {
      name: 'shortDescription',
      label: 'Descripción corta',
      type: 'textarea',
      required: true,
      maxLength: 200,
      admin: { description: 'Aparece en el catálogo. Máximo 200 caracteres.' },
    },
    { name: 'description', label: 'Descripción completa', type: 'richText' },
    { name: 'coverImage', label: 'Imagen de portada', type: 'upload', relationTo: 'media' },
    {
      name: 'level',
      label: 'Nivel',
      type: 'select',
      required: true,
      defaultValue: 'all',
      options: [
        { label: 'Todos los niveles', value: 'all' },
        { label: 'Principiante', value: 'beginner' },
        { label: 'Intermedio', value: 'intermediate' },
        { label: 'Avanzado', value: 'advanced' },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'priceMxn',
          label: 'Precio (MXN)',
          type: 'number',
          required: true,
          min: 0,
          admin: { description: 'Pesos enteros, sin centavos. Ej.: 499', step: 1 },
        },
        {
          name: 'priceUsd',
          label: 'Precio (USD)',
          type: 'number',
          required: true,
          min: 0,
          admin: { description: 'Dólares enteros para compras fuera de México. Ej.: 29', step: 1 },
        },
      ],
    },
    {
      name: 'lessons',
      label: 'Lecciones',
      type: 'join',
      collection: 'lessons',
      on: 'course',
      defaultSort: 'order',
    },
  ],
}
