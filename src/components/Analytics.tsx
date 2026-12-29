'use client'

import { GoogleAnalytics } from '@next/third-parties/google'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

import { CONSENT_CHANGED_EVENT, hasGPC, OPEN_COOKIE_SETTINGS_EVENT, readConsent, saveConsent, track } from '@/lib/analytics'

/** Tracks every tel: and mailto: click, tagged with where on the page it happened (nearest data-location). */
function useLinkTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="tel:"], a[href^="mailto:"]') as HTMLAnchorElement | null
      if (!a) return
      const location = (a.closest('[data-location]') as HTMLElement | null)?.dataset.location || 'page_body'
      track(a.href.startsWith('tel:') ? 'click_to_call' : 'click_email', { location })
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])
}

function CookieBanner() {
  const [open, setOpen] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const focusOnOpen = useRef(false)

  useEffect(() => {
    // Global Privacy Control counts as Decline: no banner, nothing collected.
    if (hasGPC()) {
      if (readConsent() !== 'denied') saveConsent('denied')
    } else if (!readConsent()) {
      setOpen(true)
    }
    const reopen = () => {
      focusOnOpen.current = true
      setOpen(true)
    }
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen)
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen)
  }, [])

  useEffect(() => {
    if (open && focusOnOpen.current) {
      headingRef.current?.focus()
      focusOnOpen.current = false
    }
  }, [open])

  if (!open) return null
  const choose = (value: 'granted' | 'denied') => {
    const withdrawn = value === 'denied' && readConsent() === 'granted'
    saveConsent(value)
    setOpen(false)
    if (withdrawn) {
      // Remove the Analytics cookies and reload so its script is gone from the page.
      for (const c of document.cookie.split('; ')) {
        const name = c.split('=')[0]
        if (!name.startsWith('_ga')) continue
        for (const domain of ['', `; Domain=${location.hostname.replace(/^www\./, '.')}`])
          document.cookie = `${name}=; Max-Age=0; Path=/${domain}`
      }
      location.reload()
    }
  }
  return (
    <section className="cookie-banner" aria-labelledby="cookie-banner-title">
      <div className="cookie-banner__text">
        <h2 id="cookie-banner-title" ref={headingRef} tabIndex={-1}>
          Cookies
        </h2>
        <p>
          We&rsquo;d like to use analytics cookies to understand how visitors use this site. Nothing is collected unless you
          accept. <Link href="/privacy/">Privacy Policy</Link>
        </p>
      </div>
      <div className="cookie-banner__actions">
        <button type="button" className="btn" onClick={() => choose('denied')}>
          Decline
        </button>
        <button type="button" className="btn" onClick={() => choose('granted')}>
          Accept
        </button>
      </div>
    </section>
  )
}

export function Analytics({ gaId }: { gaId: string }) {
  useLinkTracking()
  const [accepted, setAccepted] = useState(false)
  useEffect(() => {
    const sync = () => setAccepted(readConsent() === 'granted' && !hasGPC())
    sync()
    window.addEventListener(CONSENT_CHANGED_EVENT, sync)
    return () => window.removeEventListener(CONSENT_CHANGED_EVENT, sync)
  }, [])
  return (
    <>
      {accepted && <GoogleAnalytics gaId={gaId} />}
      <CookieBanner />
    </>
  )
}

export function CookieSettingsButton() {
  return (
    <button type="button" className="footer__linkbtn" onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))}>
      Cookie settings
    </button>
  )
}
