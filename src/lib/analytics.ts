/**
 * Google Analytics 4 helpers (client side).
 * Google's script is only requested on the production domain, with a Measurement ID set, AFTER the visitor accepts.
 * Before that (or after Decline) nothing is sent to Google at all.
 * Never pass names, emails, phone numbers or message text to these functions.
 */
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }
}

export const CONSENT_COOKIE = 'cc_consent'
export const OPEN_COOKIE_SETTINGS_EVENT = 'cc:open-cookie-settings'

export const CONSENT_CHANGED_EVENT = 'cc:consent-changed'

export type Consent = 'granted' | 'denied'

export const track = (event: string, params: Record<string, string | number> = {}) => {
  // Without consent nothing is recorded, not even queued for later.
  if (typeof window !== 'undefined' && readConsent() === 'granted') window.gtag?.('event', event, params)
}

export const readConsent = (): Consent | null => {
  if (typeof document === 'undefined') return null
  const m = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=(granted|denied)`))
  return (m?.[1] as Consent) || null
}

export const hasGPC = () =>
  typeof navigator !== 'undefined' && (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true

export const saveConsent = (value: Consent) => {
  const secure = location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${CONSENT_COOKIE}=${value}; Max-Age=${60 * 60 * 24 * 365}; Path=/; SameSite=Lax${secure}`
  window.gtag?.('consent', 'update', { analytics_storage: value })
  window.dispatchEvent(new Event(CONSENT_CHANGED_EVENT))
}

/** Runs inline before GA loads: sets Consent Mode v2 defaults (everything denied unless the visitor already accepted). */
export const consentDefaultsScript = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;
var m=document.cookie.match(/(?:^|; )${CONSENT_COOKIE}=(granted|denied)/);var gpc=navigator.globalPrivacyControl===true;
gtag('consent','default',{analytics_storage:(m&&m[1]==='granted'&&!gpc)?'granted':'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});`
