import type { GlobalConfig } from 'payload'

import { adminsOnly } from '@/access/roles'
import { revalidateGlobalAfterChange } from '@/hooks/revalidateSite'

/** Precios y beneficios de la membresía (acceso a todos los cursos). Editable por la clienta. */
export const Membership: GlobalConfig = {
  slug: 'membership',
  label: 'Membresía',
  admin: { group: 'Configuración' },
  access: {
    read: () => true,
    update: adminsOnly,
  },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    {
      name: 'enabled',
      label: 'Mostrar membresía en el sitio',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      type: 'row',
      fields: [
        { name: 'monthlyPriceMxn', label: 'Mensual (MXN)', type: 'number', min: 0, required: true },
        { name: 'monthlyPriceUsd', label: 'Mensual (USD)', type: 'number', min: 0, required: true },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'annualPriceMxn', label: 'Anual (MXN)', type: 'number', min: 0, required: true },
        { name: 'annualPriceUsd', label: 'Anual (USD)', type: 'number', min: 0, required: true },
      ],
    },
    {
      name: 'benefits',
      label: 'Beneficios',
      type: 'array',
      labels: { singular: 'Beneficio', plural: 'Beneficios' },
      fields: [{ name: 'text', label: 'Texto', type: 'text', required: true }],
    },
  ],
}
