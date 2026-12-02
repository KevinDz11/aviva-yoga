/**
 * Preguntas frecuentes. BORRADOR: las respuestas marcadas como "por confirmar" dependen de
 * decisiones pendientes de la clienta (reembolsos, facturación). Revisar antes de lanzar.
 */
export interface FaqItem {
  readonly question: string
  readonly answer: string
}

export const FAQ: readonly FaqItem[] = [
  {
    question: '¿Cómo funcionan los cursos?',
    answer:
      'Cada curso está formado por clases en video que puedes ver cuando quieras, desde tu celular, tablet o computadora. Avanzas a tu ritmo y tu progreso se guarda.',
  },
  {
    question: '¿Puedo probar antes de pagar?',
    answer:
      'Sí. La primera clase de cada curso es gratis: puedes verla sin pagar para saber si el curso es para ti.',
  },
  {
    question: '¿Qué diferencia hay entre comprar un curso y la membresía?',
    answer:
      'Al comprar un curso pagas una sola vez y accedes a ese curso. Con la membresía (mensual o anual) accedes a todos los cursos del catálogo, incluidos los nuevos, mientras tu membresía esté activa.',
  },
  {
    question: '¿Puedo cancelar la membresía?',
    answer:
      'Sí, cuando quieras desde tu cuenta. Conservas el acceso hasta el final del periodo que ya pagaste.',
  },
  {
    question: '¿Qué formas de pago aceptan?',
    answer:
      'Tarjetas de crédito y débito. Para comprar cursos individuales desde México también podrás pagar en efectivo en OXXO.',
  },
  {
    question: '¿Necesito experiencia previa?',
    answer:
      'No. Cada curso indica su nivel. Si es tu primera vez, te recomendamos empezar por un curso para principiantes.',
  },
  {
    question: '¿Tienen política de reembolso?',
    answer: 'Sí. Los detalles se publicarán en la Política de reembolsos antes de abrir las ventas.',
  },
]
