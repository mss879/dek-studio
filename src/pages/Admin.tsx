import React, { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { LogOut, Loader2, ExternalLink } from 'lucide-react';
import { isSupabaseConfigured } from '../lib/supabase';
import { getSession, onAuthChange, signOut } from '../lib/admin';
import AdminLogin from '../components/admin/AdminLogin';
import OngoingManager from '../components/admin/OngoingManager';
import CompletedManager from '../components/admin/CompletedManager';
import SEOHelmet from '../components/SEOHelmet';

const Admin: React.FC = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);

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
        description="DEK Studio project administration."
        canonicalUrl="https://dek-studio.com/admin"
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
      ) : (
        <>
          <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
            <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
              <div>
                <h1 className="text-lg font-bold text-gray-900">DEK Studio — Project Admin</h1>
                <p className="text-xs text-gray-500">{session.user.email}</p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="/projects"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100"
                >
                  View site <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => signOut()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium bg-gray-100 text-gray-800 hover:bg-gray-200"
                >
                  <LogOut className="w-4 h-4" /> Sign out
                </button>
              </div>
            </div>
          </header>

          <main className="max-w-5xl mx-auto px-6 py-8 space-y-8">
            <OngoingManager />
            <CompletedManager />
          </main>
        </>
      )}
    </div>
  );
};

export default Admin;
