-- Disposable vanilla PostgreSQL database only. Minimal local Supabase fixtures.
\if :{?standalone}
-- Roles were created by the main fixture in this disposable cluster.
\else
create role anon nologin;
create role authenticated nologin;
create role service_role nologin bypassrls;
create role authenticator login noinherit;
grant anon, authenticated, service_role to authenticator;
\endif
create schema auth;
create table auth.users (id uuid primary key);
create function auth.uid() returns uuid language sql stable as $$
  select (nullif(current_setting('request.jwt.claims',true),'')::jsonb->>'sub')::uuid;
$$;
create schema storage;
create table storage.buckets(id text primary key,name text,public boolean,file_size_limit bigint,allowed_mime_types text[]);
create table storage.objects(id uuid primary key default gen_random_uuid(),bucket_id text references storage.buckets(id),name text,unique(bucket_id,name));
alter table storage.objects enable row level security;
grant usage on schema auth, storage to anon, authenticated, service_role;
grant all on storage.objects to anon,authenticated,service_role;
alter default privileges in schema public grant all on tables to anon,authenticated,service_role;
insert into auth.users values ('aaaaaaaa-aaaa-4aaa-aaaa-aaaaaaaaaaaa'), ('bbbbbbbb-bbbb-4bbb-bbbb-bbbbbbbbbbbb');
\if :{?standalone}
-- Older installations can have a project bucket but no admin helpers.
insert into storage.buckets(id,name,public) values ('project-images','project-images',true);
\ir ../../supabase/migrations/20261230085851_careers.sql
do $$ begin
  assert not exists (select from public.admins);
  assert not has_function_privilege('anon','public.is_admin()','execute');
  assert not has_table_privilege('authenticated','public.admins','insert');
  assert not has_table_privilege('authenticated','public.admins','update');
  assert not has_table_privilege('authenticated','public.admins','delete');
  assert (select relrowsecurity from pg_class where oid='public.admins'::regclass);
end $$;
\else
\ir ../../supabase/migrations/0001_init_projects.sql
\endif
insert into public.admins(user_id) values ('aaaaaaaa-aaaa-4aaa-aaaa-aaaaaaaaaaaa');
create temporary table helpers_before as
  select pg_get_functiondef('public.is_admin()'::regprocedure) as admin_body,
         pg_get_functiondef('public.set_updated_at()'::regprocedure) as trigger_body;
\ir ../../supabase/migrations/20261230085851_careers.sql
\ir ../../supabase/migrations/20261230085851_careers.sql
do $$ begin
  assert (select count(*) from public.admins) = 1;
  assert (select admin_body = pg_get_functiondef('public.is_admin()'::regprocedure)
    and trigger_body = pg_get_functiondef('public.set_updated_at()'::regprocedure)
    from helpers_before);
end $$;
