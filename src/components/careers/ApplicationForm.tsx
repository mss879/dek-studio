import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, FileText, Loader2, Upload, X } from 'lucide-react';
import { maxCvBytes, submitApplication, type Opening } from '../../lib/careers';

const field =
  'mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100';

export default function ApplicationForm({ job, onClose }: { job: Opening; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [file, setFile] = useState<File>();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const alert = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = dialog.current!;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    el.showModal();
    return () => {
      el.close();
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    if (done) dialog.current?.querySelector('button')?.focus();
    if (error) alert.current?.focus();
  }, [done, error]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    const digits = String(form.get('phone')).replace(/\D/g, '').length;
    if (digits < 7 || digits > 15) return setError('Enter a phone number with 7 to 15 digits.');
    if (!file || file.size === 0 || file.size > maxCvBytes || !/\.pdf$/i.test(file.name)) {
      return setError('Choose a PDF file up to 5 MB.');
    }
    setError('');
    setBusy(true);
    try {
      if (!(await file.slice(0, 5).text()).startsWith('%PDF-')) {
        setError('This file does not appear to be a PDF. Choose a different file.');
        return;
      }
      form.set('vacancy_id', job.id);
      await submitApplication(form);
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not submit your application. Please retry.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="apply-heading"
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) onClose();
      }}
      className="w-[calc(100%-1.5rem)] max-w-xl max-h-[92dvh] rounded-2xl p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/65"
    >
      {done ? (
        <div className="p-8 text-center" role="status">
          <CheckCircle2 className="mx-auto mb-5 text-emerald-600" size={44} />
          <h2 id="apply-heading" className="text-2xl font-bold">
            Application received
          </h2>
          <p className="my-4 break-words text-slate-600">
            Thank you for applying for {job.title}. We keep the first application submitted with each email
            address for this role.
          </p>
          <button onClick={onClose} className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white">
            Back to vacancies
          </button>
        </div>
      ) : (
        <form onSubmit={submit} aria-busy={busy}>
          <div className="flex items-start justify-between gap-3 border-b p-4 sm:p-5 sm:px-8">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">Apply for</p>
              <h2 id="apply-heading" className="mt-1 break-words text-2xl font-bold">
                {job.title}
              </h2>
              <p className="mt-1 break-words text-sm text-slate-600">
                {job.location} · {job.employment_type}
              </p>
            </div>
            <button
              type="button"
              disabled={busy}
              onClick={onClose}
              aria-label="Close application"
              className="rounded-full p-2 hover:bg-slate-100"
            >
              <X />
            </button>
          </div>
          <fieldset
            disabled={busy}
            className="min-w-0 space-y-3 p-4 text-sm font-medium sm:space-y-4 sm:p-5 sm:px-8"
          >
            <label className="block">
              Full name
              <input
                required
                name="full_name"
                minLength={2}
                maxLength={140}
                autoComplete="name"
                pattern=".*\S.*\S.*"
                className={field}
              />
            </label>
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
              <label>
                Email address
                <input
                  required
                  name="email"
                  type="email"
                  pattern=".+@.+\..+"
                  maxLength={254}
                  autoComplete="email"
                  className={field}
                />
              </label>
              <label>
                Phone number
                <input
                  required
                  name="phone"
                  type="tel"
                  maxLength={30}
                  pattern="[+]?[0-9\(\)\. \-]+"
                  autoComplete="tel"
                  className={field}
                />
              </label>
            </div>
            <label className="block">
              Cover note <span className="font-normal text-slate-500">(optional)</span>
              <textarea name="cover_note" rows={2} maxLength={3000} className={field} />
            </label>
            <label className="relative flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-blue-400 bg-blue-50/60 p-3 focus-within:ring-2 focus-within:ring-blue-600">
              {file ? (
                <FileText className="shrink-0 text-blue-700" />
              ) : (
                <Upload className="shrink-0 text-blue-700" />
              )}
              <span className="min-w-0">
                <span className="block truncate font-semibold text-blue-800">
                  {file?.name || 'Upload your CV'}
                </span>
                <span className="mt-1 block text-xs text-slate-600">
                  {file ? 'Change file · ' : ''}PDF only, up to 5 MB
                </span>
              </span>
              <input
                type="file"
                aria-label="CV (PDF)"
                required
                accept=".pdf,application/pdf"
                name="cv"
                className="absolute inset-0 w-full cursor-pointer opacity-0"
                onChange={(e) => {
                  setFile(e.target.files?.[0]);
                  setError('');
                }}
              />
            </label>
            <input hidden name="website" autoComplete="off" tabIndex={-1} />
            <label className="flex items-start gap-2.5 font-normal leading-5 text-slate-700">
              <input
                required
                name="consent"
                value="yes"
                type="checkbox"
                className="mt-0.5 h-4 w-4 shrink-0 accent-blue-600"
              />
              I agree that DEK Studio may store and review my details and CV for this vacancy.
            </label>
            {error && (
              <p ref={alert} tabIndex={-1} role="alert" className="rounded-lg bg-red-50 p-3 text-red-800">
                {error}
              </p>
            )}
            <div className="sticky bottom-0 flex flex-wrap items-center justify-end gap-2 bg-white pb-1 pt-2">
              <button type="button" onClick={onClose} className="px-2 py-3 text-slate-600">
                Cancel
              </button>
              <button className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60">
                {busy ? (
                  <>
                    Submitting… <Loader2 className="animate-spin" size={18} />
                  </>
                ) : (
                  <>
                    Submit application <ArrowRight size={18} />
                  </>
                )}
              </button>
            </div>
          </fieldset>
        </form>
      )}
    </dialog>
  );
}
