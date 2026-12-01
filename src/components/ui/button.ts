type ButtonVariant = 'primary' | 'secondary' | 'inverse'

const BASE =
  'label-extended inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs ' +
  'transition-[background-color,color,transform] duration-200 active:scale-[0.98] ' +
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracota'

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-verde text-marfil hover:bg-vino',
  secondary: 'border border-verde/30 text-verde hover:border-verde hover:bg-verde hover:text-marfil',
  inverse: 'bg-marfil text-verde hover:bg-marfil-200',
}

/** Clases de botón de la marca, para usar en <Link>, <a> o <button>. */
export function buttonClasses(variant: ButtonVariant = 'primary', extra = ''): string {
  return `${BASE} ${VARIANTS[variant]} ${extra}`.trim()
}
