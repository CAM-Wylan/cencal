import { BidBand } from '@/components/Chrome'
import { ProjectMap } from '@/components/ProjectMap'
import { getHome, getProjects } from '@/lib/data'
import { pageMeta } from '@/lib/seo'

export const generateMetadata = () =>
  pageMeta({
    title: 'Projects | Cen-Cal Construction',
    description: 'Recent and current road, highway, street and concrete projects by Cen-Cal Construction across California.',
    path: '/projects/',
  })

export default async function ProjectsPage() {
  const [projects, home] = await Promise.all([getProjects(), getHome()])
  return (
    <>
      <div className="title">
        <h1>Projects</h1>
        <p className="lead">{home.workBody} The company completes 125 to 150 projects in a typical year; these are a selection.</p>
      </div>
      <section className="work work--page" aria-label="Project list and map">
        <ProjectMap level="h2" projects={projects.map((p) => ({ ...p, featured: Boolean(p.featured) }))} />
      </section>
      <BidBand heading={home.bidHeading} body={home.bidBody} />
    </>
  )
}
