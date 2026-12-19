import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PublicPageHeader } from '@/components/layout/PublicPageHeader';
import { SiteShell } from '@/components/layout/SiteShell';
import { getSiteSettings } from '@/lib/data';

const QUICK_LINKS = [
  { href: '/', label: 'College homepage' },
  { href: '/bba', label: 'BBA programme' },
  { href: '/admissions', label: 'Admissions' },
  { href: '/mandatory-disclosure', label: 'Mandatory disclosure' },
  { href: '/contact', label: 'Contact the college' },
];

export default async function NotFound() {
  const settings = await getSiteSettings();
  return (
    <SiteShell settings={settings}>
      <main id="main-content" tabIndex={-1} className="jgi-public flex-1">
      <PublicPageHeader title="Page not found" description="The page may have moved. Use the links below to continue." />
      <section className="jgi-wrap py-10 sm:py-14" aria-labelledby="not-found-links">
        <h2 id="not-found-links" className="jgi-section-title mb-4">Find what you need</h2>
        <ul className="max-w-xl divide-y divide-jain-border border-y border-jain-border">
          {QUICK_LINKS.map(({ href, label }) => (
            <li key={href}><Link href={href} className="flex min-h-12 items-center justify-between gap-4 font-semibold text-jain-blue hover:underline">
              {label}<ArrowRight size={18} aria-hidden="true" />
            </Link></li>
          ))}
        </ul>
      </section>
      </main>
    </SiteShell>
  );
}
