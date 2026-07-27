-- ===========================================================================
-- DEK Studio — backend-managed projects
-- ===========================================================================
-- Only NEW projects live in the database. The large existing portfolio stays
-- hard-coded in the frontend to keep backend storage minimal. Rows created here
-- are rendered ON TOP of the hard-coded content (Projects page + Gallery).
--
-- Apply with the Supabase CLI (`supabase db push`) or by pasting into the
-- Dashboard → SQL Editor.
-- ===========================================================================

-- --- Ongoing projects (progress is editable from the dashboard) --------------
create table if not exists public.ongoing_projects (
  id            uuid primary key default gen_random_uuid(),
  title         text not null,
  location      text not null default '',
  country       text not null default '',
  images        text[] not null default '{}',
  progress      integer not null default 0 check (progress >= 0 and progress <= 100),
  sort_order    integer not null default 0,   -- higher = shown first
  is_published  boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- --- Completed projects ------------------------------------------------------
-- `section` routes the project into one of the two Projects-page groups.
-- `show_in_gallery` mirrors the project's images into the Gallery page.
create table if not exists public.completed_projects (
  id               uuid primary key default gen_random_uuid(),
  title            text not null,
  location         text not null default '',
  section          text not null default 'hotel' check (section in ('hotel', 'commercial')),
  completion_year  text,
  images           text[] not null default '{}',
  sort_order       integer not null default 0,  -- higher = shown first
  is_published     boolean not null default true,
  show_in_gallery  boolean not null default true,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

-- --- Admin allowlist ---------------------------------------------------------
-- Only auth users whose id is in this table may write. This is safe even if
-- Supabase email sign-up is left enabled — a self-registered user is NOT an
-- admin until you add their id here. After creating your login in
-- Authentication → Users, run (in the SQL Editor, which uses the service role):
--   insert into public.admins (user_id) values ('<the-user-uuid>');
create table if not exists public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

-- --- Ordering indexes --------------------------------------------------------
create index if not exists idx_ongoing_published
  on public.ongoing_projects (is_published, sort_order desc, created_at desc);

create index if not exists idx_completed_published
  on public.completed_projects (is_published, section, sort_order desc, created_at desc);

-- --- Keep updated_at fresh ---------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace trigger trg_ongoing_updated
  before update on public.ongoing_projects
  for each row execute function public.set_updated_at();

create or replace trigger trg_completed_updated
  before update on public.completed_projects
  for each row execute function public.set_updated_at();

-- Returns true when the current user is in the admins allowlist. SECURITY
-- DEFINER so the check itself is not blocked by RLS on the admins table.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- --- Row Level Security ------------------------------------------------------
alter table public.ongoing_projects   enable row level security;
alter table public.completed_projects enable row level security;
alter table public.admins             enable row level security;

-- Admins may read the allowlist (rows are added via the service role / SQL Editor).
drop policy if exists "Admins read allowlist" on public.admins;
create policy "Admins read allowlist"
  on public.admins
  for select
  to authenticated
  using (public.is_admin());

-- Public (anon + authenticated) may read published rows only.
drop policy if exists "Public read published ongoing" on public.ongoing_projects;
create policy "Public read published ongoing"
  on public.ongoing_projects
  for select
  using (is_published = true);

drop policy if exists "Public read published completed" on public.completed_projects;
create policy "Public read published completed"
  on public.completed_projects
  for select
  using (is_published = true);

-- Only allow-listed admins may insert / update / delete.
drop policy if exists "Authenticated manage ongoing" on public.ongoing_projects;
drop policy if exists "Admins manage ongoing" on public.ongoing_projects;
create policy "Admins manage ongoing"
  on public.ongoing_projects
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Authenticated manage completed" on public.completed_projects;
drop policy if exists "Admins manage completed" on public.completed_projects;
create policy "Admins manage completed"
  on public.completed_projects
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- --- Storage bucket for uploaded project images ------------------------------
-- Public bucket so images are served via public URLs (which are what you store
-- in the `images` text[] columns).
insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

drop policy if exists "Public read project-images" on storage.objects;
create policy "Public read project-images"
  on storage.objects
  for select
  using (bucket_id = 'project-images');

drop policy if exists "Authenticated manage project-images" on storage.objects;
drop policy if exists "Admins manage project-images" on storage.objects;
create policy "Admins manage project-images"
  on storage.objects
  for all
  to authenticated
  using (bucket_id = 'project-images' and public.is_admin())
  with check (bucket_id = 'project-images' and public.is_admin());
