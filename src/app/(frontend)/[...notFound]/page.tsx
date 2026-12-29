import { notFound } from 'next/navigation'

/** Sends unknown URLs to (frontend)/not-found.tsx so 404s keep the site layout (header, footer, lang). */
export default function CatchAll() {
  notFound()
}
