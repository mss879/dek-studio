-- Disposable vanilla PostgreSQL database only. Minimal local Supabase fixtures.
create role anon nologin;
create role authenticated nologin;
create role service_role nologin bypassrls;
create role authenticator login noinherit;
grant anon, authenticated, service_role to authenticator;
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
\ir ../../supabase/migrations/0001_init_projects.sql
insert into public.admins(user_id) values ('aaaaaaaa-aaaa-4aaa-aaaa-aaaaaaaaaaaa');
\ir ../../supabase/migrations/20261230085851_careers.sql
\ir ../../supabase/migrations/20261230085851_careers.sql
