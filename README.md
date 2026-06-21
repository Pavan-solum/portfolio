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

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | For backend | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | For backend | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | For admin CRUD | Supabase service role key |
| `ADMIN_PASSWORD` | For admin login | Admin dashboard password |
| `ADMIN_SECRET` | For admin login | Secret used to sign admin session cookie |

## Supabase Setup (contact form)

A `.env.local` file has been created in the project root. You only need to add your Supabase keys:

1. Create a free project at [supabase.com/dashboard](https://supabase.com/dashboard)
2. Open **SQL Editor** → paste and run `supabase/schema.sql`
3. Go to **Settings → API** and copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key → `SUPABASE_SERVICE_ROLE_KEY`
4. Paste the values into `.env.local`
5. **Restart** the dev server: `npm run dev`

The contact page shows a setup banner until Supabase is configured.

## Admin Dashboard

1. Set `ADMIN_PASSWORD` and `ADMIN_SECRET` in `.env.local`
2. Visit `/admin/login`
3. Manage projects and view contact submissions at `/admin`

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
