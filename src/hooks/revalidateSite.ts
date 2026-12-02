import { revalidatePath } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
  RequestContext,
} from 'payload'

/**
 * Cuando la clienta guarda un curso, una lección o la configuración, las páginas públicas
 * se regeneran de inmediato. Los scripts que corren fuera de Next (seed, tests) pasan
 * `context.disableRevalidate` porque ahí no existe la caché de Next.
 */
function revalidatePublicSite(context: RequestContext): void {
  if (context.disableRevalidate) return
  revalidatePath('/', 'layout')
}

export const revalidateAfterChange: CollectionAfterChangeHook = ({ doc, req }) => {
  revalidatePublicSite(req.context)
  return doc
}

export const revalidateAfterDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  revalidatePublicSite(req.context)
  return doc
}

export const revalidateGlobalAfterChange: GlobalAfterChangeHook = ({ doc, req }) => {
  revalidatePublicSite(req.context)
  return doc
}
