import { useEffect, useState } from 'react';
import { ArrowRight, Briefcase, CalendarDays, ChevronDown, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHelmet from '../components/SEOHelmet';
import ApplicationForm from '../components/careers/ApplicationForm';
import { closingDate, listOpenings, type Opening } from '../lib/careers';

function VacancyRow({ job, apply }: { job: Opening; apply: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="border-b border-slate-200 py-6 sm:py-8">
      <h3>
        <button
          type="button"
          className="group flex w-full items-center justify-between gap-4 text-left"
          aria-expanded={open}
          aria-controls={job.id}
          onClick={() => setOpen(!open)}
        >
          <span className="min-w-0">
            <span className="block break-words text-xl font-semibold tracking-tight text-slate-900 group-hover:text-blue-700 sm:text-2xl">
              {job.title}
            </span>
            <span className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm font-normal text-slate-600">
              <span className="inline-flex min-w-0 items-center gap-2">
                <MapPin className="shrink-0 text-blue-600" size={16} />
                <span className="break-words">{job.location}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Briefcase className="text-blue-600" size={16} />
                {job.employment_type}
              </span>
              {job.closing_date && (
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="text-blue-600" size={16} />
                  Apply by {closingDate(job.closing_date)}
                </span>
              )}
            </span>
          </span>
          <span className="flex shrink-0 items-center gap-2 rounded-full bg-blue-50 p-3 text-sm font-semibold text-blue-700 group-hover:bg-blue-100 sm:px-5">
            <span className="hidden sm:inline">{open ? 'Hide details' : 'View role'}</span>
            <ChevronDown size={18} className={open ? 'rotate-180' : ''} />
          </span>
        </button>
      </h3>
      <div id={job.id} hidden={!open} className="max-w-3xl space-y-4 pt-7 text-slate-700">
        <h4 className="font-semibold text-slate-900">About the role</h4>
        <p className="whitespace-pre-wrap break-words leading-7">{job.description}</p>
        {job.requirements && (
          <>
            <h4 className="pt-2 font-semibold text-slate-900">Requirements</h4>
            <p className="whitespace-pre-wrap break-words leading-7">{job.requirements}</p>
          </>
        )}
        <button
          onClick={apply}
          className="inline-flex items-center gap-3 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Apply now <ArrowRight size={18} />
        </button>
      </div>
    </article>
  );
}

export default function Careers() {
  const [jobs, setJobs] = useState<Opening[]>([]);
  const [applying, setApplying] = useState<Opening>();
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    if (state !== 'loading') return;
    let active = true;
    listOpenings()
      .then((data) => {
        if (active) {
          setJobs(data);
          setState('ready');
        }
      })
      .catch(() => {
        if (active) setState('error');
      });
    return () => {
      active = false;
    };
  }, [state]);

  return (
    <>
      <SEOHelmet
        title="Careers"
        description="View current engineering and construction vacancies at DEK Studio and apply with your CV."
        canonicalUrl="https://www.dek-studio.com/careers"
        ogImage="https://www.dek-studio.com/careers-team.webp"
      />
      <Navbar />
      <main>
        <section className="relative isolate overflow-hidden bg-slate-950 pb-16 pt-40 text-white md:pb-24 md:pt-48">
          <img
            src="/careers-team.webp"
            srcSet="/careers-team-800.webp 800w, /careers-team.webp 1600w"
            sizes="(min-width: 768px) 65vw, 100vw"
            width={1600}
            height={1200}
            fetchpriority="high"
            alt=""
            className="absolute inset-y-0 right-0 -z-20 h-full w-full object-cover object-[60%_0%] md:w-[65%]"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-slate-950/40 md:from-slate-950 md:from-[35%] md:via-slate-950/50 md:via-[58%] md:to-transparent" />
          <div className="mx-auto max-w-6xl px-6 sm:px-10">
            <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-blue-300">
              <span className="h-0.5 w-10 bg-blue-400" />
              Careers at DEK Studio
            </p>
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Join our <span className="text-blue-300">team</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-200 md:max-w-[48%] md:text-lg">
              Work alongside engineers and technicians on mechanical, electrical and plumbing projects across
              Sri Lanka and overseas.
            </p>
          </div>
        </section>
        <section
          aria-labelledby="vacancies"
          className="mx-auto min-h-[360px] max-w-6xl px-6 py-12 sm:px-10 md:py-16"
        >
          <h2
            id="vacancies"
            className="border-b border-slate-200 pb-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Current vacancies
          </h2>
          {state === 'loading' ? (
            <div role="status">
              <span className="sr-only">Loading vacancies…</span>
              {[0, 1].map((row) => (
                <div
                  key={row}
                  className="flex animate-pulse items-center justify-between gap-4 border-b border-slate-200 py-6 sm:py-8"
                >
                  <div className="min-w-0 flex-1">
                    <div className="h-7 w-3/5 max-w-xs rounded bg-slate-200 sm:h-8" />
                    <div className="mt-3 h-5 w-4/5 max-w-md rounded bg-slate-100" />
                  </div>
                  <div className="h-11 w-11 shrink-0 rounded-full bg-slate-100 sm:w-32" />
                </div>
              ))}
            </div>
          ) : state === 'error' ? (
            <div className="py-10" role="alert">
              <p>We couldn’t load the vacancies. Please try again.</p>
              <button
                onClick={() => setState('loading')}
                className="mt-3 py-2 font-semibold text-blue-700 underline"
              >
                Retry
              </button>
            </div>
          ) : jobs.length ? (
            jobs.map((job) => <VacancyRow key={job.id} job={job} apply={() => setApplying(job)} />)
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-5 py-10">
              <p className="text-lg text-slate-600">
                We have no open positions right now. Please check back soon.
              </p>
              <Link
                className="inline-flex items-center gap-2 font-semibold text-blue-700 hover:underline"
                to="/about"
              >
                Meet DEK Studio <ArrowRight size={18} />
              </Link>
            </div>
          )}
        </section>
      </main>
      <Footer />
      {applying && <ApplicationForm job={applying} onClose={() => setApplying(undefined)} />}
    </>
  );
}
