import { supabase, isSupabaseConfigured } from './supabase';

/**
 * Backend-managed project types.
 *
 * These mirror the `ongoing_projects` and `completed_projects` tables created
 * by the SQL migrations in `/supabase/migrations`. Only NEW projects live in
 * the database — the large existing portfolio stays hard-coded in the
 * components to keep backend storage minimal. Backend rows are rendered ON TOP
 * of the hard-coded content.
 */

export interface OngoingProject {
  id: string;
  title: string;
  location: string;
  country: string;
  images: string[];
  progress: number;
}

export type CompletedSection = 'hotel' | 'commercial';

export interface CompletedProject {
  id: string;
  title: string;
  location: string;
  section: CompletedSection;
  completionYear?: string;
  images: string[];
  showInGallery: boolean;
}

export interface GalleryImage {
  id: number | string;
  src: string;
  alt: string;
  category: string;
  project: string;
  location: string;
  completionYear?: string;
}

// --- Row shapes as returned by Supabase (snake_case) ---
interface OngoingRow {
  id: string;
  title: string;
  location: string;
  country: string;
  images: string[] | null;
  progress: number | null;
}

interface CompletedRow {
  id: string;
  title: string;
  location: string;
  section: string | null;
  completion_year: string | null;
  images: string[] | null;
  show_in_gallery: boolean | null;
}

const clampProgress = (value: number | null): number => {
  const n = typeof value === 'number' ? value : 0;
  if (Number.isNaN(n)) return 0;
  return Math.min(100, Math.max(0, Math.round(n)));
};

/**
 * Fetch backend-managed ongoing projects, ordered so the most recently
 * prioritised project appears first. Returns [] when Supabase is not
 * configured or on any error, so callers can safely fall back.
 */
export async function fetchOngoingProjects(): Promise<OngoingProject[]> {
  if (!isSupabaseConfigured || !supabase) return [];

  try {
    const { data, error } = await supabase
      .from('ongoing_projects')
      .select('id, title, location, country, images, progress')
      .eq('is_published', true)
      .order('sort_order', { ascending: false })
      .order('created_at', { ascending: false });

    if (error) throw error;

    return (data as OngoingRow[]).map((row) => ({
      id: row.id,
      title: row.title,
      location: row.location,
      country: row.country,
      images: (row.images ?? []).filter(Boolean),
      progress: clampProgress(row.progress),
    }));
  } catch (err) {
    console.warn('[projects] Failed to load ongoing projects from Supabase:', err);
    return [];
  }
}

/**
 * Fetch backend-managed completed projects. Returns [] when Supabase is not
 * configured or on any error.
 */
export async function fetchCompletedProjects(): Promise<CompletedProject[]> {
  if (!isSupabaseConfigured || !supabase) return [];

  try {
    const { data, error } = await supabase
      .from('completed_projects')
      .select('id, title, location, section, completion_year, images, show_in_gallery')
      .eq('is_published', true)
      .order('sort_order', { ascending: false })
      .order('created_at', { ascending: false });

    if (error) throw error;

    return (data as CompletedRow[]).map((row) => ({
      id: row.id,
      title: row.title,
      location: row.location,
      section: (row.section === 'commercial' ? 'commercial' : 'hotel') as CompletedSection,
      completionYear: row.completion_year ?? undefined,
      images: (row.images ?? []).filter(Boolean),
      showInGallery: row.show_in_gallery ?? true,
    }));
  } catch (err) {
    console.warn('[projects] Failed to load completed projects from Supabase:', err);
    return [];
  }
}

/**
 * Flatten backend completed projects into per-image gallery entries so they can
 * be prepended to the hard-coded gallery. Only projects flagged
 * `show_in_gallery` are included.
 */
export function completedProjectsToGalleryImages(
  projects: CompletedProject[]
): GalleryImage[] {
  return projects
    .filter((p) => p.showInGallery && p.images.length > 0)
    .flatMap((p) =>
      p.images.map((src, i) => ({
        id: `db-${p.id}-${i}`,
        src,
        alt: `${p.title} - ${p.location}`,
        category: 'completed',
        project: p.title,
        location: p.location,
        completionYear: p.completionYear,
      }))
    );
}
