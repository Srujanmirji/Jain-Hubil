'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, FileText, Images, Inbox, RefreshCw, Settings, ShieldCheck, Users } from 'lucide-react';
import { createBrowserSupabaseClient, isSupabaseConfigured } from '@/lib/supabase/client';

const managers = [
  { title: 'Site & AICTE settings', href: '/admin/settings', icon: Settings },
  { title: 'Faculty directory', href: '/admin/faculty', icon: Users },
  { title: 'Statutory committees', href: '/admin/committees', icon: ShieldCheck },
  { title: 'Compliance documents', href: '/admin/documents', icon: FileText },
  { title: 'Media, notices & placements', href: '/admin/media', icon: Images },
];

const queues = [
  { title: 'Open grievances', href: '/admin/inbox?tab=grievances&status=open', icon: ShieldCheck },
  { title: 'New admissions enquiries', href: '/admin/inbox?tab=enquiries&status=New', icon: Inbox },
];

const countFormatter = new Intl.NumberFormat('en-IN');

export default function AdminOverviewPage() {
  const [counts, setCounts] = useState<(number | null)[]>([]);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [health, setHealth] = useState<string>();
  const [checkingHealth, setCheckingHealth] = useState(false);

  async function loadDashboard() {
    setLoading(true);
    setCounts([]);
    try {
      if (!isSupabaseConfigured()) return;
      const supabase = createBrowserSupabaseClient();
      const [grievances, enquiries, faculty, committees, documents, notices, user] = await Promise.all([
        supabase.from('grievances').select('id', { count: 'exact', head: true }).neq('status', 'Resolved'),
        supabase.from('enquiries').select('id', { count: 'exact', head: true }).eq('status', 'New'),
        supabase.from('faculty').select('id', { count: 'exact', head: true }),
        supabase.from('committees').select('id', { count: 'exact', head: true }),
        supabase.from('documents').select('id', { count: 'exact', head: true }),
        supabase.from('notices_events').select('id', { count: 'exact', head: true }),
        supabase.auth.getUser(),
      ]);
      setCounts([grievances, enquiries, faculty, committees, documents, notices].map(({ error, count }) => error ? null : count));
      setEmail(user.data.user?.email ?? '');
    } catch {
      setCounts([]);
    } finally {
      setLoading(false);
    }
  }

  async function checkHealth() {
    setCheckingHealth(true);
    try {
      const response = await fetch('/api/health', { cache: 'no-store' });
      if (!response.ok) throw new Error();
      const result: { db: string } = await response.json();
      setHealth(result.db === 'connected' ? 'Database connected' : 'Database unavailable');
    } catch {
      setHealth('Could not check connectivity');
    } finally {
      setCheckingHealth(false);
    }
  }

  useEffect(() => {
    void loadDashboard();
    void checkHealth();
  }, []);

  function displayCount(index: number) {
    const count = counts[index];
    if (loading) return 'Loading…';
    return count == null ? 'Unavailable' : countFormatter.format(count);
  }

  return (
    <div className="jgi-admin-overview">
      <div className="jgi-admin-heading">
        <div><h1>Staff overview</h1>{email && <p>Signed in as {email}</p>}</div>
        <button type="button" className="jgi-admin-secondary" disabled={loading} onClick={() => void loadDashboard()}>
          <RefreshCw size={16} aria-hidden="true" /> Reload counts
        </button>
      </div>
      <section aria-labelledby="queue-heading">
        <h2 id="queue-heading">Action queue</h2>
        <div className="jgi-admin-queue" aria-busy={loading}>
          {queues.map(({ title, href, icon: Icon }, index) => (
            <Link href={href} key={href}>
              <Icon size={22} aria-hidden="true" />
              <strong>{displayCount(index)}</strong>
              <span>{title}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
      <section aria-labelledby="content-heading">
        <h2 id="content-heading">Manage website content</h2>
        <ul className="jgi-admin-directory">
          {managers.map(({ title, href, icon: Icon }, index) => (
            <li key={href}>
              <Link href={href}>
                <Icon size={18} aria-hidden="true" />
                <span>{title}</span>
                {index > 0 && <small>{displayCount(index + 1)}{index === 4 && typeof counts[5] === 'number' && ' notices'}</small>}
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <div className="jgi-admin-health">
        <p role="status">{checkingHealth ? 'Checking connectivity…' : health}</p>
        <button type="button" className="jgi-admin-secondary" disabled={checkingHealth} onClick={() => void checkHealth()}>Check connectivity</button>
      </div>
    </div>
  );
}
