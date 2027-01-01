import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, Download, Pencil, Plus, RefreshCw, Trash2, Users } from 'lucide-react';
import {
  closingDate,
  deleteVacancy,
  downloadCv,
  employmentTypes,
  listApplications,
  listVacancies,
  pageSize,
  removeApplication,
  saveVacancy,
  todayInColombo,
  type Application,
  type Vacancy,
  type VacancyInput,
} from '../../lib/careers';

const control =
  'mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-base font-normal focus:ring-2 focus:ring-blue-400';
const primary =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60';
const secondary =
  'inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-60';
const back = 'mb-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline';
const danger =
  'inline-flex items-center justify-center gap-1.5 rounded-lg p-2.5 text-sm font-medium text-red-700 hover:bg-red-50 disabled:opacity-60';
const blank: VacancyInput = {
  title: '',
  location: '',
  employment_type: 'Full-time',
  description: '',
  requirements: '',
  status: 'draft',
  closing_date: null,
};

function Placeholder({ label }: { label: string }) {
  return (
    <div role="status" className="mt-5">
      <span className="sr-only">{label}</span>
      {[0, 1, 2].map((row) => (
        <div key={row} className="flex animate-pulse items-center justify-between gap-4 border-t py-5">
          <div className="min-w-0 flex-1 space-y-2">
            <div className="h-5 w-1/2 max-w-xs rounded bg-slate-200" />
            <div className="h-4 w-3/4 max-w-sm rounded bg-slate-100" />
          </div>
          <div className="h-10 w-28 shrink-0 rounded-lg bg-slate-100" />
        </div>
      ))}
    </div>
  );
}

