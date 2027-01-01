import { useEffect, useState, type ReactNode } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Briefcase, CheckSquare, ExternalLink, HardHat, LayoutDashboard, LogOut, Menu, X } from 'lucide-react';
import { signOut } from '../../lib/admin';
import { countNewApplications, markApplicationsSeen } from '../../lib/careers';

const pages = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, site: '/' },
  { to: '/admin/ongoing-projects', label: 'Ongoing projects', icon: HardHat, site: '/projects' },
  { to: '/admin/completed-projects', label: 'Completed projects', icon: CheckSquare, site: '/projects' },
  { to: '/admin/careers', label: 'Careers', icon: Briefcase, site: '/careers' },
];

/** Side menu shared by every admin page. Slides in from the menu button on phones. */
export default function AdminShell({ email, children }: { email?: string; children: ReactNode }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [fresh, setFresh] = useState(0);
  const current = pages.find((page) => page.to === pathname) ?? pages[0];
  const onCareers = pathname === '/admin/careers';

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  // Applications that arrived since this browser last opened Careers.
  useEffect(() => {
    if (onCareers) {
      markApplicationsSeen();
      setFresh(0);
      return;
    }
    let active = true;
    countNewApplications().then((count) => {
      if (active) setFresh(count);
    });
    return () => {
      active = false;
    };
  }, [onCareers]);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  return (
    <div className="min-h-screen bg-gray-50 lg:pl-64">
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3 lg:hidden">
        <p className="font-bold text-gray-900">{current.label}</p>
        <button
          type="button"
          aria-label="Open admin menu"
          aria-expanded={open}
          aria-controls="admin-menu"
          onClick={() => setOpen(true)}
          className="relative rounded-lg p-2 text-gray-700 hover:bg-gray-100"
        >
          <Menu size={22} />
          {fresh > 0 && <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-blue-600" />}
        </button>
      </header>

      {open && (
        <div className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden" onClick={() => setOpen(false)} />
      )}

      <aside
        id="admin-menu"
        className={
          'fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-gray-200 bg-white lg:visible lg:translate-x-0 ' +
          (open ? 'translate-x-0' : 'invisible -translate-x-full')
        }
      >
        <div className="flex items-start justify-between gap-2 px-5 py-5">
          <div className="min-w-0">
            <p className="text-lg font-bold text-gray-900">DEK Studio Admin</p>
            <p className="break-all text-xs text-gray-600">{email}</p>
          </div>
          <button
            type="button"
            aria-label="Close admin menu"
            onClick={() => setOpen(false)}
            className="rounded-lg p-1.5 text-gray-600 hover:bg-gray-100 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>
        <nav aria-label="Administration" className="flex-1 space-y-1 overflow-y-auto px-3">
          {pages.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ' +
                (isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-100')
              }
            >
              <Icon size={18} className="shrink-0" />
              {label}
              {to === '/admin/careers' && fresh > 0 && (
                <span className="ml-auto rounded-full bg-blue-600 px-2 py-0.5 text-xs font-semibold text-white">
                  {fresh > 99 ? '99+' : fresh}
                  <span className="sr-only"> new applications</span>
                </span>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="space-y-1 border-t border-gray-200 p-3">
          <a
            href={current.site}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
          >
            <ExternalLink size={18} /> View on site
          </a>
          <button
            type="button"
            onClick={() => signOut()}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
          >
            <LogOut size={18} /> Sign out
          </button>
        </div>
      </aside>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:py-8">{children}</main>
    </div>
  );
}
