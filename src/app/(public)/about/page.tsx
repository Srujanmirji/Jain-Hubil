import type { Metadata } from 'next';
import { publishedText } from '@/lib/published-text';
import { isGovernanceChartEnabled } from '@/lib/governance-chart';
import { PublicPageHeader } from '@/components/layout/PublicPageHeader';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { getSiteSettings } from '@/lib/data';
import { Reveal } from '@/components/motion/Reveal';
import { StaggerGrid, StaggerItem } from '@/components/motion/StaggerGrid';

export const metadata: Metadata = {
  title: 'About JAIN College, Hubli — Jain Group of Institutions Legacy, Vision & Governance',
  description:
    'Learn about JAIN College, Hubli, Jain Group of Institutions legacy, Vision & Mission, Leadership Messages, and AICTE compliance.',
};

function getInitials(name: string): string {
  const cleaned = name.replace(/^(Dr\.|Prof\.|Mrs\.|Mr\.|Ms\.)\s+/i, '');
  return cleaned
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
}

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const { institution, about_content: about } = settings;

  return (
    <>
      <PublicPageHeader
        title={`About ${institution.name}`}
        shortTitle="About"
        description="Part of the Jain Group of Institutions and affiliated to Karnataka University, Dharwad."
        imageSrc="/images/client/highlights/campus-group.jpg"
        imagePosition="center 40%"
        actions={
          <Link href="/bba" className="jgi-button">
            <span>Explore BBA Programme</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      {/* Institutional Overview & JGI Legacy (White Band) */}
      <section className="bg-white jgi-interior-section" aria-labelledby="overview-heading">
        <div className="jgi-wrap">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-7">
              <h2
                id="overview-heading"
                className="jgi-section-title"
              >
                Institutional overview
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-700">{about.overview}</p>
              <p className="mt-4 text-base leading-relaxed text-slate-700">{about.jgiLegacy}</p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href="/bba"
                  className="jgi-button"
                >
                  <span>Explore BBA Programme</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/mandatory-disclosure"
                  className="jgi-text-link !mt-0"
                >
                  AICTE Mandatory Disclosure
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden border border-jain-border bg-jain-ice">
                <Image
                  src="/images/client/albums/neev-bba-orientation-2025-26/photo-1.jpg"
                  alt="BBA students at JAIN College, Hubli orientation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission Cards (Ice-Blue Band) */}
      <section className="jgi-interior-section" aria-labelledby="vision-mission-heading">
        <div className="jgi-wrap">
          <Reveal>
            <div className="max-w-2xl">
              <h2
                id="vision-mission-heading"
                className="jgi-section-title"
              >
                Vision &amp; Mission
              </h2>
            </div>
          </Reveal>

          <Reveal className="mt-8">
            <div className="grid grid-cols-1 border border-jain-border bg-white lg:grid-cols-12">
              <div className="bg-jain-navy p-6 text-white sm:p-8 lg:col-span-5 lg:p-10">
                <h3 className="text-xl font-bold text-white">Our Vision</h3>
                <p className="mt-5 text-pretty text-2xl font-semibold leading-snug text-white lg:text-[1.75rem]">
                  {about.vision}
                </p>
              </div>

              <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
                <h3 className="text-xl font-bold text-jain-navy">Our Mission</h3>
                <ul className="mt-3 divide-y divide-jain-border">
                  {about.mission.map((point) => (
                    <li key={point} className="py-3.5 text-base leading-relaxed text-slate-700 last:pb-0">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Leadership Messages (White Band) */}
      <section className="bg-jain-ice jgi-interior-section" aria-labelledby="leadership-heading">
        <div className="jgi-wrap">
          <Reveal>
            <div className="max-w-3xl">
              <h2
                id="leadership-heading"
                className="jgi-section-title"
              >
                Messages from Our Leadership
              </h2>
            </div>
          </Reveal>

          <StaggerGrid className="mt-8">
            {about.leadershipMessages.map((leader) => (
              <StaggerItem key={leader.id}>
                <article className="grid gap-5 border-t border-jain-powder/60 py-8 md:grid-cols-[17rem_minmax(0,1fr)] md:gap-10 lg:py-10">
                  <div className="flex items-start gap-4">
                    {leader.photoUrl ? (
                      <div className="relative h-36 w-28 shrink-0 overflow-hidden bg-white">
                        <Image
                          src={leader.photoUrl}
                          alt={leader.name}
                          fill
                          sizes="112px"
                          className="object-cover object-top"
                        />
                      </div>
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex h-36 w-28 shrink-0 items-center justify-center bg-jain-navy font-display text-3xl font-bold text-jain-cta"
                      >
                        {getInitials(leader.name)}
                      </div>
                    )}

                    <div className="min-w-0">
                      <h3 className="text-lg font-bold leading-snug text-jain-navy">{leader.name}</h3>
                      <p className="mt-1 text-sm font-semibold text-jain-ink">{leader.role}</p>
                      <p className="mt-0.5 text-sm text-jain-muted">{leader.organization}</p>
                    </div>
                  </div>

                  <div className="max-w-[65ch]">
                    <blockquote className="text-pretty text-xl font-semibold leading-snug text-jain-navy lg:text-2xl">
                      &ldquo;{leader.quote}&rdquo;
                    </blockquote>
                    <p className="mt-4 text-base leading-relaxed text-jain-muted">{leader.message}</p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {isGovernanceChartEnabled() && (
        <section
          id="governance"
          className="bg-jain-navy py-16 text-white lg:py-24"
          aria-labelledby="org-chart-heading"
        >
          <div className="jgi-wrap">
            <Reveal>
              <div className="max-w-3xl">
                <h2
                  id="org-chart-heading"
                  className="font-serif text-3xl font-bold text-white sm:text-4xl"
                >
                  Organizational Chart &amp; Governance Hierarchy
                </h2>
                <p className="mt-3 text-base text-blue-100/90">
                  Clear institutional reporting structure from the Jain Group of Institutions leadership to campus
                  academics, placement cell, NSS, and AICTE statutory committees.
                </p>
              </div>
            </Reveal>

            <ol className="mt-10 space-y-4">
              {about.orgChart.map((node, index) => (
                <li
                  key={node.title}
                  className="flex flex-col justify-between gap-2 border-t border-white/25 py-5 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-4">
                    <span className="w-6 shrink-0 text-lg font-bold tabular-nums text-jain-powder">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-lg font-bold text-white">{node.title}</h3>
                      <p className="text-sm font-medium text-blue-200">{publishedText(node.holder, 'Awaiting publication')}</p>
                    </div>
                  </div>
                  {node.reportsTo && (
                    <span className="text-xs text-blue-200/80">
                      Reports to: <strong className="text-white">{node.reportsTo}</strong>
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Campus Profile & Quick Statutory Links (Ice-Blue Band) */}
      <section className="bg-jain-ice jgi-interior-section" aria-labelledby="campus-profile-heading">
        <div className="jgi-wrap">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <h2 id="campus-profile-heading" className="jgi-section-title">
                Campus Profile
              </h2>
              <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-slate-700">
                {about.campusProfile}
              </p>

              <div className="mt-6 space-y-3 text-base text-slate-700">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-jain-royal" aria-hidden="true" />
                  <span>{institution.address}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Phone className="mt-1 h-4 w-4 shrink-0 text-jain-royal" aria-hidden="true" />
                  <span>
                    <span className="block">Office: {institution.landline}</span>
                    <span className="block">
                      Admissions:{' '}
                      {institution.admissionsPhones.map((phone) => phone.replace(/ /g, '\u00a0')).join(', ')}
                    </span>
                  </span>
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="bg-jain-navy p-6 text-white sm:p-8">
                <h3 className="text-2xl font-bold text-white">
                  Statutory Compliance &amp; Committees
                </h3>
                <p className="mt-3 text-base leading-relaxed text-blue-100">
                  Inspect our AICTE APH 2024–27 Mandatory Disclosure, Anti-Ragging Squad, SGRC
                  &amp; KUD Ombudsman, ICC (POSH), SC/ST Cell, and IQAC records.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <Link href="/mandatory-disclosure" className="jgi-button">
                    <span>AICTE Mandatory Disclosure</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/committees"
                    className="inline-flex items-center text-sm font-bold text-white underline underline-offset-4 hover:text-jain-cta"
                  >
                    Statutory Committees
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
