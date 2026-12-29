'use client'

import Link from 'next/link'
import { useState } from 'react'

import { CA_COUNTIES, CA_OUTLINE, project } from '@/lib/california'

export type MapProject = { slug: string; title: string; place: string; owner?: string | null; when: string; status: string; summary: string; featured: boolean; lat: number; lng: number }

const STATUS: Record<string, string> = { complete: 'Completed', active: 'Under construction', awarded: 'Awarded' }

/** Project list beside a California map. Pointing at (or tabbing to) a project marks it on the map. */
export function ProjectMap({ projects, level = 'h3' }: { projects: MapProject[]; level?: 'h2' | 'h3' }) {
  const [active, setActive] = useState(projects[0]?.slug)
  const H = level
  const dots = projects.map((p) => ({ ...p, xy: project(p.lat, p.lng) }))
  const on = dots.find((d) => d.slug === active) || dots[0]
  return (
    <div className="where">
      <svg className="where__map" viewBox="0 0 600 680" role="img" aria-label={`Map of California marking ${projects.map((p) => p.place).join(', ')}`}>
        <path className="where__state" d={CA_OUTLINE} />
        <path className="where__counties" d={CA_COUNTIES} />
        {dots.map((d) => (
          <circle key={d.slug} cx={d.xy[0]} cy={d.xy[1]} r={5.5} className="where__dot" />
        ))}
        {on && (
          <g className="where__on">
            <path d={`M${on.xy[0]} ${on.xy[1]}V${on.xy[1] - 58}`} />
            <circle cx={on.xy[0]} cy={on.xy[1]} r={10} />
            <text x={on.xy[0]} y={on.xy[1] - 68} textAnchor="middle">
              {on.place}
            </text>
          </g>
        )}
      </svg>
      <ul className="where__list">
        {projects.map((p) => (
          <li key={p.slug} data-on={p.slug === active || undefined} onMouseEnter={() => setActive(p.slug)} onFocus={() => setActive(p.slug)}>
            <H>{p.featured ? <Link href={`/projects/${p.slug}/`}>{p.title}</Link> : p.title}</H>
            <p className="where__meta">
              <span>{!p.owner ? p.place : p.owner.includes(p.place) ? p.owner : `${p.owner}, ${p.place}`}</span>
              <span>{p.status === 'complete' ? p.when : `${STATUS[p.status]} ${p.when}`}</span>
            </p>
            <p>{p.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
