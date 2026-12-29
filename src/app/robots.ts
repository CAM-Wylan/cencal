import type { MetadataRoute } from 'next'

import { isProduction, siteUrl } from '@/lib/data'

export default function robots(): MetadataRoute.Robots {
  // Preview deployments are never indexed, so they can't compete with the live site.
  if (!isProduction()) return { rules: { userAgent: '*', disallow: '/' } }
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api'] },
    sitemap: `${siteUrl()}/sitemap.xml`,
  }
}
