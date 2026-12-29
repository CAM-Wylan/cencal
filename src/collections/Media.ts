import type { CollectionConfig } from 'payload'

import { afterChangeRevalidate } from '../lib/revalidate'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [afterChangeRevalidate],
  },
  fields: [
    {
      name: 'decorative',
      type: 'checkbox',
      label: 'Decorative only (no description needed)',
      admin: { description: 'Tick only for purely decorative images that add no information.' },
    },
    {
      name: 'alt',
      type: 'text',
      admin: {
        description: 'Describe the photo for screen readers and Google, e.g. “Crew placing curb and gutter in Bakersfield”.',
        condition: (data) => !data?.decorative,
      },
      validate: (value: unknown, { data }: { data: { decorative?: boolean } }) =>
        data?.decorative || (typeof value === 'string' && value.trim().length > 0)
          ? true
          : 'Add a description, or mark the image as decorative.',
    },
  ],
  upload: {
    mimeTypes: ['image/*'],
    imageSizes: [
      { name: 'card', width: 900 },
      { name: 'hero', width: 2000 },
    ],
  },
}
