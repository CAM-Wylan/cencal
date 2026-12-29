import Link from 'next/link'

import type { Service, SiteSetting } from '@/payload-types'

import { CookieSettingsButton } from './Analytics'
import { Menu } from './Menu'

export function Header({ settings, services }: { settings: SiteSetting; services: Service[] }) {
  return (
    <header className="header" data-location="header">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Link className="header__logo" href="/">
        <img src="/logo.png" alt="Cen-Cal Construction, home" width={840} height={351} />
      </Link>
      <Link className="header__cta" href="/contact/">
        Contact
      </Link>
      <Menu
        main={[
          { href: '/services/', label: 'Services' },
          { href: '/projects/', label: 'Projects' },
          { href: '/about/', label: 'Company' },
          { href: '/contact/', label: 'Contact' },
        ]}
        services={services.map((s) => ({ href: `/services/${s.slug}/`, label: s.title }))}
        phone={{ href: `tel:${settings.phoneDial}`, label: settings.phoneDisplay }}
      />
    </header>
  )
}

export function BidBand({ heading, body }: { heading: string; body: string }) {
  return (
    <section className="bid">
      <h2>{heading}</h2>
      <div>
        <p>{body}</p>
        <Link className="btn" href="/contact/">
          Contact the office
        </Link>
      </div>
    </section>
  )
}

export function Footer({ settings, services, analyticsEnabled }: { settings: SiteSetting; services: Service[]; analyticsEnabled: boolean }) {
  return (
    <footer className="footer" data-location="footer">
      <div className="footer__top">
        <img src="/logo.png" alt="" width={840} height={351} loading="lazy" />
        <address>
          {settings.street}
          <br />
          {settings.cityLine}
          <br />
          <a href={`tel:${settings.phoneDial}`}>{settings.phoneDisplay}</a>
        </address>
        <nav aria-label="Footer">
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}/`}>{s.title}</Link>
              </li>
            ))}
          </ul>
          <ul>
            <li><Link href="/projects/">Projects</Link></li>
            <li><Link href="/about/">Company</Link></li>
            <li><Link href="/contact/?about=subcontractor">Subcontractors and suppliers</Link></li>
            <li><Link href="/contact/?about=employment">Employment</Link></li>
          </ul>
        </nav>
      </div>
      <div className="footer__end">
        <p>
          © {new Date().getFullYear()} {settings.legalName}
        </p>
        <p>
          California License {settings.licenseCA}
          {settings.licenseNV && <>, Nevada License {settings.licenseNV}</>}
        </p>
        <p className="footer__links">
          {settings.linkedin && <a href={settings.linkedin}>LinkedIn</a>}
          <Link href="/privacy/">Privacy policy</Link>
          {analyticsEnabled && <CookieSettingsButton />}
        </p>
      </div>
    </footer>
  )
}
