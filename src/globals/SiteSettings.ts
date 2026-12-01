import type { GlobalConfig } from 'payload'

import { adminsOnly } from '@/access/roles'
import { revalidateGlobalAfterChange } from '@/hooks/revalidateSite'

/** Datos generales del sitio: instructora, contacto y redes. Editable por la clienta. */
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Datos del sitio',
  admin: { group: 'Configuración' },
  access: {
    read: () => true,
    update: adminsOnly,
  },
  hooks: { afterChange: [revalidateGlobalAfterChange] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Instructora',
          fields: [
            { name: 'instructorName', label: 'Nombre', type: 'text', required: true },
            {
              name: 'instructorTagline',
              label: 'Frase corta',
              type: 'text',
              admin: { description: 'Aparece bajo el nombre. Ej.: "Instructora certificada de Hatha y Vinyasa".' },
            },
            { name: 'instructorPhoto', label: 'Foto', type: 'upload', relationTo: 'media' },
            { name: 'bio', label: 'Biografía', type: 'richText' },
          ],
        },
        {
          label: 'Contacto',
          fields: [
            { name: 'contactEmail', label: 'Correo de contacto', type: 'email' },
            {
              name: 'whatsapp',
              label: 'WhatsApp',
              type: 'text',
              admin: { description: 'Con código de país, solo números. Ej.: 5215512345678' },
              validate: (value: unknown) =>
                value == null || value === '' || /^\d{10,15}$/.test(String(value))
                  ? true
                  : 'Escribe solo números, con código de país (10 a 15 dígitos).',
            },
            { name: 'instagram', label: 'Usuario de Instagram', type: 'text', admin: { description: 'Sin @' } },
          ],
        },
      ],
    },
  ],
}
