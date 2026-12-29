import Link from 'next/link'
import { notFound } from 'next/navigation'

import { asMedia, getProjects, paragraphs } from '@/lib/data'
import { pageMeta } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

const featured = async () => (await getProjects()).filter((p) => p.featured)

export const generateStaticParams = async () => (await featured()).map((p) => ({ slug: p.slug }))

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const p = (await featured()).find((x) => x.slug === slug)
  if (!p) return {}
  return pageMeta({ title: `${p.title}, ${p.place} | Cen-Cal Construction`, description: p.summary, path: `/projects/${p.slug}/` })
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const all = await featured()
  const at = all.findIndex((x) => x.slug === slug)
  if (at < 0) notFound()
  const p = all[at]
  const next = all[(at + 1) % all.length]
  const photo = asMedia(p.image)
  return (
    <>
      <div className="project">
        <h1>{p.title}</h1>
        <p className="lead">{p.summary}</p>
        {!!p.facts?.length && (
          <dl className="project__facts">
            {p.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      {photo && <img className="project__photo" src={photo.sizes?.hero?.url || photo.url || ''} alt={photo.alt || ''} />}
      <section className="detail">
        <div className="detail__main">
          {paragraphs(p.body).map((x) => (
            <p key={x}>{x}</p>
          ))}
        </div>
        <div className="detail__side">
          <h2>Work performed</h2>
          <ul>
            {(p.services || []).map(
              (s) =>
                typeof s === 'object' && (
                  <li key={s.id}>
                    <Link href={`/services/${s.slug}/`}>{s.title}</Link>
                  </li>
                ),
            )}
          </ul>
          <h2>Location</h2>
          <p>{p.place}, California</p>
          {p.owner && (
            <>
              <h2>Owner</h2>
              <p>{p.owner}</p>
            </>
          )}
        </div>
      </section>
      {next.slug !== p.slug && (
        <nav className="nextup" aria-label="Next project">
          <Link href={`/projects/${next.slug}/`}>
            <span>Next project</span> {next.title}
          </Link>
          <Link className="link" href="/projects/">
            All projects
          </Link>
        </nav>
      )}
    </>
  )
}
