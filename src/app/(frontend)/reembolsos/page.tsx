import type { Metadata } from 'next'

import { LegalPlaceholder } from '@/components/site/LegalPlaceholder'

export const metadata: Metadata = { title: 'Política de reembolsos' }

export default function RefundsPage() {
  return (
    <LegalPlaceholder
      title="Política de reembolsos"
      summary="En qué casos y cómo puedes solicitar un reembolso por un curso o una membresía."
    />
  )
}
