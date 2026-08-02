-- Phase 2 & 3 migration — run in Supabase SQL Editor after schema.sql

alter table public.projects
  add column if not exists slug text,
  add column if not exists image_url text,
  add column if not exists problem text,
  add column if not exists solution text,
  add column if not exists impact text,
  add column if not exists highlights text[] default '{}';

create unique index if not exists projects_slug_idx on public.projects (slug);

create table if not exists public.page_views (
  id uuid primary key default gen_random_uuid(),
  path text not null,
  referrer text,
  created_at timestamptz not null default now()
);

alter table public.page_views enable row level security;

create policy "Public insert page views"
  on public.page_views
  for insert
  with check (true);

-- Update seed slugs (optional)
update public.projects set slug = 'portfolio-platform' where title = 'Portfolio Platform' and slug is null;
update public.projects set slug = 'task-manager-api' where title = 'Task Manager API' and slug is null;
