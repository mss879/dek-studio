# DEK Studio — Supabase backend

Only **new** projects live in Supabase. The large existing portfolio stays
hard-coded in the frontend to keep backend storage minimal. Anything you add in
Supabase is rendered **on top of** the hard-coded content.

## What is backend-managed

| Content | Table | Where it appears |
| --- | --- | --- |
| Ongoing projects + progress % | `ongoing_projects` | Projects page → "Ongoing Projects" |
| Completed projects | `completed_projects` | Projects page → "Completed Hotels & Resorts" or "Completed Commercial & Residential", and (optionally) the Gallery |

## One-time setup

1. **Create a Supabase project** at https://supabase.com.
2. **Apply the migrations** in `supabase/migrations` (in order):
   - Dashboard → SQL Editor → paste each file and run, **or**
   - Supabase CLI: `supabase link` then `supabase db push`.
3. **Create your admin login**: Dashboard → Authentication → Users → *Add user*
   (set a password). Then **allow-list that user** so it can write — SQL Editor:
   ```sql
   insert into public.admins (user_id) values ('<paste-the-user-uuid>');
   ```
   Only ids in `public.admins` can insert/update/delete; everyone else (incl.
   any self-registered account) has read-only access. The public can only read
   published rows.
4. **Add the keys** (Dashboard → Project Settings → API):
   - Local dev: put `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env`
     (copy `.env.example`).
   - Production: add the same two variables in Netlify → Site settings →
     Environment variables, then redeploy.

> The site works fine with no keys set — it just shows the hard-coded projects.

## Adding a project

The easiest way is the built-in admin panel at **`/admin`** (e.g.
`https://dek-studio.com/admin`) — sign in with your allow-listed admin user to
add/edit/delete projects, drag the progress slider, and upload images. You can
also use Dashboard → **Table Editor** (or SQL) directly. Images go in the
`images` column as a list of URLs.

### Getting image URLs

Upload photos to Dashboard → **Storage** → `project-images` bucket, then copy
each file's **public URL** into the `images` array. (Any public image URL also
works.) The **first** image is the card thumbnail; the **second** shows on
hover; clicking a card opens all images in the lightbox.

### Ongoing project fields

| Column | Notes |
| --- | --- |
| `title`, `location`, `country` | text |
| `images` | `{ "https://…/a.jpg", "https://…/b.jpg" }` |
| `progress` | 0–100; edit this any time to update the progress bar |
| `sort_order` | higher shows first (default 0) |
| `is_published` | set false to hide |

### Completed project fields

| Column | Notes |
| --- | --- |
| `title`, `location` | text |
| `section` | `hotel` or `commercial` — picks which group it lists under |
| `completion_year` | e.g. `2026` (used for the sort toggle) |
| `images` | `{ "https://…/a.jpg", "https://…/b.jpg" }` |
| `show_in_gallery` | `true` also adds every image to the Gallery page |
| `sort_order` | higher shows first (default 0) |
| `is_published` | set false to hide |

New completed projects always appear **before** the hard-coded ones.
