import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { overviewCounts, type OverviewCounts } from '../../lib/admin';

const cards: { key: keyof OverviewCounts; label: string; to: string }[] = [
  { key: 'ongoing', label: 'Ongoing projects', to: '/admin/ongoing-projects' },
  { key: 'completed', label: 'Completed projects', to: '/admin/completed-projects' },
  { key: 'vacancies', label: 'Open vacancies', to: '/admin/careers' },
  { key: 'applications', label: 'Job applications', to: '/admin/careers' },
];

/** Summary only. Each card links to the page where the work is done. */
export default function AdminOverview() {
  const [counts, setCounts] = useState<OverviewCounts>();

  useEffect(() => {
    let active = true;
    overviewCounts().then((result) => {
      if (active) setCounts(result);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <h1 className="text-2xl font-bold text-gray-900">Overview</h1>
      <p className="mt-1 text-sm text-gray-600">
        Projects added here appear on top of the portfolio already on the website.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2" aria-busy={!counts}>
        {cards.map(({ key, label, to }) => (
          <Link
            key={key}
            to={to}
            className="group rounded-xl border border-gray-200 bg-white p-5 hover:border-blue-300"
          >
            <span className="flex items-center justify-between text-sm font-medium text-gray-600">
              {label} <ArrowRight size={16} className="text-gray-400 group-hover:text-blue-600" />
            </span>
            {counts ? (
              <span className="mt-2 block h-9 text-3xl font-bold text-gray-900">
                {counts[key] ?? <span className="text-base font-medium text-gray-600">Unavailable</span>}
              </span>
            ) : (
              <span className="mt-2 block h-9 w-14 animate-pulse rounded bg-gray-100" />
            )}
          </Link>
        ))}
      </div>
    </>
  );
}
