import type { MetadataRoute } from 'next'

import { getProjects, getServices, siteUrl } from '@/lib/data'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, projects] = await Promise.all([getServices(), getProjects()])
  return [
    '/', '/services/', ...services.map((s) => `/services/${s.slug}/`),
    '/projects/', ...projects.filter((p) => p.featured).map((p) => `/projects/${p.slug}/`),
    '/about/', '/contact/', '/privacy/',
  ].map((p) => ({ url: `${siteUrl()}${p}`, changeFrequency: 'monthly', priority: p === '/' ? 1 : p === '/privacy/' ? 0.2 : 0.7 }))
}
