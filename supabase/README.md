# DEK Studio — Supabase backend

For the project portfolio, only **new** projects live in Supabase. The large existing portfolio stays
hard-coded in the frontend to keep backend storage minimal. Anything you add in
the project tables is rendered **on top of** the hard-coded content.

## Careers setup

Open the [careers migration](migrations/20261230085851_careers.sql) in the target Supabase project's SQL Editor. It uses standard Supabase Auth and Storage on PostgreSQL 15 or later. It creates missing helpers and the admin allowlist as needed, preserves existing helper implementations and does not add sample jobs or applications.

If you saw error `42883` for `public.is_admin()`, use this updated file from the beginning. You do not need to reapply the project migrations. To enable a specific administrator, copy their User UID from **Authentication → Users**. In the SQL Editor copy only, replace `null` in `admin_user_id uuid := null;` with their UUID in single quotes. Leave it as `null` if the account is already listed in `public.admins`. An empty allowlist grants access to nobody. Run the entire file together. You can safely repeat it for another administrator.

From the repo root, sign in to the Supabase CLI with an account that can deploy to the same project as `VITE_SUPABASE_URL`. Deploy the public upload handler before releasing the frontend.

```sh
supabase functions deploy apply-vacancy --project-ref covnvrlnkkgrbytlcmrj --use-api --no-verify-jwt
```

The project reference above matches this checkout at handoff. Replace it for a different environment. The browser sends a form to `apply-vacancy`. It is public so applicants can apply without a password. Only this function uses the server key provided by Supabase. Never put it in Vite or Netlify's public build variables. Keep the existing URL and anon key. No mail provider, new browser keys or public file URLs are needed. Deploy the website using its usual Netlify build after both backend steps.

1. In `/admin/careers`, select **New vacancy**. Enter a title, location, employment type and description. Optionally add requirements and a closing date. Select **Published** to accept applications. Draft and closed jobs remain private. Closing dates run through the end of the selected date in Asia/Colombo.
2. Open `/careers` in a private browser session, expand the role and select **Apply now**. Test with a synthetic PDF. The first submission for each email and job wins. Repeating a successful upload preserves the original. A timed-out upload can be retried after five minutes if still incomplete.
3. In the vacancy's **Applications** view, verify the contact details, note and downloaded PDF. Confirm the private `career-cvs` bucket only allows admin downloads. Sign out and verify that no file can be retrieved without authorization. Close the job, confirm it disappears, then remove the test application before deleting the test job.
4. Review storage usage and agree a retention period with the client. Closing a role keeps its applications. **Remove** permanently deletes the CV and record, with a confirmation. Use Storage APIs for files. An interrupted removal may leave an incomplete record. Refresh and remove it after the recovery window.

The form accepts one PDF up to 5 MiB. The Edge Function checks type, extension, size and PDF markers. It does not scan for malware. Use a maintained PDF viewer and treat all uploads as untrusted. The server limits each job to 20 new applications per rolling minute. Monitor abuse and quota usage, especially on the free plan. Uploaded files count toward Storage and downloads toward bandwidth.

If release verification fails, keep vacancies in draft or closed and roll back the frontend. Preserve applicant records and the private bucket. Do not drop the tables or expose the files.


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
