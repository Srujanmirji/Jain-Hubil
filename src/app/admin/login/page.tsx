'use client';

import { collegeHomeUrl } from '@/lib/site-origins';

import { Suspense, useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import {
  createBrowserSupabaseClient,
  isSupabaseConfigured,
} from '@/lib/supabase/client';

const unavailable =
  'Staff sign-in is currently unavailable. Contact the college office for help.';

function AdminLoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const configured = isSupabaseConfigured();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!configured || loading) return;
    const form = new FormData(event.currentTarget);
    setError('');
    setLoading(true);
    try {
      const { error: authError } =
        await createBrowserSupabaseClient().auth.signInWithPassword({
          email: String(form.get('email') ?? '').trim(),
          password: String(form.get('password') ?? ''),
        });
      if (authError) {
        setError(
          authError.code === 'invalid_credentials'
            ? 'Check your staff email and password and try again.'
            : unavailable,
        );
        return;
      }

      const next = params.get('next') ?? '';
      router.push(
        /^\/admin(?:\/|$)/.test(next) && !next.includes('\\') ? next : '/admin',
      );
      router.refresh();
    } catch {
      setError(unavailable);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main id="main-content" className="jgi-login jgi-staff">
      <div className="jgi-login-brand">
        <div className="jgi-login-brand-bg" aria-hidden="true">
          <Image
            src="/images/client/highlights/campus-group.jpg"
            alt=""
            fill
            sizes="50vw"
            priority
          />
        </div>
        <Image
          src="/images/brand/favicon.png"
          width={68}
          height={68}
          alt="JGI"
          priority
        />
        <p>JAIN College, Hubballi</p>
        <span>Jain Group of Institutions</span>
      </div>
      <div className="jgi-login-form">
        <h1 className="jgi-page-title">Staff sign-in</h1>
        <p>Sign in with your college staff account.</p>
        {params.get('expired') === '1' && (
          <p role="status" className="jgi-login-status">Your session ended. Sign in again to return to your workspace.</p>
        )}
        {!configured && (
          <p role="status" className="jgi-login-status">
            {unavailable}
          </p>
        )}
        {error && (
          <p role="alert" className="jgi-login-status">
            {error}
          </p>
        )}
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="admin-email">Staff email</label>
            <input
              id="admin-email"
              name="email"
              type="email"
              required
              autoComplete="username"
            />
          </div>
          <div>
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
            />
          </div>
          <button
            className="jgi-button"
            type="submit"
            disabled={loading || !configured}
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
        <Link href={collegeHomeUrl()} className="jgi-text-link">
          <ArrowLeft size={17} aria-hidden="true" /> Return to college website
        </Link>
      </div>
    </main>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <main id="main-content" className="jgi-wrap jgi-band">
          Loading staff sign-in…
        </main>
      }
    >
      <AdminLoginForm />
    </Suspense>
  );
}
