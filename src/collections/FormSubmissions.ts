import type { CollectionConfig } from 'payload'

import { signedIn } from '../lib/access'

export const TOPICS = [
  { value: 'bid', label: 'Bid invitation or project' },
  { value: 'subcontractor', label: 'Subcontractor or supplier' },
  { value: 'employment', label: 'Employment' },
  { value: 'other', label: 'Something else' },
] as const

/** Every message from the site form is stored here, so nothing is lost even if an email fails to send. */
export const FormSubmissions: CollectionConfig = {
  slug: 'form-submissions',
  labels: { singular: 'Message', plural: 'Messages' },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'company', 'topic', 'createdAt', 'emailSent', 'status'], description: 'Messages from the contact form.' },
  // Created only by the server action (local API, which bypasses access control).
  access: { create: () => false, read: signedIn, update: signedIn, delete: signedIn },
  defaultSort: '-createdAt',
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'company', type: 'text' },
    { name: 'email', type: 'email' },
    { name: 'phone', type: 'text' },
    { name: 'topic', type: 'select', options: TOPICS.map((t) => ({ ...t })) },
    { name: 'message', type: 'textarea' },
    { name: 'emailSent', type: 'checkbox', admin: { position: 'sidebar', readOnly: true } },
    {
      name: 'status', type: 'select', defaultValue: 'new', admin: { position: 'sidebar' },
      options: ['new', 'contacted', 'closed'].map((v) => ({ label: v[0].toUpperCase() + v.slice(1), value: v })),
    },
  ],
}
