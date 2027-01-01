import React, { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { Loader2 } from 'lucide-react';
import { Navigate, Route, Routes, useLocation, useSearchParams } from 'react-router-dom';
import AdminShell from '../components/admin/AdminShell';
import AdminOverview from '../components/admin/AdminOverview';
import CareersManager from '../components/admin/CareersManager';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { getSession, onAuthChange, signOut } from '../lib/admin';
import AdminLogin from '../components/admin/AdminLogin';
import OngoingManager from '../components/admin/OngoingManager';
import CompletedManager from '../components/admin/CompletedManager';
import SEOHelmet from '../components/SEOHelmet';

const Admin: React.FC = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);

  const [params] = useSearchParams();
  const oldCareersLink = params.get('tab') === 'careers';
  const { pathname } = useLocation();
  const [access, setAccess] = useState('checking');
  const [retry, setRetry] = useState(0);
  const userId = session?.user.id;

  useEffect(() => {
    if (!userId || !supabase) {
      setAccess('checking');
      return;
    }
    let active = true;
    supabase.rpc('is_admin').then(({ data, error }) => {
      if (active) setAccess(error ? 'error' : data === true ? userId : 'denied');
    });
    return () => {
      active = false;
    };
  }, [userId, retry, pathname]);

  useEffect(() => {
    let active = true;
    getSession().then((s) => {
      if (!active) return;
      setSession(s);
      setReady(true);
    });
    const unsub = onAuthChange((s) => setSession(s));
    return () => {
      active = false;
      unsub();
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <SEOHelmet
        title="Admin"
        description="DEK Studio project and careers administration."
        canonicalUrl="https://www.dek-studio.com/admin"
        noIndex
      />

      {!isSupabaseConfigured ? (
        <div className="min-h-screen flex items-center justify-center px-6">
          <div className="max-w-md text-center bg-white border border-gray-200 rounded-xl p-8">
            <h1 className="text-xl font-bold text-gray-900 mb-2">Admin unavailable</h1>
            <p className="text-gray-600 text-sm">
              Supabase is not configured. Set <code>VITE_SUPABASE_URL</code> and{' '}
              <code>VITE_SUPABASE_ANON_KEY</code> in your environment, then reload.
            </p>
          </div>
        </div>
      ) : !ready ? (
        <div className="min-h-screen flex items-center justify-center text-gray-500">
          <Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading…
        </div>
      ) : !session ? (
        <AdminLogin />
      ) : access !== userId ? (
        <main className="flex min-h-screen items-center justify-center p-6">
          {access === 'error' || access === 'denied' ? (
            <div className="space-y-4 text-center">
              <p role="alert">
                {access === 'denied'
                  ? 'This account does not have administrator access.'
                  : 'Could not verify your access.'}
              </p>
              <button
                className="mr-5 text-blue-700"
                onClick={() => {
                  setAccess('checking');
                  setRetry((n) => n + 1);
                }}
              >
                Retry
              </button>
              <button className="underline" onClick={() => signOut()}>
                Sign out
              </button>
            </div>
          ) : (
            <p role="status">Checking access…</p>
          )}
        </main>
      ) : (
        <AdminShell email={session.user.email}>
          <Routes>
            <Route index element={oldCareersLink ? <Navigate to="/admin/careers" replace /> : <AdminOverview />} />
            <Route path="ongoing-projects" element={<OngoingManager />} />
            <Route path="completed-projects" element={<CompletedManager />} />
            <Route path="careers" element={<CareersManager />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </AdminShell>
      )}
    </div>
  );
};

export default Admin;
