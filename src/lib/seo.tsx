import type { Metadata } from 'next'

import type { SiteSetting } from '@/payload-types'

import { isProduction, siteUrl } from './data'

export const pageMeta = ({ title, description, path }: { title: string; description?: string | null; path: string }): Metadata => ({
  title: { absolute: title },
  description: description || undefined,
  alternates: { canonical: `${siteUrl()}${path}` },
  openGraph: {
    title,
    description: description || undefined,
    url: `${siteUrl()}${path}`,
    siteName: 'Cen-Cal Construction',
    type: 'website',
    images: [{ url: `${siteUrl()}/share.jpg`, width: 1200, height: 630, alt: 'Cen-Cal Construction logo over a road shown in cross-section' }],
  },
  twitter: { card: 'summary_large_image' },
  robots: isProduction() ? undefined : { index: false, follow: false },
})

export const businessJsonLd = (s: SiteSetting, description: string) => {
  const m = s.cityLine.match(/^(.*?),\s*([A-Z]{2})\s+(\d{5})/)
  return {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    '@id': `${siteUrl()}/#business`,
    name: s.businessName,
    legalName: 'J.L. Plank, Inc.',
    url: `${siteUrl()}/`,
    logo: `${siteUrl()}/icon-512.png`,
    image: `${siteUrl()}/share.jpg`,
    description,
    telephone: s.phoneDial,
    foundingDate: '2011',
    address: { '@type': 'PostalAddress', streetAddress: s.street, addressLocality: m?.[1], addressRegion: m?.[2], postalCode: m?.[3], addressCountry: 'US' },
    areaServed: { '@type': 'State', name: 'California' },
    identifier: { '@type': 'PropertyValue', name: 'California contractor license', value: s.licenseCA },
    sameAs: s.linkedin ? [s.linkedin] : undefined,
  }
}

export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
)
