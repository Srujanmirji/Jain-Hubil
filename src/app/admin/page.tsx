'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  AlertCircle,
  ArrowRight,
  FileText,
  Images,
  Inbox,
  RefreshCw,
  Settings,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  createBrowserSupabaseClient,
  isSupabaseConfigured,
} from '@/lib/supabase/client';
import { triggerRevalidate } from '@/components/admin/admin-utils';

interface DashboardCounts {
  openGrievances: number;
  newEnquiries: number;
  facultyCount: number;
  documentsCount: number;
  committeesCount: number;
  noticesCount: number;
}

const INITIAL_COUNTS: DashboardCounts = {
  openGrievances: 0,
  newEnquiries: 0,
  facultyCount: 0,
  documentsCount: 0,
  committeesCount: 0,
  noticesCount: 0,
};

interface HealthStatus {
  ok: boolean;
  db: 'connected' | 'fallback' | 'error';
  timestamp: string | null;
}

export default function AdminOverviewPage() {
  const [counts, setCounts] = useState<DashboardCounts>(INITIAL_COUNTS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [revalidating, setRevalidating] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [checkingHealth, setCheckingHealth] = useState(false);

  async function checkHealth() {
    setCheckingHealth(true);
    try {
      const res = await fetch('/api/health', { cache: 'no-store' });
      if (!res.ok) {
        setHealth({ ok: false, db: 'error', timestamp: new Date().toISOString() });
        return;
      }
      const data = (await res.json()) as {
        ok: boolean;
        db: 'connected' | 'fallback';
        timestamp: string;
      };
      setHealth({
        ok: Boolean(data.ok),
        db: data.db === 'connected' ? 'connected' : 'fallback',
        timestamp: data.timestamp ?? null,
      });
    } catch {
      setHealth({ ok: false, db: 'error', timestamp: new Date().toISOString() });
    } finally {
      setCheckingHealth(false);
    }
  }

  async function loadDashboard() {
    setLoading(true);
    setError(null);

    if (!isSupabaseConfigured()) {
      setError('Supabase is not configured. Add environment variables to load live data.');
      setLoading(false);
      return;
    }

    try {
      const supabase = createBrowserSupabaseClient();
      const [
        userRes,
        grievancesRes,
        enquiriesRes,
        facultyRes,
        documentsRes,
        committeesRes,
        noticesRes,
      ] = await Promise.all([
        supabase.auth.getUser(),
        supabase
          .from('grievances')
          .select('*', { count: 'exact', head: true })
          .neq('status', 'Resolved'),
        supabase
          .from('enquiries')
          .select('*', { count: 'exact', head: true })
          .eq('status', 'New'),
        supabase.from('faculty').select('*', { count: 'exact', head: true }),
        supabase.from('documents').select('*', { count: 'exact', head: true }),
        supabase.from('committees').select('*', { count: 'exact', head: true }),
        supabase.from('notices_events').select('*', { count: 'exact', head: true }),
      ]);

      setUserEmail(userRes.data.user?.email ?? null);
      setCounts({
        openGrievances: grievancesRes.count ?? 0,
        newEnquiries: enquiriesRes.count ?? 0,
        facultyCount: facultyRes.count ?? 0,
        documentsCount: documentsRes.count ?? 0,
        committeesCount: committeesRes.count ?? 0,
        noticesCount: noticesRes.count ?? 0,
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to load dashboard metrics.',
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadDashboard();
    void checkHealth();
  }, []);

  async function handleRevalidate() {
    setRevalidating(true);
    setStatusMessage(null);
    const res = await triggerRevalidate();
    setRevalidating(false);
    setStatusMessage(
      res.ok
        ? 'All public website pages have been revalidated.'
        : (res.error ?? 'Revalidation failed.'),
    );
  }

  const statCards = [
    {
      label: 'Open Grievances',
      value: counts.openGrievances,
      href: '/admin/inbox?tab=grievances',
      accent: 'border-amber-300 bg-amber-50 text-amber-900',
      icon: AlertCircle,
    },
    {
      label: 'New Enquiries',
      value: counts.newEnquiries,
      href: '/admin/inbox?tab=enquiries',
      accent: 'border-blue-200 bg-[#EEF4FB] text-[#001C54]',
      icon: Inbox,
    },
    {
      label: 'BBA Faculty',
      value: counts.facultyCount,
      href: '/admin/faculty',
      accent: 'border-slate-200 bg-white text-[#001C54]',
      icon: Users,
    },
    {
      label: 'Compliance Documents',
      value: counts.documentsCount,
      href: '/admin/documents',
      accent: 'border-slate-200 bg-white text-[#001C54]',
      icon: FileText,
    },
    {
      label: 'Statutory Committees',
      value: counts.committeesCount,
      href: '/admin/committees',
      accent: 'border-slate-200 bg-white text-[#001C54]',
      icon: ShieldCheck,
    },
    {
      label: 'Notices & Events',
      value: counts.noticesCount,
      href: '/admin/media',
      accent: 'border-slate-200 bg-white text-[#001C54]',
      icon: Images,
    },
  ];

  const quickLinks = [
    {
      title: 'Site & AICTE Settings',
      description:
        'Update institution contact details, fee structure, infrastructure metrics, AICTE 18-point disclosure metadata, and page content.',
      href: '/admin/settings',
      icon: Settings,
    },
    {
      title: 'Faculty Roster & CVs',
      description:
        'Add or update BBA faculty profiles, AICTE Faculty IDs, headshots, and downloadable CV PDFs.',
      href: '/admin/faculty',
      icon: Users,
    },
    {
      title: 'Statutory Committees',
      description:
        'Manage Anti-Ragging, ICC, SGRC, SC/ST, and IQAC committee members, helplines, and official order PDFs.',
      href: '/admin/committees',
      icon: ShieldCheck,
    },
    {
      title: 'Documents Vault',
      description:
        'Upload AICTE EoA/LoA, KUD affiliation letters, audited accounts, fee policies, syllabi, and brochures.',
      href: '/admin/documents',
      icon: FileText,
    },
    {
      title: 'Media, Events & Placements',
      description:
        'Manage campus gallery albums & photos, notices/circulars, recruiters, and placement statistics.',
      href: '/admin/media',
      icon: Images,
    },
    {
      title: 'Grievance & Enquiry Inbox',
      description:
        'Respond to student grievances with public tracker notes, view private attachments, and export admissions enquiries to CSV.',
      href: '/admin/inbox',
      icon: Inbox,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#00559A]">
            JAIN College, Hubli — BBA Administration
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold text-[#001C54]">
            Admin Dashboard Overview
          </h1>
          {userEmail && (
            <p className="mt-1 text-sm text-slate-600">
              Signed in as <span className="font-medium text-slate-900">{userEmail}</span>
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void loadDashboard()}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            <span>Reload Counts</span>
          </button>
          <button
            type="button"
            onClick={handleRevalidate}
            disabled={revalidating}
            className="inline-flex items-center gap-2 rounded-lg bg-[#001C54] px-4 py-2 text-sm font-semibold text-white hover:bg-[#094183] disabled:opacity-60"
          >
            <RefreshCw className={`h-4 w-4 ${revalidating ? 'animate-spin' : ''}`} />
            <span>{revalidating ? 'Revalidating…' : 'Publish / Revalidate Site'}</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          {error}
        </div>
      )}

      {statusMessage && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          {statusMessage}
        </div>
      )}

      <section
        aria-label="System health status"
        className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-xs sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-lg ${
              health?.db === 'connected'
                ? 'bg-emerald-50 text-emerald-700'
                : health?.db === 'fallback'
                  ? 'bg-amber-50 text-amber-700'
                  : 'bg-slate-100 text-slate-600'
            }`}
          >
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-bold text-[#001C54]">
                Supabase Keep-Alive &amp; API Health
              </p>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  health?.db === 'connected'
                    ? 'bg-emerald-100 text-emerald-800'
                    : health?.db === 'fallback'
                      ? 'bg-amber-100 text-amber-900'
                      : health?.db === 'error'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-slate-100 text-slate-600'
                }`}
              >
                {checkingHealth && !health
                  ? 'Checking…'
                  : health?.db === 'connected'
                    ? 'Connected'
                    : health?.db === 'fallback'
                      ? 'Fallback Mode'
                      : health?.db === 'error'
                        ? 'Unreachable'
                        : 'Pending'}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              Endpoint: <code className="font-mono text-slate-700">/api/health</code>
              {health?.timestamp
                ? ` · Last checked ${new Date(health.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`
                : ' · Scheduled daily at 04:00 UTC (09:30 IST)'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void checkHealth()}
          disabled={checkingHealth}
          className="inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 sm:self-auto"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${checkingHealth ? 'animate-spin' : ''}`} />
          <span>{checkingHealth ? 'Checking…' : 'Check Health'}</span>
        </button>
      </section>

      <section aria-label="Live summary counts">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.label}
                href={card.href}
                className={`group flex items-center justify-between rounded-xl border p-5 shadow-xs transition hover:shadow-md ${card.accent}`}
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider opacity-80">
                    {card.label}
                  </p>
                  <p className="mt-2 font-tabular text-3xl font-bold">
                    {loading ? '—' : card.value}
                  </p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/80 text-[#001C54] shadow-xs">
                  <Icon className="h-5 w-5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section aria-label="Content managers">
        <h2 className="mb-4 font-serif text-xl font-bold text-[#001C54]">
          Content & Compliance Managers
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-[#00559A] hover:shadow-md"
              >
                <div>
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#EEF4FB] text-[#001C54]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#001C54] group-hover:text-[#00559A]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#00559A]">
                  <span>Open Manager</span>
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
