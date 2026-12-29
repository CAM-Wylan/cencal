# Cen-Cal Construction website

Next.js 16 + Payload CMS 3 + Postgres (Click & Mortar's own server), hosted on Vercel. Built by Click & Mortar.

- **Pages:** home, about, services (one page each), projects (featured ones get a page), contact, privacy
- **CMS:** `/admin`. All text, figures, projects, services and photos are editable. Form messages land in **Messages**.
- **Leads:** each form message is saved in the CMS and emailed to the notification email in Site settings.
- **Artwork:** the road pictures in `public/art` are 3D renders made for this site, not photos of a project.

## Settings in Vercel (Production only)

`SITE_DATABASE_URL` and `SMTP_PASS` are added by the automatic setup as Sensitive. The rest (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_FROM_ADDRESS`, `NEXT_PUBLIC_SERVER_URL`, `BLOB_READ_WRITE_TOKEN`) hold no database or mailbox password. Every push to `main` runs the migrations and builds. Preview builds have no database, so they fail; that is expected.

## Going live (only after approval)

Add the domain in Vercel, set `SITE_ENV=production` and `NEXT_PUBLIC_SERVER_URL=the client's domain`, switch the notification email to the client's, redeploy, then change DNS.

## Local development

```bash
pnpm install
cp .env.example .env
pnpm payload migrate
pnpm dev
```

Schema changes: edit a collection or global, run `pnpm payload migrate:create <name>`, commit the migration.
