# Fullstack Portfolio

A production-ready fullstack portfolio built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **Supabase**. Deploy to Vercel in minutes.

## Features

- Responsive portfolio pages (Home, Projects, Contact)
- Fullstack contact form API with Supabase storage
- Admin dashboard for project CRUD and contact review
- Seed data fallback when Supabase is not configured
- Vercel-ready with zero extra infrastructure

## Tech Stack

- **Frontend:** Next.js App Router, React, Tailwind CSS
- **Backend:** Next.js Route Handlers
- **Database:** Supabase (PostgreSQL)
- **Validation:** Zod
- **Deployment:** Vercel

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The site works immediately with seed project data. Configure Supabase and admin env vars to unlock the full backend.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in values:

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | For backend | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | For backend | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | For admin CRUD | Supabase service role key |
| `ADMIN_EMAIL` | Recommended | Supabase Auth admin email |
| `ADMIN_PASSWORD` / `ADMIN_SECRET` | Fallback | Legacy password admin login |
| `RESEND_API_KEY` | Optional | Email notifications on contact |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical site URL for OG metadata |

## Supabase Setup (contact form + admin)

1. Create a free project at [supabase.com/dashboard](https://supabase.com/dashboard)
2. Open **SQL Editor** → run `supabase/schema.sql`, then `supabase/migrations/002_features.sql`
3. Copy **Project URL**, **anon**, and **service_role** keys into `.env.local` (or Vercel env vars)
4. Restart `npm run dev` / redeploy on Vercel

Until Supabase is connected, the public site still works with local project data. Visitors can contact you via email/phone on the Contact page.

## Admin Dashboard

1. Prefer Supabase Auth: set `ADMIN_EMAIL` and create that user in Supabase Auth
2. Or use legacy password auth with `ADMIN_PASSWORD` + `ADMIN_SECRET`
3. Visit `/admin/login` (not linked in public nav)

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the repo in [Vercel](https://vercel.com)
3. Add environment variables in Vercel project settings
4. Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## Customize

- Edit profile info in `src/lib/data/profile.ts`
- Update seed projects in `src/lib/data/projects.ts`
- Replace placeholder links (GitHub, LinkedIn, resume)

## Project Structure

```
src/
├── app/              # Pages and API routes
├── components/       # UI and feature components
├── lib/              # Supabase, auth, data helpers
└── types/            # Shared TypeScript types
supabase/
└── schema.sql        # Database schema
```

## Scripts

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```
