import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Pin } from 'lucide-react';
import {
  getGalleryAlbums,
  getNoticesEvents,
  getSiteSettings,
} from '@/lib/data';
import { HeroSection } from '@/components/home/HeroSection';
import { CampusShowcase } from '@/components/home/CampusShowcase';
import { HomeScrollChoreography } from '@/components/home/HomeScrollChoreography';

export const metadata: Metadata = {
  title: 'BBA Programme at JAIN College, Hubli',
  description:
    'Explore the BBA programme, admissions, faculty and student life at the Centre for Management Studies, JAIN College, Hubli.',
};

const VEP_TAGLINES: Record<string, string> = {
  'Business Analytics': 'Turn data into business decisions.',
  AI: 'Build future-ready business skills with AI.',
  'Advanced Excel': 'Solve real business problems with advanced tools.',
};

const NOTICE_TYPE_LABELS: Record<string, string> = {
  notice: 'Notice',
  circular: 'Circular',
  event: 'Event',
  achievement: 'Achievement',
};

function formatNoticeDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate;
  const [, year, month, day] = match;
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  const monthIdx = Number(month) - 1;
  return `${day} ${months[monthIdx] ?? month} ${year}`;
}

export default async function HomePage() {
  const [settings, albums, allNotices] = await Promise.all([
    getSiteSettings(),
    getGalleryAlbums(),
    getNoticesEvents(),
  ]);
  const { bba_content: bba } = settings;

  const activeNotices = [...allNotices]
    .filter((item) => item.is_active)
    .sort((a, b) => {
      if (a.is_pinned !== b.is_pinned) return a.is_pinned ? -1 : 1;
      return b.date.localeCompare(a.date);
    })
    .slice(0, 4);

  return (
    <HomeScrollChoreography>
      {/* Hero — Cinematic Full-Bleed Campus Hero */}
      <div data-chapter="1">
        <HeroSection hero={settings.hero} />
      </div>

      {/* Section A — Programme Experience */}
      <section
        id="programme-experience"
        data-chapter="2"
        className="jgi-chapter"
        aria-labelledby="discover-bba"
      >
        <div className="jgi-wrap jgi-chapter-grid">
          <div className="jgi-c-6" data-gsap-headline>
            <h2 id="discover-bba">
              Learn business
              <br />
              by doing business<span className="jgi-dot" aria-hidden="true">.</span>
            </h2>
            <p>
              A practical, industry-aligned BBA at the Vidyanagar campus of
              Karnatak University, Dharwad, that helps you build real business
              capabilities, not just a degree.
            </p>
            <ul className="jgi-facts">
              <li>
                <strong data-gsap-count="3" data-gsap-pad="2">03</strong>
                <span>Years</span>
              </li>
              <li>
                <strong data-gsap-count="6">6</strong>
                <span>Semesters</span>
              </li>
              <li>
                <strong data-gsap-count={String(bba.valueEnhancementPrograms.length)}>
                  {bba.valueEnhancementPrograms.length}
                </strong>
                <span>Value Enhancement Programmes</span>
              </li>
            </ul>
            <Link className="jgi-text-link mt-6" href="/bba">
              Explore the programme <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <div className="jgi-c-6" data-gsap-photo>
            <figure className="jgi-editorial-photo">
              <Image
                src="/images/client/highlights/faculty-team.jpeg"
                alt="JAIN College, Hubli BBA faculty team at the Vidyanagar campus"
                fill
                sizes="(max-width: 912px) 100vw, 48vw"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Section B — Value Enhancement Programmes */}
      <section
        data-gsap-vep-section
        className="jgi-chapter jgi-chapter-mist !py-14"
        aria-labelledby="vep-home-heading"
      >
        <div className="jgi-wrap grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5" data-gsap-headline>
            <h2 id="vep-home-heading">
              Value Enhancement
              <br />
              Programmes<span className="jgi-dot" aria-hidden="true">.</span>
            </h2>
            <p>
              Industry-relevant programmes that build in-demand business and
              digital skills.
            </p>
            <Link className="jgi-text-link" href="/bba#veps">
              View programme details <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-5 h-[2px] w-full bg-jain-royal/15" aria-hidden="true">
              <div
                data-gsap-vep-bar
                className="h-full w-full origin-left bg-jain-royal"
              />
            </div>
            <ul className="jgi-vep-list">
              {bba.valueEnhancementPrograms.map((programme, idx) => (
                <li key={programme.id}>
                  <span className="font-display text-2xl font-bold leading-none text-jain-royal/80">
                    0{idx + 1}
                  </span>
                  <div>
                    <span className="block text-base font-extrabold leading-snug text-jain-navy">
                      {programme.title}
                    </span>
                    <span className="mt-1 block text-xs font-normal leading-relaxed text-jain-muted">
                      {VEP_TAGLINES[programme.title] ?? programme.description ?? 'Integrated BBA skill module.'}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section C — Campus Experience (Pinned Desktop Horizontal Scroll Showcase) */}
      <CampusShowcase albums={albums} />

      {/* Section D — Admissions ("Make your next move.") */}
      <section
        data-chapter="5"
        className="jgi-chapter"
        aria-labelledby="admissions-home"
      >
        <div className="jgi-wrap jgi-chapter-grid">
          <div className="jgi-c-5" data-gsap-headline>
            <h2 id="admissions-home">
              Make your
              <br />
              next move<span className="jgi-dot" aria-hidden="true">.</span>
            </h2>
            <p>
              Build a strong foundation for your career with placement support,
              career guidance and industry exposure throughout the programme.
            </p>
            <div className="mt-6">
              <Link href="/admissions#enquiry-form" className="jgi-button">
                <span>Enquire now</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="jgi-c-7" data-gsap-photo>
            <figure className="jgi-editorial-photo">
              <Image
                src="/images/client/highlights/recruiters-placements.jpeg"
                alt="JAIN College, Hubli BBA students and recruiters at the Vidyanagar campus"
                fill
                sizes="(max-width: 912px) 100vw, 56vw"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Section E — Live Campus Notices & Circulars Strip */}
      {activeNotices.length > 0 && (
        <section
          className="border-t border-jain-powder/15 bg-jain-midnight py-12 text-jain-bone md:py-14"
          aria-labelledby="campus-notices-heading"
        >
          <div className="jgi-wrap">
            <div className="flex flex-col gap-3 border-b border-jain-powder/15 pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-jain-powder">
                  Campus Desk · Vidyanagar
                </p>
                <h2
                  id="campus-notices-heading"
                  className="mt-1 font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-white md:text-4xl"
                >
                  Notices &amp; Announcements<span className="text-jain-royal" aria-hidden="true">.</span>
                </h2>
              </div>
              <Link
                href="/mandatory-disclosure"
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-jain-powder transition-colors hover:text-jain-cta"
              >
                <span>View statutory notices &amp; documents</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 md:grid-cols-2">
              {activeNotices.map((notice) => {
                const isExternalOrPdf =
                  Boolean(notice.link_url) &&
                  (notice.link_url!.startsWith('http') || notice.link_url!.endsWith('.pdf'));

                return (
                  <li
                    key={notice.id}
                    className="group border-l-2 border-jain-powder/25 pl-4 transition-colors hover:border-jain-cta"
                  >
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-bold uppercase tracking-[0.12em]">
                      <span className={notice.is_pinned ? 'inline-flex items-center gap-1 text-jain-cta' : 'text-jain-powder'}>
                        {notice.is_pinned && <Pin className="h-3 w-3 shrink-0" aria-hidden="true" />}
                        {NOTICE_TYPE_LABELS[notice.type] ?? notice.type}
                      </span>
                      <span className="text-jain-powder/40" aria-hidden="true">·</span>
                      <time dateTime={notice.date} className="font-mono text-[11px] font-medium text-jain-powder/80">
                        {formatNoticeDate(notice.date)}
                      </time>
                    </div>

                    {notice.link_url ? (
                      isExternalOrPdf ? (
                        <a
                          href={notice.link_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1.5 inline-flex items-start gap-1.5 text-base font-bold leading-snug text-white transition-colors hover:text-jain-cta"
                        >
                          <span>{notice.title}</span>
                          <ExternalLink className="mt-1 h-3.5 w-3.5 shrink-0 text-jain-powder" aria-hidden="true" />
                        </a>
                      ) : (
                        <Link
                          href={notice.link_url}
                          className="mt-1.5 inline-flex items-start gap-1.5 text-base font-bold leading-snug text-white transition-colors hover:text-jain-cta"
                        >
                          <span>{notice.title}</span>
                          <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-jain-powder transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </Link>
                      )
                    ) : (
                      <h3 className="mt-1.5 text-base font-bold leading-snug text-white">
                        {notice.title}
                      </h3>
                    )}

                    <p className="mt-1 text-xs leading-relaxed text-jain-bone/75">
                      {notice.summary}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}
    </HomeScrollChoreography>
  );
}
