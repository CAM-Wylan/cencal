import type { Media } from '@/payload-types'

import { asMedia } from './data'

/** 3D renders made for this site, used until a photo is uploaded. */
const ART: Record<string, string> = {
  grading: 'Compacted, treated soil stepped above native earth, seen from inside the cut',
  paving: 'Fresh asphalt with a double yellow line, cut to show the crushed rock in the mix',
  concrete: 'New concrete curb, gutter and sidewalk running into the distance beside a road',
  demolition: 'Broken slabs of concrete and asphalt piled on bare ground',
}

export const serviceImage = (slug: string, image?: number | Media | null) => {
  const m = asMedia(image)
  if (m) return { src: m.sizes?.hero?.url || m.url || '', alt: m.alt || '' }
  return ART[slug] ? { src: `/art/${slug}.avif`, alt: ART[slug] } : null
}
