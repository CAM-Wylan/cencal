import type { Field } from 'payload'

export const text = (name: string, label: string, description?: string, required = true): Field => ({
  name, label, type: 'text', required, admin: description ? { description } : undefined,
})
export const area = (name: string, label: string, description?: string, required = true): Field => ({
  name, label, type: 'textarea', required, admin: description ? { description } : undefined,
})
export const PARAS = 'Leave a blank line between paragraphs.'
