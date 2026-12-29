import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { createHash } from 'crypto'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { FormSubmissions } from './collections/FormSubmissions'
import { Media } from './collections/Media'
import { Projects } from './collections/Projects'
import { Services } from './collections/Services'
import { Users } from './collections/Users'
import { AboutPage } from './globals/AboutPage'
import { HomePage } from './globals/HomePage'
import { PrivacyPolicy } from './globals/PrivacyPolicy'
import { SiteSettings } from './globals/SiteSettings'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

/**
 * - Database: SITE_DATABASE_URL (Click & Mortar's own Postgres server; DATABASE_URL works locally).
 * - Uploads: BLOB_READ_WRITE_TOKEN, set automatically when a Vercel Blob store is connected.
 * - Email: SMTP_* settings.
 * - Payload secret: derived from the database URL when PAYLOAD_SECRET isn't set.
 */
const databaseUrl = process.env.SITE_DATABASE_URL || process.env.DATABASE_URL || ''

const payloadSecret =
  process.env.PAYLOAD_SECRET || createHash('sha256').update(`cencal-payload:${databaseUrl}`).digest('hex')

const serverURL =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')

const fromAddress = process.env.SMTP_FROM_ADDRESS || 'cencal@forms.clickandmortar.team'
const smtpPort = Number(process.env.SMTP_PORT || 465)

const email = process.env.SMTP_HOST
  ? nodemailerAdapter({
      defaultFromAddress: fromAddress,
      defaultFromName: 'Cen-Cal Construction Website',
      transportOptions: {
        host: process.env.SMTP_HOST,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      },
    })
  : undefined

export default buildConfig({
  serverURL,
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    components: {
      graphics: {
        Logo: '/components/AdminBrand#AdminLogo',
        Icon: '/components/AdminBrand#AdminIcon',
      },
    },
    meta: {
      titleSuffix: ' | Cen-Cal Construction',
      description: 'Sign in to edit the Cen-Cal Construction website.',
      icons: [{ rel: 'icon', type: 'image/png', url: '/favicon.png' }],
      defaultOGImageType: 'off',
      openGraph: { title: 'Cen-Cal Construction', description: 'Sign in to edit the Cen-Cal Construction website.', siteName: 'Cen-Cal Construction', images: [] },
    },
  },
  collections: [FormSubmissions, Projects, Services, Media, Users],
  globals: [HomePage, AboutPage, SiteSettings, PrivacyPolicy],
  editor: lexicalEditor(),
  secret: payloadSecret,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: databaseUrl,
      // Keep each function instance light on connections.
      max: Number(process.env.DB_POOL_MAX || 3),
      idleTimeoutMillis: 10_000,
    },
    // Schema changes ship as migrations (run on every Vercel build), never auto-push in production.
    push: false,
    prodMigrations: migrations,
  }),
  email,
  sharp,
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
})