function VacancyEditor({ current, exit }: { current?: Vacancy; exit: () => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const initial = current ?? blank;
  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    const text = (key: string) => String(form.get(key) ?? '').trim();
    const input: VacancyInput = {
      title: text('title'),
      location: text('location'),
      description: text('description'),
      employment_type: text('employment_type') as VacancyInput['employment_type'],
      requirements: text('requirements'),
      closing_date: text('closing_date') || null,
      status: text('status') as VacancyInput['status'],
    };
    if (!input.title || !input.description || !input.location) {
      return setError('Enter a job title, location and description.');
    }
    if (input.status === 'published' && input.closing_date && input.closing_date < todayInColombo()) {
      return setError('To publish, choose today or a later closing date, or clear the date.');
    }
    setBusy(true);
    setError('');
    try {
      await saveVacancy(input, current);
      exit();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save this vacancy.');
      setBusy(false);
    }
  };
  return (
    <form onSubmit={save}>
      <button className={back} type="button" onClick={exit} disabled={busy}>
        <ArrowLeft size={16} /> All vacancies
      </button>
      <h2 className="mb-6 text-2xl font-bold">{current ? 'Edit vacancy' : 'New vacancy'}</h2>
      <fieldset disabled={busy} className="grid min-w-0 grid-cols-1 gap-5 text-sm font-medium sm:grid-cols-2">
        <label>
          Job title
          <input name="title" required maxLength={140} defaultValue={initial.title} className={control} />
        </label>
        <label>
          Location
          <input
            name="location"
            required
            maxLength={140}
            defaultValue={initial.location}
            className={control}
          />
        </label>
        <label>
          Employment type
          <select className={control} name="employment_type" defaultValue={initial.employment_type}>
            {employmentTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>
        <label>
          Closing date (optional)
          <input
            type="date"
            name="closing_date"
            defaultValue={initial.closing_date ?? ''}
            className={control}
          />
          <span className="mt-1 block text-xs font-normal text-slate-600">
            Accept applications through this day in Sri Lanka.
          </span>
        </label>
        <label className="sm:col-span-2">
          Job description
          <textarea
            required
            name="description"
            rows={5}
            maxLength={10000}
            defaultValue={initial.description}
            className={control}
          />
        </label>
        <label className="sm:col-span-2">
          Requirements (optional)
          <textarea
            name="requirements"
            rows={4}
            maxLength={6000}
            defaultValue={initial.requirements}
            className={control}
          />
        </label>
        <label>
          Status
          <select name="status" className={control} defaultValue={initial.status}>
            <option value="draft">Draft — hidden</option>
            <option value="published">Published — accepting applications</option>
            <option value="closed">Closed — hidden</option>
          </select>
        </label>
        <div className="flex flex-wrap items-end justify-end gap-3">
          <button className={secondary} type="button" onClick={exit}>
            Cancel
          </button>
          <button className={primary} type="submit">
            {busy ? 'Saving…' : 'Save vacancy'}
          </button>
        </div>
      </fieldset>
      {error && (
        <p className="mt-4 text-red-700" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

function Applicants({ job, exit }: { job: Vacancy; exit: () => void }) {
  const [page, setPage] = useState(0);
  const [refresh, setRefresh] = useState(0);
  const [data, setData] = useState<{ rows: Application[]; count: number }>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setError('');
    setData(undefined);
    listApplications(job.id, page)
      .then((result) => {
        if (!active) return;
        if (page > 0 && !result.rows.length) setPage(page - 1);
        else setData(result);
      })
      .catch(() => {
        if (active) setError('Could not load applications. Please refresh.');
      });
    return () => {
      active = false;
    };
  }, [job.id, page, refresh]);

  const handle = async (app: Application, remove: boolean) => {
    if (
      busy ||
      (remove && !window.confirm('Permanently remove the application and CV for ' + app.full_name + '?'))
    )
      return;
    setBusy(true);
    setError('');
    try {
      if (remove) {
        await removeApplication(app);
        setRefresh((n) => n + 1);
      } else {
        await downloadCv(app);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Operation failed. Please refresh and try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <button type="button" className={back} disabled={busy} onClick={exit}>
        <ArrowLeft size={16} /> All vacancies
      </button>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <h2 className="break-words text-2xl font-bold">{job.title}</h2>
          <p className="mt-1 break-words text-sm text-slate-600">
            {job.location} · Applications {data && '(' + data.count + ')'}
          </p>
        </div>
        <button type="button" disabled={busy} className={secondary} onClick={() => setRefresh((n) => n + 1)}>
          <RefreshCw size={16} /> Refresh
        </button>
      </div>
      {error && (
        <p className="mt-4 text-red-700" role="alert">
          {error}
        </p>
      )}
      {!data && !error && (
        <Placeholder label="Loading applications…" />
      )}
      {data?.count === 0 && <p className="py-8 text-slate-600">No applications yet.</p>}
      {data?.rows.map((app) => (
        <article key={app.id} className="mt-5 border-t pt-5">
          <div className="flex flex-wrap justify-between gap-3">
            <div className="min-w-0 break-words">
              <h3 className="text-lg font-semibold">{app.full_name}</h3>
              <p className="mb-2 text-xs text-slate-500">{new Date(app.created_at).toLocaleString()}</p>
              <a
                className="text-sm text-blue-700 hover:underline"
                href={'mailto:' + encodeURIComponent(app.email)}
              >
                {app.email}
              </a>
              <p className="text-sm">{app.phone}</p>
            </div>
            <div className="flex flex-wrap items-start gap-1">
              {app.cv_available ? (
                <button disabled={busy} onClick={() => handle(app, false)} className={secondary}>
                  <Download size={16} /> Download CV
                </button>
              ) : (
                <span className="py-2 text-sm text-amber-800">
                  {app.removable ? 'Incomplete upload' : 'Awaiting CV upload'}
                </span>
              )}
              {app.removable && (
                <button disabled={busy} onClick={() => handle(app, true)} className={danger}>
                  <Trash2 size={16} /> Remove
                </button>
              )}
            </div>
          </div>
          {app.cover_note && (
            <p className="mt-3 whitespace-pre-wrap break-words rounded-lg bg-slate-50 p-4 text-sm leading-6">
              {app.cover_note}
            </p>
          )}
        </article>
      ))}
      {data && data.count > pageSize && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-sm">
          <button className={secondary} disabled={busy || page === 0} onClick={() => setPage(page - 1)}>
            Previous
          </button>
          <span aria-live="polite">
            Page {page + 1} of {Math.ceil(data.count / pageSize)}
          </span>
          <button
            className={secondary}
            disabled={busy || (page + 1) * pageSize >= data.count}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      )}
    </>
  );
}

type Screen = { type: 'list' } | { type: 'edit'; job?: Vacancy } | { type: 'applications'; job: Vacancy };

export default function CareersManager() {
  const [screen, setScreen] = useState<Screen>({ type: 'list' });
  const [jobs, setJobs] = useState<Vacancy[]>();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const exit = () => setScreen({ type: 'list' });

  useEffect(() => {
    window.scrollTo(0, 0);
    if (screen.type !== 'list') return;
    let active = true;
    setJobs(undefined);
    setError('');
    listVacancies()
      .then((rows) => {
        if (active) setJobs(rows);
      })
      .catch(() => {
        if (active) setError('Vacancies unavailable. Check the Supabase migration and your connection.');
      });
    return () => {
      active = false;
    };
  }, [screen]);

  const remove = async (job: Vacancy) => {
    if (
      busy ||
      !window.confirm(
        'Delete the vacancy “' + job.title + '”? Vacancies with applications cannot be deleted.'
      )
    )
      return;
    setError('');
    setBusy(true);
    try {
      await deleteVacancy(job);
      setJobs((rows) => rows?.filter((row) => row.id !== job.id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not delete this vacancy.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm sm:p-7">
      {screen.type === 'edit' ? (
        <VacancyEditor current={screen.job} exit={exit} />
      ) : screen.type === 'applications' ? (
        <Applicants job={screen.job} exit={exit} />
      ) : (
        <>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-bold">Vacancies</h2>
            <button disabled={busy} className={primary} onClick={() => setScreen({ type: 'edit' })}>
              <Plus size={18} /> New vacancy
            </button>
          </div>
          {error && (
            <p className="mb-4 text-red-700" role="alert">
              {error}{' '}
              <button className="underline" onClick={exit}>
                Refresh
              </button>
            </p>
          )}
          {!jobs && !error && (
            <Placeholder label="Loading vacancies…" />
          )}
          {jobs?.length === 0 && (
            <p className="py-6 text-slate-600">
              No vacancies yet. Create a draft or publish your first vacancy.
            </p>
          )}
          {jobs?.map((job) => {
            const status =
              job.status === 'published' && job.closing_date && job.closing_date < todayInColombo()
                ? 'expired'
                : job.status;
            return (
              <article
                key={job.id}
                className="flex flex-wrap items-center justify-between gap-4 border-t py-5"
              >
                <div className="min-w-0">
                  <span
                    className={
                      'text-xs font-bold uppercase tracking-wide ' +
                      (status === 'published' ? 'text-emerald-700' : 'text-slate-500')
                    }
                  >
                    {status}
                  </span>
                  <h3 className="break-words text-lg font-semibold">{job.title}</h3>
                  <p className="break-words text-sm text-slate-600">
                    {job.location} · {job.employment_type}
                    {job.closing_date && ' · Deadline ' + closingDate(job.closing_date)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    disabled={busy}
                    className={secondary}
                    onClick={() => setScreen({ type: 'applications', job })}
                  >
                    <Users size={16} /> Applications
                  </button>
                  <button
                    disabled={busy}
                    className={secondary}
                    onClick={() => setScreen({ type: 'edit', job })}
                  >
                    <Pencil size={16} /> Edit
                  </button>
                  <button
                    disabled={busy}
                    className={danger}
                    aria-label={'Delete ' + job.title}
                    onClick={() => remove(job)}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </article>
            );
          })}
        </>
      )}
    </section>
  );
}
