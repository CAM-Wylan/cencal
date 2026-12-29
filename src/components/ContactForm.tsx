'use client'

import { useActionState, useEffect, useId, useRef, useState } from 'react'

import { submitContact, type ContactField, type ContactState } from '@/app/(frontend)/actions'
import { track } from '@/lib/analytics'

const initial: ContactState = { status: 'idle' }

export function ContactForm({ topics }: { topics: { value: string; label: string }[] }) {
  const [state, action, pending] = useActionState(submitContact, initial)
  const [topic, setTopic] = useState(topics[0].value)
  const errorId = `${useId()}-error`
  const doneRef = useRef<HTMLHeadingElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  // Links such as /contact/?about=employment open with that reason already chosen.
  useEffect(() => {
    const about = new URLSearchParams(location.search).get('about')
    if (about && topics.some((t) => t.value === about)) setTopic(about)
  }, [topics])

  useEffect(() => {
    if (state.status === 'success') {
      // Key event for GA, only after the server confirmed the message. No personal data.
      track('generate_lead', { form_location: 'contact' })
      doneRef.current?.focus()
    } else if (state.status === 'error' && state.field) {
      formRef.current?.querySelector<HTMLElement>(`[name="${state.field}"]`)?.focus()
    }
  }, [state])

  // React resets the form after every submit; put the chosen reason back.
  useEffect(() => {
    formRef.current?.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach((r) => (r.checked = r.value === topic))
  }, [state, topic])

  const errorFor = (field: ContactField) => (state.status === 'error' && state.field === field ? { 'aria-invalid': true, 'aria-describedby': errorId } : {})
  const v = state.values

  if (state.status === 'success')
    return (
      <div className="done" role="status">
        <h2 ref={doneRef} tabIndex={-1}>
          Message sent
        </h2>
        <p>It has gone to the Cen-Cal office. Replies come to the email address you gave.</p>
      </div>
    )

  return (
    <form ref={formRef} className="form" action={action} noValidate>
      <div className="hp" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="website_url" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <fieldset>
        <legend>What is this about?</legend>
        <input type="hidden" name="topic" value={topic} />
        {topics.map((t) => (
          <label key={t.value}>
            <input type="radio" name="topic_choice" value={t.value} checked={topic === t.value} onChange={() => setTopic(t.value)} />
            <span>{t.label}</span>
          </label>
        ))}
      </fieldset>
      <label>
        Name
        <input name="name" required autoComplete="name" defaultValue={v?.name} {...errorFor('name')} />
      </label>
      <label>
        Company (optional)
        <input name="company" autoComplete="organization" defaultValue={v?.company} />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" defaultValue={v?.email} {...errorFor('email')} />
      </label>
      <label>
        Phone (optional)
        <input name="phone" type="tel" autoComplete="tel" defaultValue={v?.phone} />
      </label>
      <label className="form__wide">
        Message
        <textarea name="message" rows={5} required defaultValue={v?.message} {...errorFor('message')} />
      </label>
      <div className="form__wide" aria-live="assertive" aria-atomic="true">
        {state.status === 'error' && (
          <p id={errorId} className="form__error">
            {state.message}
          </p>
        )}
      </div>
      <div className="form__wide">
        <button className="btn" type="submit" disabled={pending}>
          {pending ? 'Sending…' : 'Send message'}
        </button>
      </div>
    </form>
  )
}
