import type { GlobalConfig } from 'payload'

import { afterChangeRevalidate } from '../lib/revalidate'

export const PrivacyPolicy: GlobalConfig = {
  slug: 'privacy-policy',
  label: 'Privacy Policy',
  access: { read: () => true },
  hooks: { afterChange: [afterChangeRevalidate] },
  admin: {
    description: 'Shown at /privacy/ and linked from every page footer. Keep it accurate to what the site actually collects.',
  },
  fields: [
    { name: 'title', type: 'text', required: true, defaultValue: 'Privacy Policy' },
    { name: 'effectiveDate', type: 'date', required: true, admin: { date: { pickerAppearance: 'dayOnly' } } },
    { name: 'body', type: 'richText', required: true },
  ],
}
