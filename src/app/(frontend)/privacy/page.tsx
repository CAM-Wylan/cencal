import { RichText } from '@payloadcms/richtext-lexical/react'
import Link from 'next/link'

import { getPrivacy, getSettings } from '@/lib/data'
import { pageMeta } from '@/lib/seo'

export async function generateMetadata() {
  const settings = await getSettings()
  return pageMeta({
    title: `Privacy Policy | ${settings.businessName}`,
    description: `How ${settings.businessName} collects, uses and protects information sent through this website.`,
    path: '/privacy/',
  })
}

const formatDate = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }) : ''

export default async function PrivacyPage() {
  const [policy, settings] = await Promise.all([getPrivacy(), getSettings()])
  const email = settings.privacyContactEmail
  return (
    <article className="page page--plain">
      <h1>{policy.title || 'Privacy Policy'}</h1>
      {policy.effectiveDate && <p>Effective {formatDate(policy.effectiveDate)}</p>}
      {policy.body && <RichText data={policy.body} disableContainer />}
      <h2>Contact us</h2>
      <p>
        Questions about this policy or your information?{' '}
        {email ? (
          <>
            Email <a href={`mailto:${email}`}>{email}</a>.
          </>
        ) : (
          <>
            Send them through the <Link href="/contact/">contact form</Link>.
          </>
        )}
      </p>
    </article>
  )
}
