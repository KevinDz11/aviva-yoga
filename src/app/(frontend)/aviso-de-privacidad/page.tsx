import type { Metadata } from 'next'

import { LegalPlaceholder } from '@/components/site/LegalPlaceholder'

export const metadata: Metadata = { title: 'Aviso de privacidad' }

export default function PrivacyPage() {
  return (
    <LegalPlaceholder
      title="Aviso de privacidad"
      summary="Cómo recabamos, usamos y protegemos tus datos personales, conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares."
    />
  )
}
