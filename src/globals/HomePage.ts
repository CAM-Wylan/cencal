import type { GlobalConfig } from 'payload'

import { afterChangeRevalidate } from '../lib/revalidate'
import { area, PARAS, text } from './fields'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Homepage',
  access: { read: () => true },
  hooks: { afterChange: [afterChangeRevalidate] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Top of page',
          fields: [
            text('heroHeading', 'Headline'),
            area('heroBody', 'Text'),
            {
              name: 'stages', label: 'Road layers', type: 'array', required: true, minRows: 5, maxRows: 5,
              admin: { description: 'One for each picture of the road being built, bottom layer first. Keep all five.' },
              fields: [text('label', 'Label'), text('text', 'What happens')],
            },
          ],
        },
        {
          label: 'Company figures',
          fields: [
            text('introHeading', 'Heading'), area('introBody', 'Text'),
            { name: 'figures', type: 'array', minRows: 2, maxRows: 6, fields: [{ type: 'row', fields: [text('value', 'Figure'), text('label', 'What it is')] }] },
          ],
        },
        { label: 'Projects', fields: [text('workHeading', 'Heading'), area('workBody', 'Text')] },
        {
          label: 'Company',
          fields: [text('companyHeading', 'Heading'), area('companyBody', 'Text', PARAS), { name: 'companyImage', label: 'Photo', type: 'upload', relationTo: 'media', admin: { description: 'Optional. Replaces the headquarters photo.' } }],
        },
        { label: 'Bids', fields: [text('bidHeading', 'Heading'), area('bidBody', 'Text')] },
        { label: 'Google & sharing', fields: [text('metaTitle', 'Page title'), area('metaDescription', 'Description')] },
      ],
    },
  ],
}
