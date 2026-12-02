export interface NavItem {
  readonly href: string
  readonly label: string
}

export const MAIN_NAV: readonly NavItem[] = [
  { href: '/cursos', label: 'Cursos' },
  { href: '/membresia', label: 'Membresía' },
  { href: '/sobre', label: 'Sobre Áviva' },
  { href: '/preguntas-frecuentes', label: 'Preguntas' },
]

export const LEGAL_NAV: readonly NavItem[] = [
  { href: '/aviso-de-privacidad', label: 'Aviso de privacidad' },
  { href: '/terminos', label: 'Términos y condiciones' },
  { href: '/reembolsos', label: 'Política de reembolsos' },
]
