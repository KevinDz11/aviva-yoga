/**
 * Reglas de acceso al contenido. Funciones puras: no tocan la base de datos,
 * reciben lo que el usuario ya tiene (compras y suscripciones) y deciden.
 *
 * Una lección se puede ver si:
 *   - es vista previa gratuita (primera clase de cada curso), o
 *   - el usuario tiene una membresía activa y vigente, o
 *   - el usuario compró ese curso y el pago está confirmado.
 */

export type PurchaseStatus = 'pending' | 'paid' | 'refunded'

export type SubscriptionStatus =
  | 'active'
  | 'trialing'
  | 'past_due'
  | 'canceled'
  | 'unpaid'
  | 'incomplete'

export interface PurchaseRecord {
  readonly courseId: string
  readonly status: PurchaseStatus
}

export interface SubscriptionRecord {
  readonly status: SubscriptionStatus
  readonly currentPeriodEnd: Date
}

export interface AccessContext {
  readonly now: Date
  readonly purchases: readonly PurchaseRecord[]
  readonly subscriptions: readonly SubscriptionRecord[]
}

export interface LessonAccessInfo {
  readonly courseId: string
  readonly isFreePreview: boolean
}

// `past_due` no cuenta: si falla el cobro, el acceso se pausa hasta que Stripe lo regularice.
const MEMBERSHIP_GRANTING_STATUSES: ReadonlySet<SubscriptionStatus> = new Set(['active', 'trialing'])

export function hasActiveMembership(ctx: AccessContext): boolean {
  return ctx.subscriptions.some(
    (sub) =>
      MEMBERSHIP_GRANTING_STATUSES.has(sub.status) &&
      sub.currentPeriodEnd.getTime() > ctx.now.getTime(),
  )
}

export function hasCourseAccess(courseId: string, ctx: AccessContext): boolean {
  if (hasActiveMembership(ctx)) return true
  return ctx.purchases.some((p) => p.courseId === courseId && p.status === 'paid')
}

/** `ctx` es null cuando la persona no inició sesión. */
export function canWatchLesson(lesson: LessonAccessInfo, ctx: AccessContext | null): boolean {
  if (lesson.isFreePreview) return true
  if (!ctx) return false
  return hasCourseAccess(lesson.courseId, ctx)
}
