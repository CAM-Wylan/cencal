import { TOPICS } from '@/collections/FormSubmissions'
import { ContactForm } from '@/components/ContactForm'
import { getSettings } from '@/lib/data'
import { pageMeta } from '@/lib/seo'

export const generateMetadata = () =>
  pageMeta({
    title: 'Contact | Cen-Cal Construction',
    description: 'Send a bid invitation, subcontractor or supplier inquiry, or employment question to the Cen-Cal Construction office in Shafter, California.',
    path: '/contact/',
  })

export default async function ContactPage() {
  const s = await getSettings()
  return (
    <div className="contact">
      <div>
        <h1>Contact the office</h1>
        <p className="lead">Bid invitations, subcontractor and supplier inquiries, and employment all reach the Shafter office.</p>
        <a className="contact__phone" href={`tel:${s.phoneDial}`}>
          {s.phoneDisplay}
        </a>
        <address>
          {s.street}
          <br />
          {s.cityLine}
        </address>
        <p>Subcontractors and suppliers: include your trade, license number and the areas you cover.</p>
      </div>
      <ContactForm topics={TOPICS.map((t) => ({ ...t }))} />
    </div>
  )
}
