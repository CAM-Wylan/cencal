import type { GlobalConfig } from 'payload'

import { afterChangeRevalidate } from '../lib/revalidate'
import { text } from './fields'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  // Holds the private notification address, so it isn't readable through the public API.
  access: { read: ({ req }) => Boolean(req.user) },
  hooks: { afterChange: [afterChangeRevalidate] },
  fields: [
    text('businessName', 'Business name'), text('legalName', 'Legal name', 'Shown in the footer.'),
    { type: 'row', fields: [text('phoneDisplay', 'Phone, as shown'), text('phoneDial', 'Phone, to dial', 'e.g. +16613993759')] },
    { type: 'row', fields: [text('street', 'Street address'), text('cityLine', 'City, state and ZIP')] },
    { type: 'row', fields: [text('licenseCA', 'California license'), text('licenseNV', 'Nevada license', 'Optional.', false)] },
    text('linkedin', 'LinkedIn link', 'Optional.', false),
    { name: 'notificationEmail', type: 'email', required: true, admin: { description: 'Messages from the contact form are emailed here. Never shown on the site.' } },
    { name: 'privacyContactEmail', type: 'email', admin: { description: 'Optional. Shown on the Privacy Policy. When empty, the policy points people to the form.' } },
    {
      name: 'gaMeasurementId', label: 'Google Analytics 4 Measurement ID', type: 'text',
      admin: { description: 'Optional, e.g. G-ABC123XYZ. Analytics only runs on the live domain, and only after a visitor accepts cookies.' },
      validate: (value: unknown) => (!value || /^G-[A-Z0-9]{4,}$/.test(String(value).trim()) ? true : 'Use the format G-XXXXXXXXXX'),
    },
  ],
}
