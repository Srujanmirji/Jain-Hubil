'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Building2,
  ExternalLink,
  FileText,
  Images,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  RefreshCw,
  Settings,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import {
  createBrowserSupabaseClient,
  isSupabaseConfigured,
} from '@/lib/supabase/client';
import { triggerRevalidate } from '@/components/admin/admin-utils';

const NAV_ITEMS = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard, exact: true },
  { href: '/admin/settings', label: 'Site & AICTE Settings', icon: Settings },
  { href: '/admin/faculty', label: 'Faculty', icon: Users },
  { href: '/admin/committees', label: 'Committees', icon: ShieldCheck },
  { href: '/admin/documents', label: 'Documents Vault', icon: FileText },
  { href: '/admin/media', label: 'Media & Events', icon: Images },
  { href: '/admin/inbox', label: 'Grievance & Enquiry Inbox', icon: Inbox },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [revalidating, setRevalidating] = useState(false);
  const [cacheNotice, setCacheNotice] = useState<string | null>(null);

  if (pathname === '/admin/login' || pathname.startsWith('/admin/login/')) {
    return <>{children}</>;
  }

  async function handleSignOut() {
    setSigningOut(true);
    try {
      if (isSupabaseConfigured()) {
        const supabase = createBrowserSupabaseClient();
        await supabase.auth.signOut();
      }
    } finally {
      setSigningOut(false);
      router.push('/admin/login');
      router.refresh();
    }
  }

  async function handleRevalidateAll() {
    setRevalidating(true);
    setCacheNotice(null);
    const res = await triggerRevalidate();
    setRevalidating(false);
    setCacheNotice(res.ok ? 'Public site cache refreshed.' : (res.error ?? 'Failed'));
    setTimeout(() => setCacheNotice(null), 4000);
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#001C54] text-white">
      <div className="flex items-center justify-between border-b border-white/15 px-5 py-5">
        <Link
          href="/admin"
          className="flex items-center gap-3 focus-visible:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0558A5] text-white shadow-sm">
            <Building2 className="h-5 w-5" />
          </span>
          <div>
            <p className="font-serif text-base font-bold leading-tight text-white">
              JAIN Hubli
            </p>
            <p className="text-[11px] font-medium uppercase tracking-wider text-blue-200">
              Staff Admin CMS
            </p>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="rounded-md p-1.5 text-blue-200 hover:bg-white/10 hover:text-white lg:hidden"
          aria-label="Close navigation"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Admin navigation">
        {NAV_ITEMS.map((item) => {
          const active = item.exact
            ? pathname === item.href
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? 'bg-[#0558A5] text-white shadow-sm'
                  : 'text-blue-100/90 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="space-y-2 border-t border-white/15 p-3">
        {cacheNotice && (
          <p className="rounded-md bg-white/10 px-3 py-1.5 text-xs text-blue-100">
            {cacheNotice}
          </p>
        )}
        <button
          type="button"
          onClick={handleRevalidateAll}
          disabled={revalidating}
          className="flex w-full items-center gap-2.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-medium text-blue-100 transition hover:bg-white/10 disabled:opacity-60"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${revalidating ? 'animate-spin' : ''}`} />
          <span>{revalidating ? 'Refreshing Cache…' : 'Refresh Live Site Cache'}</span>
        </button>
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-blue-100 transition hover:bg-white/10 hover:text-white"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>View Live Site</span>
        </Link>
        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
          className="flex w-full items-center gap-2.5 rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-amber-300 transition hover:bg-white/15 disabled:opacity-60"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>{signingOut ? 'Signing Out…' : 'Sign Out'}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:fixed lg:inset-y-0 lg:flex lg:flex-col">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-64 max-w-[85vw]">{sidebarContent}</aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-3 py-1.5 text-sm font-medium text-[#001C54]"
            aria-label="Open navigation"
          >
            <Menu className="h-4 w-4" />
            <span>Menu</span>
          </button>
          <span className="font-serif text-sm font-bold text-[#001C54]">
            JAIN Hubli — Admin CMS
          </span>
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-[#00559A]"
          >
            Live Site
          </Link>
        </header>

        <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
