import type { Metadata } from 'next'

import { LegalPlaceholder } from '@/components/site/LegalPlaceholder'

export const metadata: Metadata = { title: 'Términos y condiciones' }

export default function TermsPage() {
  return (
    <LegalPlaceholder
      title="Términos y condiciones"
      summary="Las reglas de uso del sitio, de los cursos y de la membresía."
    />
  )
}
