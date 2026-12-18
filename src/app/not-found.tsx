import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  FileCheck2,
  GraduationCap,
  Home,
  PhoneCall,
} from 'lucide-react';

const QUICK_LINKS = [
  {
    href: '/',
    label: 'Home',
    description: 'Return to the JAIN College, Hubli — BBA homepage.',
    icon: Home,
  },
  {
    href: '/bba',
    label: 'BBA Programme',
    description: 'Explore our 3-year Karnatak University BBA curriculum and VEPs.',
    icon: BookOpen,
  },
  {
    href: '/admissions',
    label: 'Admissions',
    description: 'Check eligibility, fee structure, and submit a BBA enquiry.',
    icon: GraduationCap,
  },
  {
    href: '/mandatory-disclosure',
    label: 'AICTE Mandatory Disclosure',
    description: 'Access AICTE APH 2024–27 statutory disclosures and documents.',
    icon: FileCheck2,
  },
];

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#001C54] via-[#094183] to-[#001C54] px-4 py-16 text-white"
    >
      <div className="w-full max-w-3xl rounded-2xl border border-white/15 bg-white/95 p-8 text-slate-900 shadow-2xl sm:p-12">
        <div className="flex flex-col items-start gap-4 border-b border-slate-200 pb-6">
          <span className="inline-flex items-center rounded-full bg-[#EEF4FB] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#00559A]">
            HTTP 404 · Page Not Found
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#001C54] sm:text-4xl">
            We couldn&apos;t find that page.
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            The page you requested may have moved or is no longer available on the
            JAIN College, Hubli — BBA portal. Use one of the verified campus links
            below to continue.
          </p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {QUICK_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-start gap-3.5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-[#00559A] hover:bg-[#EEF4FB]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#001C54] text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 text-sm font-bold text-[#001C54] group-hover:text-[#00559A]">
                    <span>{item.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-xs text-slate-600">
          <p className="font-medium text-[#001C54]">
            JAIN College, Hubli (JGI Group) · Vidyanagar, Hubballi – 580029
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 font-semibold text-[#00559A] hover:text-[#001C54]"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span>Contact Campus Office</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
