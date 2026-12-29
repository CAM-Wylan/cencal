import { BidBand } from '@/components/Chrome'
import { ServicePanels } from '@/components/ServicePanels'
import { getHome, getServices } from '@/lib/data'
import { pageMeta } from '@/lib/seo'

export const generateMetadata = () =>
  pageMeta({
    title: 'Services | Cen-Cal Construction',
    description: 'Grading, asphalt paving, concrete and demolition for highways, streets and sites throughout California.',
    path: '/services/',
  })

export default async function ServicesPage() {
  const [services, home] = await Promise.all([getServices(), getHome()])
  return (
    <>
      <div className="title">
        <h1>Services</h1>
        <p className="lead">Four kinds of work, often on the same project: taking out the old surface, preparing the ground, and building the new one.</p>
      </div>
      <ServicePanels services={services} level="h2" />
      <BidBand heading={home.bidHeading} body={home.bidBody} />
    </>
  )
}
