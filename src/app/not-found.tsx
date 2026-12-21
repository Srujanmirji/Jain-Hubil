import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SiteShell } from '@/components/layout/SiteShell';
import { getSiteSettings } from '@/lib/data';

const QUICK_LINKS = [
  { href: '/about', label: 'About' },
  { href: '/bba', label: 'BBA Programme' },
  { href: '/admissions', label: 'Admissions' },
  { href: '/campus-life', label: 'Campus Life' },
  { href: '/mandatory-disclosure', label: 'AICTE Mandatory Disclosure' },
  { href: '/contact', label: 'Contact Campus' },
];

export default async function NotFound() {
  const settings = await getSiteSettings();
  return (
    <SiteShell settings={settings}>
      <main id="main-content" tabIndex={-1} className="jgi-public flex-1 bg-jain-navy text-white">
        <section className="relative isolate flex min-h-[70svh] items-center overflow-hidden bg-jain-navy py-16 lg:py-24">
          <div className="jgi-inner-header-media" aria-hidden="true">
            <Image
              src="/images/client/highlights/campus-group.jpg"
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 100vw, 70vw"
              style={{ objectPosition: 'center 42%' }}
            />
          </div>

          <div className="jgi-wrap relative">
            <div className="max-w-2xl">
              <p className="jgi-eyebrow-bar">Page not found</p>
              <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-end sm:gap-10">
                <h1 className="jgi-display whitespace-nowrap text-8xl text-white sm:text-9xl">
                  404<span className="jgi-dot" aria-hidden="true">.</span>
                </h1>
                <div className="pb-2">
                  <p className="text-xl font-bold text-white">
                    The page you&rsquo;re looking for isn&rsquo;t available.
                  </p>
                  <p className="mt-2 text-sm text-jain-powder">
                    It may have moved or the link may be out of date. Use the links below to continue.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href="/" className="jgi-button">
                  <span>Home</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>

              <nav aria-label="Helpful college links" className="mt-10 border-t border-jain-powder/20 pt-6">
                <p className="text-xs font-bold uppercase tracking-widest text-jain-powder">
                  Go to
                </p>
                <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                  {QUICK_LINKS.map(({ href, label }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-white transition hover:text-jain-cta hover:underline"
                      >
                        <span>{label}</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
