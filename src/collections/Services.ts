import type { CollectionConfig } from 'payload'

import { afterChangeRevalidate } from '../lib/revalidate'
import { signedIn } from '../lib/access'

export const Services: CollectionConfig = {
  slug: 'services',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'order'], description: 'Each service has its own page.' },
  defaultSort: 'order',
  access: { read: () => true, create: signedIn, update: signedIn, delete: signedIn },
  hooks: { afterChange: [afterChangeRevalidate], afterDelete: [afterChangeRevalidate] },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, admin: { position: 'sidebar', description: 'Page address: /services/…/' } },
    { name: 'order', type: 'number', required: true, defaultValue: 10, admin: { position: 'sidebar' } },
    { name: 'summary', type: 'text', required: true, admin: { description: 'One line, shown on the homepage and services page.' } },
    { name: 'intro', type: 'textarea', required: true },
    { name: 'body', type: 'textarea', required: true, admin: { description: 'Leave a blank line between paragraphs.' } },
    { name: 'scope', label: 'Scope of work', type: 'array', fields: [{ name: 'item', type: 'text', required: true }] },
    { name: 'image', type: 'upload', relationTo: 'media', admin: { description: 'Optional. Replaces the starting image.' } },
  ],
}
