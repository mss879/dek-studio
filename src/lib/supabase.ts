import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * Supabase client.
 *
 * The site is designed to work with OR without Supabase configured:
 *  - When the env vars are present, backend-managed projects are fetched and
 *    merged on top of the hard-coded content.
 *  - When they are absent (or a request fails), the site silently falls back to
 *    the hard-coded content only, so a missing/broken backend never breaks the
 *    public website.
 *
 * Set these in a local `.env` file for development and in the Netlify
 * dashboard (Site settings → Environment variables) for production:
 *   VITE_SUPABASE_URL=...
 *   VITE_SUPABASE_ANON_KEY=...
 */
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured =
  typeof supabaseUrl === 'string' &&
  supabaseUrl.startsWith('http') &&
  typeof supabaseAnonKey === 'string' &&
  supabaseAnonKey.length > 0;

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl as string, supabaseAnonKey as string, {
      auth: {
        // Persist the admin session so a page refresh keeps them signed in.
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    })
  : null;

/** Name of the public Storage bucket that holds uploaded project images. */
export const PROJECT_IMAGES_BUCKET = 'project-images';
