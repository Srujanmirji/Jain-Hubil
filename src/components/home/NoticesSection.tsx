import Link from 'next/link';
import { ArrowRight, Bell, CalendarDays, Pin } from 'lucide-react';
import type { NoticeEvent } from '@/types/database';
import { Reveal } from '@/components/motion/Reveal';

export interface NoticesSectionProps {
  notices: NoticeEvent[];
}

const TYPE_STYLES: Record<NoticeEvent['type'], string> = {
  notice: 'bg-amber-100 text-amber-900',
  circular: 'bg-blue-100 text-jain-navy',
  event: 'bg-emerald-100 text-emerald-900',
  achievement: 'bg-indigo-100 text-indigo-900',
};

function formatDate(dateStr: string): string {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) {
    return dateStr;
  }
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function NoticesSection({ notices }: NoticesSectionProps) {
  const sorted = [...notices].sort((a, b) => Number(b.is_pinned) - Number(a.is_pinned));

  return (
    <section
      id="notices"
      aria-labelledby="notices-heading"
      className="scroll-mt-24 border-t border-slate-200 bg-jain-ice py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
                <Bell className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Announcements &amp; Campus Updates</span>
              </p>
              <h2
                id="notices-heading"
                className="mt-2 font-serif text-3xl font-bold text-jain-navy sm:text-4xl"
              >
                Notices, Circulars &amp; Events
              </h2>
            </div>

            <div className="flex flex-wrap gap-3 text-sm font-semibold">
              <Link
                href="/mandatory-disclosure"
                className="text-jain-royal underline-offset-4 hover:underline"
              >
                Mandatory Disclosure
              </Link>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <Link
                href="/admissions"
                className="text-jain-royal underline-offset-4 hover:underline"
              >
                Admissions
              </Link>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <Link
                href="/campus-life"
                className="text-jain-royal underline-offset-4 hover:underline"
              >
                Campus Life
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {sorted.slice(0, 4).map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-jain-blue/15 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${TYPE_STYLES[item.type]}`}
                    >
                      {item.type}
                    </span>
                    {item.is_pinned && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-jain-royal">
                        <Pin className="h-3 w-3" aria-hidden="true" />
                        Pinned
                      </span>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 font-tabular text-xs text-slate-500">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                    {formatDate(item.date)}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-xl font-bold text-jain-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.summary}</p>
              </div>

              <div className="mt-4 pt-3">
                <Link
                  href={item.link_url || '/mandatory-disclosure'}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-jain-royal transition hover:text-jain-navy"
                >
                  <span>Read More</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
