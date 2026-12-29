import '@fontsource-variable/overpass/index.css'
import './styles.css'

import type { Metadata, Viewport } from 'next'
import React from 'react'

import { Analytics } from '@/components/Analytics'
import { Footer, Header } from '@/components/Chrome'
import { consentDefaultsScript } from '@/lib/analytics'
import { getServices, getSettings, isProduction, siteUrl } from '@/lib/data'

export const revalidate = 3600

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: 'Cen-Cal Construction',
  icons: { icon: '/favicon.png', apple: '/apple-touch-icon.png' },
  robots: isProduction() ? undefined : { index: false, follow: false },
}

export const viewport: Viewport = { themeColor: '#1b1b1c' }

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [settings, services] = await Promise.all([getSettings(), getServices()])
  // Analytics only on the live domain, only with a Measurement ID, only after consent. Previews never send data.
  const gaId = settings.gaMeasurementId?.trim()
  const analyticsEnabled = isProduction() && Boolean(gaId)
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        {analyticsEnabled && <script dangerouslySetInnerHTML={{ __html: consentDefaultsScript }} />}
        <Header settings={settings} services={services} />
        <main id="main">{children}</main>
        <Footer settings={settings} services={services} analyticsEnabled={analyticsEnabled} />
        {analyticsEnabled && gaId && <Analytics gaId={gaId} />}
      </body>
    </html>
  )
}
