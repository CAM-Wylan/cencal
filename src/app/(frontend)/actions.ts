'use server'

import config from '@payload-config'
import { getPayload } from 'payload'

import { TOPICS } from '@/collections/FormSubmissions'

export type ContactField = 'name' | 'email' | 'message'
export type ContactState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  field?: ContactField
  /** What the visitor typed, so an error never wipes the form. */
  values?: { name: string; company: string; email: string; phone: string; message: string }
}

const clean = (v: FormDataEntryValue | null, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const line = (v: FormDataEntryValue | null, max: number) => clean(v, max).replace(/\s+/g, ' ')

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: bots fill every field. Pretend success so they move on.
  if (clean(formData.get('website_url'))) return { status: 'success' }

  const values = {
    name: line(formData.get('name'), 120),
    company: line(formData.get('company'), 160),
    email: line(formData.get('email'), 200),
    phone: line(formData.get('phone'), 40),
    message: clean(formData.get('message'), 6000),
  }
  const topic = TOPICS.find((t) => t.value === formData.get('topic')) || TOPICS[3]

  if (!values.name) return { status: 'error', field: 'name', message: 'Enter your name.', values }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    return { status: 'error', field: 'email', message: 'Enter an email address like name@example.com, so the office can reply.', values }
  if (!values.message) return { status: 'error', field: 'message', message: 'Write a short message.', values }

  const payload = await getPayload({ config })

  let submissionId: number | string | undefined
  try {
    const doc = await payload.create({ collection: 'form-submissions', data: { ...values, topic: topic.value, emailSent: false } })
    submissionId = doc.id
  } catch (err) {
    payload.logger.error({ err }, 'Could not save form message')
  }

  let emailed = false
  try {
    const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
    const rows: [string, string][] = [
      ['About', topic.label],
      ['Name', values.name],
      ['Company', values.company],
      ['Email', values.email],
      ['Phone', values.phone],
      ['Message', values.message],
    ]
    await payload.sendEmail({
      to: settings.notificationEmail,
      replyTo: values.email,
      subject: `${topic.label}: ${values.company || values.name}`,
      text: rows.map(([k, v]) => `${k}: ${v || 'Not filled in'}`).join('\n'),
      html: `<h2 style="font-family:sans-serif">New message from the website</h2><table style="font-family:sans-serif;font-size:15px;border-collapse:collapse">${rows
        .map(
          ([k, v]) =>
            `<tr><td style="padding:6px 16px 6px 0;vertical-align:top"><strong>${k}</strong></td><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(v || 'Not filled in')}</td></tr>`,
        )
        .join('')}</table><p style="font-family:sans-serif">Reply to this email to answer ${escapeHtml(values.name)}.</p>`,
    })
    // Without SMTP settings Payload only logs the email, so don't mark it as sent.
    emailed = Boolean(process.env.SMTP_HOST)
  } catch (err) {
    payload.logger.error({ err }, 'Could not email form message')
  }

  if (submissionId !== undefined && emailed) {
    await payload.update({ collection: 'form-submissions', id: submissionId, data: { emailSent: true } }).catch(() => {})
  }
  if (submissionId === undefined && !emailed) {
    return { status: 'error', message: 'Your message didn’t go through. Wait a minute and send it again, or call the office.', values }
  }
  return { status: 'success' }
}
