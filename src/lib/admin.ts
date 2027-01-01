import type { Session } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured, PROJECT_IMAGES_BUCKET } from './supabase';

/**
 * Admin data layer — authentication, CRUD, and image upload for the backend-
 * managed projects. All writes require an authenticated session; Row Level
 * Security allows only signed-in users to mutate these tables.
 */

export interface OngoingAdminRow {
  id: string;
  title: string;
  location: string;
  country: string;
  images: string[];
  progress: number;
  sort_order: number;
  is_published: boolean;
}

export type CompletedSection = 'hotel' | 'commercial';

export interface CompletedAdminRow {
  id: string;
  title: string;
  location: string;
  section: CompletedSection;
  completion_year: string | null;
  images: string[];
  sort_order: number;
  is_published: boolean;
  show_in_gallery: boolean;
}

export type OngoingInput = Omit<OngoingAdminRow, 'id'>;
export type CompletedInput = Omit<CompletedAdminRow, 'id'>;

function requireClient() {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(
      'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your environment.'
    );
  }
  return supabase;
}

// --- Auth --------------------------------------------------------------------

export async function getSession(): Promise<Session | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session ?? null;
}

export function onAuthChange(cb: (session: Session | null) => void): () => void {
  if (!isSupabaseConfigured || !supabase) return () => {};
  const { data } = supabase.auth.onAuthStateChange((_event, session) => cb(session));
  return () => data.subscription.unsubscribe();
}

export async function signIn(email: string, password: string): Promise<void> {
  const client = requireClient();
  const { error } = await client.auth.signInWithPassword({ email, password });
  if (error) throw error;
}

export async function signOut(): Promise<void> {
  const client = requireClient();
  await client.auth.signOut();
}

// --- Ongoing projects --------------------------------------------------------

export async function listOngoing(): Promise<OngoingAdminRow[]> {
  const client = requireClient();
  const { data, error } = await client
    .from('ongoing_projects')
    .select('id, title, location, country, images, progress, sort_order, is_published')
    .order('sort_order', { ascending: false })
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as OngoingAdminRow[];
}

export async function createOngoing(input: OngoingInput): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('ongoing_projects').insert(input);
  if (error) throw error;
}

export async function updateOngoing(id: string, patch: Partial<OngoingInput>): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('ongoing_projects').update(patch).eq('id', id);
  if (error) throw error;
}

export async function deleteOngoing(id: string): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('ongoing_projects').delete().eq('id', id);
  if (error) throw error;
}

// --- Completed projects ------------------------------------------------------

export async function listCompleted(): Promise<CompletedAdminRow[]> {
  const client = requireClient();
  const { data, error } = await client
    .from('completed_projects')
    .select('id, title, location, section, completion_year, images, sort_order, is_published, show_in_gallery')
    .order('sort_order', { ascending: false })
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as CompletedAdminRow[];
}

export async function createCompleted(input: CompletedInput): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('completed_projects').insert(input);
  if (error) throw error;
}

export async function updateCompleted(id: string, patch: Partial<CompletedInput>): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('completed_projects').update(patch).eq('id', id);
  if (error) throw error;
}

export async function deleteCompleted(id: string): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('completed_projects').delete().eq('id', id);
  if (error) throw error;
}

// --- Image upload ------------------------------------------------------------

const slugify = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

/**
 * Upload an image file to the public `project-images` bucket and return its
 * public URL (suitable for storing in a project's `images` array).
 */
export async function uploadProjectImage(file: File): Promise<string> {
  const client = requireClient();
  const id =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
  const path = `${id}-${slugify(file.name) || 'image'}`;

  const { error } = await client.storage
    .from(PROJECT_IMAGES_BUCKET)
    .upload(path, file, { cacheControl: '3600', upsert: false });
  if (error) throw error;

  const { data } = client.storage.from(PROJECT_IMAGES_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

// --- Overview ----------------------------------------------------------------

export interface OverviewCounts {
  ongoing: number | null;
  completed: number | null;
  vacancies: number | null;
  applications: number | null;
}

/** Row counts only. A table that cannot be read shows as unavailable, not zero. */
export async function overviewCounts(): Promise<OverviewCounts> {
  const client = requireClient();
  const count = async (table: string) => {
    const { count: total, error } = await client.from(table).select('id', { count: 'exact', head: true });
    return error ? null : total;
  };
  const [ongoing, completed, vacancies, applications] = await Promise.all([
    count('ongoing_projects'),
    count('completed_projects'),
    count('open_vacancies'),
    count('job_applications'),
  ]);
  return { ongoing, completed, vacancies, applications };
}
