'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Building2, Lock, ShieldAlert } from 'lucide-react';
import {
  createBrowserSupabaseClient,
  isSupabaseConfigured,
} from '@/lib/supabase/client';

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const configured = isSupabaseConfigured();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!configured) {
      setError(
        'Supabase environment variables are not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.',
      );
      return;
    }

    setLoading(true);
    try {
      const supabase = createBrowserSupabaseClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        setError(authError.message || 'Invalid email or password.');
        setLoading(false);
        return;
      }

      const rawNext = searchParams.get('next') ?? '/admin';
      const safeNext =
        rawNext.startsWith('/admin') && !rawNext.startsWith('//')
          ? rawNext
          : '/admin';

      router.push(safeNext);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to sign in right now.',
      );
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-[#001C54] via-[#094183] to-[#00559A] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-white/15 bg-white p-8 shadow-2xl">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#001C54] text-white">
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#00559A]">
              JAIN College, Hubli — BBA
            </p>
            <h1 className="font-serif text-2xl font-bold text-[#001C54]">
              Staff Admin Sign In
            </h1>
          </div>
        </div>

        {!configured && (
          <div className="mb-5 flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-900">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <div>
              <p className="font-semibold">Supabase Not Configured</p>
              <p className="mt-0.5">
                Configure <code>NEXT_PUBLIC_SUPABASE_URL</code> and{' '}
                <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to enable staff login.
              </p>
            </div>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700"
            >
              Staff Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="principal@jaincollege.ac.in"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00559A] focus:outline-none focus:ring-2 focus:ring-[#00559A]/20"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00559A] focus:outline-none focus:ring-2 focus:ring-[#00559A]/20"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#001C54] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#094183] disabled:opacity-60"
          >
            <Lock className="h-4 w-4" />
            <span>{loading ? 'Signing In…' : 'Sign In to Admin CMS'}</span>
          </button>
        </form>

        <div className="mt-6 rounded-lg border border-[#D6E3F3] bg-[#EEF4FB] p-3.5 text-xs text-slate-700">
          <p className="font-semibold text-[#001C54]">Staff Access Policy</p>
          <p className="mt-1 leading-relaxed">
            Public signups are disabled for security. Authorized JAIN College,
            Hubli staff accounts are provisioned directly in the Supabase
            Dashboard under <strong>Authentication → Users</strong>.
          </p>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00559A] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to JAIN College, Hubli Public Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#001C54] text-sm text-white">
          Loading Staff Login…
        </div>
      }
    >
      <AdminLoginForm />
    </Suspense>
  );
}
