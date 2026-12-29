import { revalidatePath } from 'next/cache'

/**
 * Clear the cached pages after an edit in the CMS so changes show up right away.
 * Safe to call outside a Next.js request (e.g. the seed script) — it just does nothing.
 */
export const revalidateSite = () => {
  try {
    revalidatePath('/', 'layout')
  } catch {
    // not running inside Next.js (seed / migrate scripts)
  }
}

export const afterChangeRevalidate = () => {
  revalidateSite()
}
