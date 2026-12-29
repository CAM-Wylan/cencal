import Link from 'next/link'

import { BidBand } from '@/components/Chrome'
import { ProjectMap } from '@/components/ProjectMap'
import { RoadHero } from '@/components/RoadHero'
import { ServicePanels } from '@/components/ServicePanels'
import { asMedia, getHome, getProjects, getServices, getSettings, paragraphs } from '@/lib/data'
import { businessJsonLd, JsonLd, pageMeta } from '@/lib/seo'

export async function generateMetadata() {
  const home = await getHome()
  return pageMeta({ title: home.metaTitle, description: home.metaDescription, path: '/' })
}

export default async function Home() {
  const [home, settings, services, projects] = await Promise.all([getHome(), getSettings(), getServices(), getProjects()])
  const photo = asMedia(home.companyImage)
  return (
    <>
      <RoadHero heading={home.heroHeading} body={home.heroBody} stages={home.stages.map(({ label, text }) => ({ label, text }))} />

      <section className="intro">
        <h2>{home.introHeading}</h2>
        <p className="lead">{home.introBody}</p>
        <dl className="figures">
          {(home.figures || []).map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-label="Services">
        <ServicePanels services={services} />
      </section>

      <section className="work">
        <div className="work__head">
          <h2>{home.workHeading}</h2>
          <p>{home.workBody}</p>
        </div>
        <ProjectMap projects={projects.map((p) => ({ ...p, featured: Boolean(p.featured) }))} />
      </section>

      <section className="company">
        <img
          src={photo?.sizes?.hero?.url || photo?.url || '/photos/headquarters.jpg'}
          alt={photo ? photo.alt || '' : 'Aerial view of the Cen-Cal Construction headquarters in Shafter, with offices, shop and parking'}
          width={1300}
          height={650}
          loading="lazy"
        />
        <div className="company__text">
          <h2>{home.companyHeading}</h2>
          {paragraphs(home.companyBody).map((p) => (
            <p key={p}>{p}</p>
          ))}
          <Link className="link" href="/about/">
            About the company
          </Link>
        </div>
      </section>

      <BidBand heading={home.bidHeading} body={home.bidBody} />
      <JsonLd data={businessJsonLd(settings, home.metaDescription)} />
    </>
  )
}
