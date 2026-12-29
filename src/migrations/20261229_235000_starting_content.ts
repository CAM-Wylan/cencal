import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'
import { convertMarkdownToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { randomBytes } from 'crypto'

import { aboutPage, homePage, projects, services, siteSettings } from '../seed/content'
import { privacyEffectiveDate, privacyMarkdown } from '../seed/privacy'

/**
 * Fresh database only: loads the starting content and creates the first admin account.
 * Keep this last: after any later schema change, move this step into a newer migration.
 */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  // First admin: a random password nobody sees. The owner sets their own with "Forgot password?".
  const adminEmail = process.env.ADMIN_EMAIL?.trim()
  const users = await payload.count({ collection: 'users', req })
  if (adminEmail && users.totalDocs === 0)
    await payload.create({ collection: 'users', data: { email: adminEmail, password: randomBytes(32).toString('base64url') }, req })

  const existing = await payload.findGlobal({ slug: 'home-page', req, depth: 0 })
  if (existing?.heroHeading) return

  await payload.updateGlobal({ slug: 'site-settings', data: siteSettings, req })
  await payload.updateGlobal({ slug: 'home-page', data: homePage, req })
  await payload.updateGlobal({ slug: 'about-page', data: aboutPage, req })

  const ids: Record<string, number> = {}
  for (const s of services) {
    const doc = await payload.create({ collection: 'services', data: { ...s, scope: s.scope.map((item) => ({ item })) }, req })
    ids[s.slug] = doc.id
  }
  for (const p of projects) {
    await payload.create({ collection: 'projects', data: { ...p, services: p.services.map((s) => ids[s]) }, req })
  }

  const editorConfig = await editorConfigFactory.default({ config: payload.config })
  const body = convertMarkdownToLexical({ editorConfig, markdown: privacyMarkdown })
  await payload.updateGlobal({
    slug: 'privacy-policy',
    data: { title: 'Privacy Policy', effectiveDate: privacyEffectiveDate, body: body as never },
    req,
  })
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Content is left in place on rollback.
}
