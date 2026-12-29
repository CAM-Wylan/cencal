import type { GlobalConfig } from 'payload'

import { afterChangeRevalidate } from '../lib/revalidate'
import { area, PARAS, text } from './fields'

export const AboutPage: GlobalConfig = {
  slug: 'about-page',
  label: 'About page',
  access: { read: () => true },
  hooks: { afterChange: [afterChangeRevalidate] },
  fields: [
    text('heading', 'Heading'), area('intro', 'Introduction'),
    text('storyHeading', 'History heading'), area('storyBody', 'History', PARAS),
    text('leaderName', 'Leader name'), text('leaderRole', 'Leader title'), area('leaderBody', 'About the leader'),
    { name: 'leaderImage', label: 'Leader photo', type: 'upload', relationTo: 'media', admin: { description: 'Optional. Replaces the current photo.' } },
    text('baseHeading', 'Headquarters heading'), area('baseBody', 'Headquarters text'),
    text('metaTitle', 'Google title'), area('metaDescription', 'Google description'),
  ],
}
