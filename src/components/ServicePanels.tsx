import Link from 'next/link'

import type { Service } from '@/payload-types'

import { serviceImage } from '@/lib/art'

export function ServicePanels({ services, level = 'h3' }: { services: Service[]; level?: 'h2' | 'h3' }) {
  const H = level
  return (
    <ul className="panels">
      {services.map((s) => {
        const img = serviceImage(s.slug, s.image)
        return (
          <li key={s.slug}>
            {img && <img src={img.src} alt="" width={1500} height={1000} loading="lazy" />}
            <div>
              <H>
                <Link href={`/services/${s.slug}/`}>{s.title}</Link>
              </H>
              <p>{s.summary}</p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
