import { supabase } from './supabase';

export const employmentTypes = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Temporary'] as const;
export const maxCvBytes = 5 * 1024 * 1024;

export interface Opening {
  id: string;
  title: string;
  location: string;
  description: string;
  requirements: string;
  employment_type: (typeof employmentTypes)[number];
  closing_date: string | null;
}
export interface Vacancy extends Opening {
  status: 'draft' | 'published' | 'closed';
  updated_at: string;
}
export type VacancyInput = Omit<Vacancy, 'id' | 'updated_at'>;
export interface Application {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  cover_note: string;
  created_at: string;
  cv_available: boolean;
  cv_path: string;
  removable: boolean;
}

function client() {
  if (!supabase) throw new Error('Careers is unavailable.');
  return supabase;
}

export const closingDate = (date: string) =>
  new Date(date + 'T00:00:00Z').toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
export const todayInColombo = () =>
  new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Colombo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

const openingColumns = 'id,title,location,employment_type,description,requirements,closing_date';
const vacancyColumns = openingColumns + ',status,updated_at';
const applicationColumns =
  'id,full_name,email,phone,cover_note,created_at,cv_available,cv_path,removable';

export async function listOpenings(): Promise<Opening[]> {
  const { data, error } = await client()
    .from('open_vacancies')
    .select(openingColumns)
    .order('created_at', { ascending: false })
    .limit(100)
    .returns<Opening[]>();
  // Missing table (the code depends on the API version): the careers tables do
  // not exist yet, so nothing can be open. The admin screen still reports it.
  if (error && ['PGRST205', '42P01'].includes(error.code)) return [];
  if (error) throw error;
  return data ?? [];
}

export async function submitApplication(form: FormData) {
  const { data, error } = await client().functions.invoke('apply-vacancy', { body: form, timeout: 90000 });
  if (!error && data?.message === 'received') return;
  let reason: string | undefined;
  if (error?.context instanceof Response) {
    reason = (await error.context.json().catch(() => ({}))).message;
  }
  const messages: Record<string, string> = {
    closed: 'This vacancy has closed. Please check the current openings.',
    pending: 'Your previous upload is still processing. Please try again in five minutes.',
    busy: 'We are receiving a lot of applications. Please try again in a minute.',
    invalid: 'Check your contact details and CV, then try again.',
    pdf: 'Please choose a valid PDF file up to 5 MB.',
  };
  throw new Error(
    messages[reason ?? ''] ??
      'We couldn’t confirm your application. Please retry with the same email address.'
  );
}

export async function listVacancies(): Promise<Vacancy[]> {
  const { data, error } = await client()
    .from('vacancies')
    .select(vacancyColumns)
    .order('created_at', { ascending: false })
    .limit(200)
    .returns<Vacancy[]>();
  if (error) throw error;
  return data ?? [];
}

export async function saveVacancy(input: VacancyInput, current?: Vacancy): Promise<Vacancy> {
  const table = client().from('vacancies');
  const query = current
    ? table.update(input).eq('id', current.id).eq('updated_at', current.updated_at)
    : table.insert(input);
  const { data, error } = await query.select(vacancyColumns).single<Vacancy>();
  if (error) throw new Error('Could not save. Check your access or refresh to see recent edits.');
  return data;
}

export async function deleteVacancy(job: Vacancy) {
  const { error } = await client()
    .from('vacancies')
    .delete()
    .eq('id', job.id)
    .eq('updated_at', job.updated_at)
    .select('id')
    .single();
  if (error)
    throw new Error(
      error.code === '23503'
        ? 'This vacancy has applications. Close it to keep the applications or remove them before deleting the vacancy.'
        : 'Could not delete this vacancy. Refresh and try again.'
    );
}

export const pageSize = 20;
export async function listApplications(id: string, page: number) {
  const first = page * pageSize;
  const { data, count, error } = await client()
    .from('career_inbox')
    .select(applicationColumns, { count: 'exact' })
    .eq('vacancy_id', id)
    .order('created_at', { ascending: false })
    .order('id')
    .range(first, first + pageSize - 1);
  if (error) throw error;
  return { rows: (data ?? []) as Application[], count: count ?? 0 };
}

const seenKey = 'dek-admin-careers-seen';
export const markApplicationsSeen = () => localStorage.setItem(seenKey, new Date().toISOString());

export async function countNewApplications(): Promise<number> {
  const { count, error } = await client()
    .from('job_applications')
    .select('id', { count: 'exact', head: true })
    .gt('created_at', localStorage.getItem(seenKey) ?? '1970-01-01');
  return error ? 0 : (count ?? 0);
}

const cvBucket = () => client().storage.from('career-cvs');

export async function downloadCv(application: Application) {
  const { data, error } = await cvBucket().download(application.cv_path);
  if (error || !data) throw new Error('Unable to download the CV. Refresh and try again.');
  const url = URL.createObjectURL(data);
  const a = document.createElement('a');
  a.href = url;
  a.download =
    'CV-' +
    application.full_name.replace(/[^\p{L}\p{N} -]/gu, '').slice(0, 70) +
    '-' +
    application.id.slice(0, 8) +
    '.pdf';
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 10000);
}

export async function removeApplication(application: Application) {
  if (application.cv_available) {
    const { error } = await cvBucket().remove([application.cv_path]);
    if (error) throw new Error('Unable to remove the CV. Refresh the list and retry.');
  }
  const { error } = await client()
    .from('job_applications')
    .delete()
    .eq('id', application.id)
    .select('id')
    .single();
  if (error) throw new Error('Could not finish removing the application. Refresh the list and retry.');
}
