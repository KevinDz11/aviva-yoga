import type { CollectionConfig } from 'payload'

import { adminsOnly, adminsOrOwner } from '@/access/roles'

/** Membresías mensuales o anuales. Se sincronizan desde los webhooks de Stripe (fase 4). */
export const Subscriptions: CollectionConfig = {
  slug: 'subscriptions',
  labels: { singular: 'Membresía', plural: 'Membresías' },
  admin: {
    defaultColumns: ['customer', 'plan', 'status', 'currentPeriodEnd'],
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
    {
      name: 'plan',
      label: 'Plan',
      type: 'select',
      required: true,
      options: [
        { label: 'Mensual', value: 'monthly' },
        { label: 'Anual', value: 'annual' },
      ],
    },
    {
      name: 'status',
      label: 'Estado',
      type: 'select',
      required: true,
      // Mismos valores que Stripe; ver src/lib/entitlements.ts para cuáles dan acceso.
      options: [
        { label: 'Activa', value: 'active' },
        { label: 'En prueba', value: 'trialing' },
        { label: 'Pago atrasado', value: 'past_due' },
        { label: 'Cancelada', value: 'canceled' },
        { label: 'Sin pagar', value: 'unpaid' },
        { label: 'Incompleta', value: 'incomplete' },
      ],
    },
    {
      name: 'currentPeriodEnd',
      label: 'Vigente hasta',
      type: 'date',
      required: true,
      admin: { date: { pickerAppearance: 'dayAndTime' } },
    },
    {
      name: 'cancelAtPeriodEnd',
      label: 'Se cancela al terminar el periodo',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'stripeSubscriptionId',
      label: 'ID de suscripción en Stripe',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: { readOnly: true },
    },
  ],
}
