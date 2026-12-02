const MONTHS_PER_YEAR = 12

/** Porcentaje que ahorra el plan anual frente a pagar 12 meses. Nunca negativo. */
export function annualSavingsPercent(monthlyPrice: number, annualPrice: number): number {
  if (monthlyPrice <= 0) return 0
  const fullYear = monthlyPrice * MONTHS_PER_YEAR
  const savings = Math.round((1 - annualPrice / fullYear) * 100)
  return Math.max(0, savings)
}

/** Precio anual expresado por mes, redondeado: 2490 → 208. */
export function monthlyEquivalent(annualPrice: number): number {
  return Math.round(annualPrice / MONTHS_PER_YEAR)
}
