-- DEK Studio Careers. Run the entire file in the Supabase SQL Editor.
-- If the admin is not already allowlisted, replace null below with their
-- quoted UUID from Authentication > Users, in the SQL Editor only.
begin;

do $setup$
declare
  admin_user_id uuid := null;
begin
  -- Older project installations may lack one or both helpers from 0001.
  -- Preserve existing implementations and never infer admins from sign-ins.
  if to_regprocedure('public.set_updated_at()') is null then
    create function public.set_updated_at() returns trigger
    language plpgsql set search_path = '' as $trigger$
    begin
      new.updated_at = now();
      return new;
    end;
    $trigger$;
  end if;

  if to_regprocedure('public.is_admin()') is null then
    create table if not exists public.admins (
      user_id uuid primary key references auth.users(id) on delete cascade,
      created_at timestamptz not null default now()
    );
    alter table public.admins enable row level security;
    revoke all on public.admins from public, anon, authenticated;
    grant select (user_id) on public.admins to authenticated;
    drop policy if exists "Check own admin membership" on public.admins;
    create policy "Check own admin membership" on public.admins
      for select to authenticated using (user_id = (select auth.uid()));

    create function public.is_admin() returns boolean
    language sql stable security invoker set search_path = '' as $check$
      select exists (select 1 from public.admins where user_id = (select auth.uid()));
    $check$;
    revoke all on function public.is_admin() from public, anon;
  end if;

  if admin_user_id is not null then
    if not exists (select 1 from auth.users where id = admin_user_id) then
      raise exception 'Admin UUID not found in Authentication > Users for this project.';
    end if;
    insert into public.admins (user_id) values (admin_user_id)
      on conflict (user_id) do nothing;
  end if;
end;
$setup$;

create table if not exists public.vacancies (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 1 and 140 and title ~ '[^[:space:]]'),
  location text not null check (char_length(btrim(location)) between 1 and 140 and location ~ '[^[:space:]]'),
  employment_type text not null check (employment_type in ('Full-time','Part-time','Contract','Internship','Temporary')),
  description text not null check (char_length(description) between 1 and 10000 and description ~ '[^[:space:]]'),
  requirements text not null default '' check (char_length(requirements) <= 6000),
  status text not null default 'draft' check (status in ('draft','published','closed')),
  closing_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create or replace trigger vacancies_updated_at before update on public.vacancies
  for each row execute function public.set_updated_at();

create table if not exists public.job_applications (
  id uuid primary key default gen_random_uuid(),
  vacancy_id uuid not null references public.vacancies(id) on delete restrict,
  full_name text not null check (char_length(btrim(full_name)) between 2 and 140),
  email text not null check (char_length(email) <= 254 and email = lower(btrim(email))
    and email ~ '^[^@[:space:]]+@[^@[:space:]]+[.][^@[:space:]]+$'),
  phone text not null check (phone ~ '^[+]?[0-9(). -]{7,30}$'
    and char_length(regexp_replace(phone, '[^0-9]', '', 'g')) between 7 and 15),
  cover_note text not null default '' check (char_length(cover_note) <= 3000),
  cv_path text generated always as (vacancy_id::text || '/' || id::text || '.pdf') stored,
  created_at timestamptz not null default now(),
  unique (vacancy_id,email)
);
create index if not exists applications_by_vacancy_date
  on public.job_applications(vacancy_id,created_at desc);

alter table public.vacancies enable row level security;
alter table public.job_applications enable row level security;
revoke all on public.vacancies, public.job_applications from public, anon, authenticated;
grant select on public.vacancies to anon, authenticated, service_role;
grant insert, update, delete on public.vacancies to authenticated;
grant select, delete on public.job_applications to authenticated;
grant insert, select, delete on public.job_applications to service_role;
-- Row locks taken by the reservation RPC require UPDATE privilege.
grant update (status) on public.vacancies to service_role;
grant execute on function public.is_admin() to authenticated;

drop policy if exists "Open vacancies" on public.vacancies;
create policy "Open vacancies" on public.vacancies for select to anon
  using (status = 'published' and (closing_date is null or closing_date >= (now() at time zone 'Asia/Colombo')::date));
drop policy if exists "Signed in vacancy access" on public.vacancies;
create policy "Signed in vacancy access" on public.vacancies for select to authenticated
  using ((status = 'published' and (closing_date is null or closing_date >= (now() at time zone 'Asia/Colombo')::date))
         or (select public.is_admin()));
drop policy if exists "Create vacancies" on public.vacancies;
create policy "Create vacancies" on public.vacancies for insert to authenticated
  with check ((select public.is_admin()));
drop policy if exists "Edit vacancies" on public.vacancies;
create policy "Edit vacancies" on public.vacancies for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
drop policy if exists "Delete vacancies" on public.vacancies;
create policy "Delete vacancies" on public.vacancies for delete to authenticated
  using ((select public.is_admin()));

