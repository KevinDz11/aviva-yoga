import type { CollectionConfig } from 'payload'

import { adminsOnly, adminsOrOwner } from '@/access/roles'

/**
 * Compras de cursos individuales. Solo el webhook de Stripe (fase 4, usando la API local
 * con overrideAccess) o una administradora pueden crearlas o cambiarlas. Una alumna solo
 * puede leer las suyas.
 */
export const Purchases: CollectionConfig = {
  slug: 'purchases',
  labels: { singular: 'Compra', plural: 'Compras' },
  admin: {
    defaultColumns: ['customer', 'course', 'status', 'amount', 'currency', 'createdAt'],
    group: 'Ventas',
  },
  access: {
    read: adminsOrOwner('customer'),
    create: adminsOnly,
    update: adminsOnly,
    delete: adminsOnly,
  },
  fields: [
    {
      name: 'customer',
      label: 'Alumna',
      type: 'relationship',
      relationTo: 'customers',
      required: true,
      index: true,
    },
    { name: 'course', label: 'Curso', type: 'relationship', relationTo: 'courses', required: true },
    {
      name: 'status',
      label: 'Estado',
      type: 'select',
      required: true,
      defaultValue: 'pending',
      options: [
        { label: 'Pendiente', value: 'pending' },
        { label: 'Pagada', value: 'paid' },
        { label: 'Reembolsada', value: 'refunded' },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'amount',
          label: 'Monto (centavos)',
          type: 'number',
          required: true,
          min: 0,
          admin: { description: 'Tal como lo reporta Stripe, en centavos.' },
        },
        {
          name: 'currency',
          label: 'Moneda',
          type: 'select',
          required: true,
          options: [
            { label: 'MXN', value: 'mxn' },
            { label: 'USD', value: 'usd' },
          ],
        },
      ],
    },
    {
      name: 'stripeCheckoutSessionId',
      label: 'ID de sesión de Stripe',
      type: 'text',
      unique: true,
      index: true,
      admin: { readOnly: true },
    },
  ],
}
