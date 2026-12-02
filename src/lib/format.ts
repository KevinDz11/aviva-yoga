export type Currency = 'mxn' | 'usd'

const MINUTES_PER_HOUR = 60

const priceFormatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

/** 499 → "$499 MXN". Usa coma de miles, como se acostumbra en México. */
export function formatPrice(amount: number, currency: Currency): string {
  if (amount === 0) return 'Gratis'
  return `$${priceFormatter.format(amount)} ${currency.toUpperCase()}`
}

/** 95 → "1 h 35 min". */
export function formatDuration(minutes: number | null | undefined): string {
  if (!minutes || minutes <= 0) return ''
  const hours = Math.floor(minutes / MINUTES_PER_HOUR)
  const rest = minutes % MINUTES_PER_HOUR
  if (hours === 0) return `${rest} min`
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`
}

const LEVEL_LABELS: Record<string, string> = {
  all: 'Todos los niveles',
  beginner: 'Principiante',
  intermediate: 'Intermedio',
  advanced: 'Avanzado',
}

export function levelLabel(level: string): string {
  return LEVEL_LABELS[level] ?? level
}
