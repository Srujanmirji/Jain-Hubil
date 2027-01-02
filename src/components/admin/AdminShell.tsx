'use client';

import { collegeHomeUrl } from '@/lib/site-origins';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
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
  const mobileDialog = useRef<HTMLDialogElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const manualSignOut = useRef(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const dialog = mobileDialog.current;
    if (mobileOpen && dialog && !dialog.open) dialog.showModal();
    if (!mobileOpen && dialog?.open) dialog.close();
  }, [mobileOpen]);
  const [signingOut, setSigningOut] = useState(false);
  const [revalidating, setRevalidating] = useState(false);
  const [cacheNotice, setCacheNotice] = useState<string | null>(null);

  useEffect(() => {
    if (pathname.startsWith('/admin/login') || !isSupabaseConfigured()) return;
    const { data } = createBrowserSupabaseClient().auth.onAuthStateChange((event) => {
      if (event !== 'SIGNED_OUT' || manualSignOut.current) return;
      const params = new URLSearchParams({ expired: '1', next: pathname });
      router.replace(`/admin/login?${params}`);
    });
    return () => data.subscription.unsubscribe();
  }, [pathname, router]);

  if (pathname === '/admin/login' || pathname.startsWith('/admin/login/')) {
    return <>{children}</>;
  }

  async function handleSignOut() {
    manualSignOut.current = true;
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

  const currentLabel = NAV_ITEMS.find((item) => item.href === pathname)?.label;
  const sidebarContent = (
    <div className="flex h-full flex-col bg-jain-navy text-white border-r border-jain-powder/15">
      <div className="flex items-center justify-between border-b border-jain-powder/15 px-5 py-5">
        <Link
          href="/admin"
          className="flex items-center gap-3"
          onClick={() => setMobileOpen(false)}
        >
          <Image src="/images/brand/favicon.png" width={40} height={40} alt="" />
          <div>
            <p className="font-display text-lg font-bold uppercase tracking-wide leading-tight text-white">
              JAIN Hubballi
            </p>
            <p className="text-xs font-semibold uppercase tracking-wider text-jain-powder">
              Staff administration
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
              aria-current={active ? 'page' : undefined}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? 'bg-jain-royal text-white font-bold'
                  : 'text-jain-bone/85 hover:bg-jain-secondary hover:text-white'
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
          <p role="status" className="rounded-md bg-white/10 px-3 py-1.5 text-xs text-blue-100">
            {cacheNotice}
          </p>
        )}
        <button
          type="button"
          onClick={handleRevalidateAll}
          disabled={revalidating}
          className="flex w-full items-center gap-2.5 border border-white/15 px-3 py-2 text-xs font-medium text-blue-100 transition hover:bg-white/10 disabled:opacity-60"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${revalidating ? 'animate-spin' : ''}`} />
          <span>{revalidating ? 'Refreshing website…' : 'Refresh public pages'}</span>
        </button>
        <Link
          href={collegeHomeUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center gap-2.5 px-3 py-2 text-xs font-medium text-blue-100 transition hover:bg-white/10 hover:text-white"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>View Live Site</span>
        </Link>
        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
          className="flex w-full items-center gap-2.5 bg-jain-secondary px-3 py-2 text-xs font-bold text-jain-cta transition hover:bg-jain-midnight disabled:opacity-60"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>{signingOut ? 'Signing Out…' : 'Sign Out'}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen jgi-staff bg-jain-bone text-jain-ink">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:fixed lg:inset-y-0 lg:flex lg:flex-col">
        {sidebarContent}
      </aside>

      <dialog ref={mobileDialog} aria-label="Staff navigation"
        onClose={() => { setMobileOpen(false); mobileTrigger.current?.focus(); }}
        onClick={(event) => { if (event.target === event.currentTarget) setMobileOpen(false); }}
        className="m-0 h-dvh max-h-none w-72 max-w-[85vw] bg-jain-navy backdrop:bg-jain-navy/65 lg:hidden">
        {mobileOpen && sidebarContent}
      </dialog>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
          <button
            type="button"
            ref={mobileTrigger}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
            className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-3 py-1.5 text-sm font-medium text-jain-navy"
            aria-label="Open navigation"
          >
            <Menu className="h-4 w-4" />
            <span>Menu</span>
          </button>
          <span className="font-serif text-sm font-bold text-jain-navy">
            Staff administration
          </span>
          <Link
            href={collegeHomeUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-jain-blue"
          >
            Live Site
          </Link>
        </header>

        <main id="main-content" className="jgi-staff-workspace mx-auto w-full min-w-0 max-w-7xl flex-1 px-4 py-5 sm:px-6 lg:px-9">
          <nav aria-label="Staff breadcrumb" className="jgi-staff-breadcrumb">
            {pathname === '/admin' ? <span aria-current="page">Overview</span> : (
              <><Link href="/admin">Overview</Link><span aria-hidden="true">/</span><span aria-current="page">{currentLabel}</span></>
            )}
          </nav>
          {children}
        </main>
      </div>
    </div>
  );
}
