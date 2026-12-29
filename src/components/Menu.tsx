'use client'

import Link from 'next/link'
import { useEffect, useId, useRef, useState } from 'react'

/** Full-screen menu: aria-expanded button, Escape to close, focus kept inside while open and returned on close. */
type Item = { href: string; label: string }

export function Menu({ main, services, phone }: { main: Item[]; services: Item[]; phone: Item }) {
  const [open, setOpen] = useState(false)
  const openRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const panelId = useId()

  const close = (returnFocus: boolean) => {
    setOpen(false)
    if (returnFocus) openRef.current?.focus()
  }

  useEffect(() => {
    if (!open) return
    const focusables = () => Array.from(panelRef.current?.querySelectorAll<HTMLElement>('a[href], button') || [])
    focusables()[0]?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setOpen(false)
        openRef.current?.focus()
      } else if (e.key === 'Tab') {
        const list = focusables()
        const first = list[0]
        const last = list[list.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <button ref={openRef} type="button" className="menu-btn" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(true)}>
        <svg aria-hidden="true" width="30" height="16" viewBox="0 0 30 16">
          <path d="M0 2h30M0 14h30" stroke="currentColor" strokeWidth="3" />
        </svg>
        Menu
      </button>
      <div ref={panelRef} id={panelId} className="menu" role="dialog" aria-modal="true" aria-label="Menu" hidden={!open}>
        <button type="button" className="menu-btn" onClick={() => close(true)}>
          <svg aria-hidden="true" width="30" height="20" viewBox="0 0 30 20">
            <path d="M6 1l18 18M24 1L6 19" stroke="currentColor" strokeWidth="3" />
          </svg>
          Close
        </button>
        <nav aria-label="Main" data-location="menu">
          <ul className="menu__main">
            {main.map((i) => (
              <li key={i.href}>
                <Link href={i.href} onClick={() => close(false)}>
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="menu__more">
            {services.map((i) => (
              <li key={i.href}>
                <Link href={i.href} onClick={() => close(false)}>
                  {i.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={phone.href}>{phone.label}</a>
            </li>
          </ul>
        </nav>
      </div>
    </>
  )
}
