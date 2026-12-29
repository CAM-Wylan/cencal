import type { CollectionConfig } from 'payload'

import { afterChangeRevalidate } from '../lib/revalidate'
import { signedIn } from '../lib/access'

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'place', 'status', 'featured', 'order'],
    description: 'Every project shows in the list and on the map. “Featured” projects also get their own page.',
  },
  defaultSort: 'order',
  access: { read: () => true, create: signedIn, update: signedIn, delete: signedIn },
  hooks: { afterChange: [afterChangeRevalidate], afterDelete: [afterChangeRevalidate] },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, admin: { position: 'sidebar', description: 'Page address: /projects/…/' } },
    { name: 'order', type: 'number', required: true, defaultValue: 10, admin: { position: 'sidebar' } },
    { name: 'featured', label: 'Featured (has its own page)', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    {
      name: 'status', type: 'select', required: true, defaultValue: 'complete', admin: { position: 'sidebar' },
      options: [{ label: 'Complete', value: 'complete' }, { label: 'Under construction', value: 'active' }, { label: 'Awarded', value: 'awarded' }],
    },
    { type: 'row', fields: [{ name: 'place', label: 'City or area', type: 'text', required: true }, { name: 'owner', label: 'Owner or agency', type: 'text' }] },
    { name: 'when', label: 'Dates', type: 'text', required: true, admin: { description: 'e.g. January to September 2025' } },
    { name: 'summary', type: 'textarea', required: true },
    { name: 'body', type: 'textarea', admin: { description: 'For featured projects. Leave a blank line between paragraphs.' } },
    { name: 'facts', type: 'array', maxRows: 4, fields: [{ type: 'row', fields: [{ name: 'label', type: 'text', required: true }, { name: 'value', type: 'text', required: true }] }] },
    { name: 'services', type: 'relationship', relationTo: 'services', hasMany: true },
    { name: 'image', type: 'upload', relationTo: 'media', admin: { description: 'A photo of this project. Until one is added, the page shows no photo.' } },
    {
      type: 'row',
      fields: [
        { name: 'lat', label: 'Map latitude', type: 'number', required: true, min: 32, max: 43, admin: { description: 'Right-click the place in Google Maps to copy it, e.g. 35.387' } },
        { name: 'lng', label: 'Map longitude', type: 'number', required: true, min: -125, max: -114, admin: { description: 'e.g. -119.019' } },
      ],
    },
  ],
}
