-- Portfolio schema for Supabase
-- Run this in the Supabase SQL editor

create extension if not exists "pgcrypto";

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  long_description text,
  tech_stack text[] not null default '{}',
  github_url text,
  live_url text,
  featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.projects enable row level security;
alter table public.contact_submissions enable row level security;

create policy "Public read projects"
  on public.projects
  for select
  using (true);

create policy "Public insert contact submissions"
  on public.contact_submissions
  for insert
  with check (true);

-- Seed sample projects (optional)
insert into public.projects (title, description, long_description, tech_stack, github_url, live_url, featured, sort_order)
values
  (
    'Portfolio Platform',
    'A fullstack portfolio with contact form, admin dashboard, and Supabase backend.',
    'Built with Next.js App Router, TypeScript, and Supabase.',
    array['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    'https://github.com',
    null,
    true,
    1
  ),
  (
    'Task Manager API',
    'RESTful task management API with authentication and PostgreSQL persistence.',
    'Node.js backend with JWT auth and role-based access.',
    array['Node.js', 'Express', 'PostgreSQL', 'JWT'],
    'https://github.com',
    null,
    true,
    2
  )
on conflict do nothing;
