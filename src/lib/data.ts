import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import type { AboutPage, HomePage, Media, PrivacyPolicy, Project, Service, SiteSetting } from '@/payload-types'

export const payloadClient = cache(async () => getPayload({ config }))

export const getSettings = cache(async (): Promise<SiteSetting> => {
  const payload = await payloadClient()
  return payload.findGlobal({ slug: 'site-settings', depth: 0 })
})

export const getHome = cache(async (): Promise<HomePage> => {
  const payload = await payloadClient()
  return payload.findGlobal({ slug: 'home-page', depth: 1 })
})

export const getPrivacy = cache(async (): Promise<PrivacyPolicy> => {
  const payload = await payloadClient()
  return payload.findGlobal({ slug: 'privacy-policy', depth: 0 })
})

export const getAbout = cache(async (): Promise<AboutPage> => {
  const payload = await payloadClient()
  return payload.findGlobal({ slug: 'about-page', depth: 1 })
})

export const getServices = cache(async (): Promise<Service[]> => {
  const payload = await payloadClient()
  return (await payload.find({ collection: 'services', sort: 'order', limit: 50, depth: 1 })).docs
})

export const getProjects = cache(async (): Promise<Project[]> => {
  const payload = await payloadClient()
  return (await payload.find({ collection: 'projects', sort: 'order', limit: 200, depth: 1 })).docs
})

/** Upload fields come back as an id or a populated doc — return the doc only when populated with a URL. */
export const asMedia = (value: unknown): Media | null =>
  value && typeof value === 'object' && 'url' in value && (value as Media).url ? (value as Media) : null

export const siteUrl = () =>
  (
    process.env.NEXT_PUBLIC_SERVER_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
    'https://www.cencalconstruction.com'
  ).replace(/\/$/, '')

/** Only the production deployment may be indexed; previews stay out of Google so they never compete with the live site. */
export const isProduction = () => process.env.SITE_ENV === 'production'

/** Splits CMS text into paragraphs on blank lines. */
export const paragraphs = (value?: string | null) => (value || '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
