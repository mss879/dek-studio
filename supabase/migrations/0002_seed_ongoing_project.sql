-- ===========================================================================
-- Seed the existing ongoing project so its progress can be managed from the
-- Supabase dashboard. Idempotent: re-running will not create duplicates.
--
-- The image path points at the hard-coded asset already in /public. The `%25`
-- is the URL-encoded "%" in the folder name and must be kept exactly as-is so
-- the browser resolves the file correctly.
-- ===========================================================================

insert into public.ongoing_projects (title, location, country, images, progress, sort_order)
select
  'One and Only Reethi Rah - Villas (Phase II)',
  'Villas (Phase II)',
  'Maldives',
  array[
    '/One and Only Reethi Rah - Villas (Phase II) - 3%25/WhatsApp Image 2025-12-20 at 4.43.22 PM (1).jpeg'
  ],
  3,
  100
where not exists (
  select 1
  from public.ongoing_projects
  where title = 'One and Only Reethi Rah - Villas (Phase II)'
);
