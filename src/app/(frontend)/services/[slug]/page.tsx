import Link from 'next/link'
import { notFound } from 'next/navigation'

import { BidBand } from '@/components/Chrome'
import { serviceImage } from '@/lib/art'
import { getHome, getProjects, getServices, paragraphs } from '@/lib/data'
import { pageMeta } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export const generateStaticParams = async () => (await getServices()).map((s) => ({ slug: s.slug }))

const find = async (params: Props['params']) => {
  const { slug } = await params
  return (await getServices()).find((s) => s.slug === slug)
}

export async function generateMetadata({ params }: Props) {
  const s = await find(params)
  if (!s) return {}
  return pageMeta({ title: `${s.title} contractor in California | Cen-Cal Construction`, description: `${s.summary} ${s.intro}`, path: `/services/${s.slug}/` })
}

export default async function ServicePage({ params }: Props) {
  const s = await find(params)
  if (!s) notFound()
  const [projects, home] = await Promise.all([getProjects(), getHome()])
  const img = serviceImage(s.slug, s.image)
  const related = projects.filter((p) => p.featured && p.services?.some((x) => typeof x === 'object' && x.id === s.id))
  return (
    <>
      <div className={img ? 'banner' : 'title'}>
        {img && <img src={img.src} alt={img.alt} width={1500} height={1000} fetchPriority="high" />}
        <h1>{s.title}</h1>
      </div>
      <section className="detail">
        <div className="detail__main">
          <p className="lead">{s.intro}</p>
          {paragraphs(s.body).map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {!!s.scope?.length && (
          <div className="detail__side">
            <h2>Scope of work</h2>
            <ul>
              {s.scope.map((i) => (
                <li key={i.item}>{i.item}</li>
              ))}
            </ul>
          </div>
        )}
      </section>
      {related.length > 0 && (
        <section className="related">
          <h2>{s.title} on recent projects</h2>
          <ul>
            {related.map((p) => (
              <li key={p.slug}>
                <h3>
                  <Link href={`/projects/${p.slug}/`}>{p.title}</Link>
                </h3>
                <p>{p.summary}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      <BidBand heading={home.bidHeading} body={home.bidBody} />
    </>
  )
}