-- Also filter the public page when an admin visits it while signed in.
create or replace view public.open_vacancies with (security_invoker = true) as
  select id,title,location,employment_type,description,requirements,closing_date,created_at
  from public.vacancies
  where status = 'published' and (closing_date is null or closing_date >= (now() at time zone 'Asia/Colombo')::date);
revoke all on public.open_vacancies from public, anon, authenticated;
grant select on public.open_vacancies to anon, authenticated, service_role;

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
  values ('career-cvs','career-cvs',false,5242880,array['application/pdf'])
  on conflict (id) do update set public=false, file_size_limit=5242880, allowed_mime_types=array['application/pdf'];

-- Guard this bucket even if another bucket has overly broad permissive policies.
-- The service role used inside the Edge Function bypasses these policies.
drop policy if exists "Keep career CVs private" on storage.objects;
create policy "Keep career CVs private" on storage.objects as restrictive for all to anon
  using (bucket_id <> 'career-cvs') with check (bucket_id <> 'career-cvs');
drop policy if exists "Restrict career CV access" on storage.objects;
create policy "Restrict career CV access" on storage.objects as restrictive for all to authenticated
  using (bucket_id <> 'career-cvs' or (select public.is_admin()))
  with check (bucket_id <> 'career-cvs');
drop policy if exists "Never move career CVs" on storage.objects;
create policy "Never move career CVs" on storage.objects as restrictive for update to authenticated
  using (bucket_id <> 'career-cvs') with check (bucket_id <> 'career-cvs');

-- Only the service role (in the Edge Function) can upload. No object updates.
drop policy if exists "Read recruitment PDFs" on storage.objects;
create policy "Read recruitment PDFs" on storage.objects for select to authenticated
  using (bucket_id = 'career-cvs' and (select public.is_admin()));
drop policy if exists "Remove recruitment PDFs" on storage.objects;
create policy "Remove recruitment PDFs" on storage.objects for delete to authenticated
  using (bucket_id = 'career-cvs' and (select public.is_admin()));

drop policy if exists "Read job applications" on public.job_applications;
create policy "Read job applications" on public.job_applications for select to authenticated
  using ((select public.is_admin()));
-- Always remove files via Storage first. Keep a retryable row if removal fails.
drop policy if exists "Remove job applications" on public.job_applications;
create policy "Remove job applications" on public.job_applications for delete to authenticated
  using ((select public.is_admin()) and not exists (
    select 1 from storage.objects o where o.bucket_id='career-cvs' and o.name=cv_path
  ));

-- An upload is complete only when the object exists. This avoids a second
-- client commit step and allows recovery if a worker stops mid-request.
create or replace view public.career_inbox with (security_invoker = true) as
  select a.*, (o.id is not null) as cv_available,
    (o.id is not null or a.created_at < now() - interval '5 minutes') as removable
  from public.job_applications a left join storage.objects o
    on o.bucket_id='career-cvs' and o.name=a.cv_path;
revoke all on public.career_inbox from public, anon, authenticated;
grant select on public.career_inbox to authenticated, service_role;

-- Service-only entry point. Lock the job while checking its deadline and
-- reserving the unique email. Neither the row ID nor the path goes to the applicant.
create or replace function public.reserve_job_application(
  p_vacancy uuid, p_name text, p_email text, p_phone text, p_note text
) returns text language plpgsql security invoker set search_path = '' as $$
declare
  path text;
  prior public.career_inbox%rowtype;
begin
  perform 1 from public.vacancies
    where id=p_vacancy and status='published'
    and (closing_date is null or closing_date >= (now() at time zone 'Asia/Colombo')::date)
    for update;
  if not found then return 'closed'; end if;

  select * into prior from public.career_inbox
    where vacancy_id=p_vacancy and email=lower(btrim(p_email));
  if found then
    if prior.cv_available then return 'received'; end if;
    if not prior.removable then return 'pending'; end if;
    delete from public.job_applications where id=prior.id;
  end if;

  if (select count(*) from public.job_applications where vacancy_id=p_vacancy
        and created_at > now() - interval '1 minute') >= 20 then
    return 'busy';
  end if;

  insert into public.job_applications(vacancy_id,full_name,email,phone,cover_note)
    values (p_vacancy,btrim(p_name),lower(btrim(p_email)),btrim(p_phone),btrim(p_note))
    returning cv_path into path;
  return path;
end;
$$;
revoke all on function public.reserve_job_application(uuid,text,text,text,text) from public, anon, authenticated;
grant execute on function public.reserve_job_application(uuid,text,text,text,text) to service_role;

-- Called only after a definitive Storage failure. Never discard a completed upload.
create or replace function public.cancel_job_upload(p_path text)
returns void language sql security invoker set search_path = '' as $$
  delete from public.job_applications a where a.cv_path=p_path
    and not exists (select 1 from storage.objects o where o.bucket_id='career-cvs' and o.name=a.cv_path);
$$;
revoke all on function public.cancel_job_upload(text) from public, anon, authenticated;
grant execute on function public.cancel_job_upload(text) to service_role;
notify pgrst, 'reload schema';
commit;
