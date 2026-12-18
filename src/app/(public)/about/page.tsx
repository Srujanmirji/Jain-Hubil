import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  MapPin,
  Network,
  Phone,
  Quote,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { getSiteSettings } from '@/lib/data';
import { Reveal } from '@/components/motion/Reveal';
import { StaggerGrid, StaggerItem } from '@/components/motion/StaggerGrid';

export const metadata: Metadata = {
  title: 'About JAIN College, Hubli — JGI Group Legacy, Vision & Governance',
  description:
    'Learn about JAIN College, Hubli (Vidyanagar BBA Campus), JGI Group legacy, Vision & Mission, Leadership Messages, Organizational Chart, and AICTE compliance.',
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
      {/* Deep Blue Editorial Page Header */}
      <section className="relative overflow-hidden bg-jain-navy py-16 text-white lg:py-20">
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-jain-bright/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="down" distance={14}>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-cta">
              {institution.trustName}
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl">
              About {institution.name}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-blue-100/90 sm:text-lg">
              {institution.affiliation} · {institution.recognition}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Institutional Overview & JGI Legacy (White Band) */}
      <section className="bg-white py-16 lg:py-20" aria-labelledby="overview-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
                Institutional Profile
              </p>
              <h2
                id="overview-heading"
                className="mt-2 font-serif text-3xl font-bold text-jain-navy sm:text-4xl"
              >
                Dedicated Undergraduate Management Excellence in North Karnataka
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-700">{about.overview}</p>
              <p className="mt-4 text-base leading-relaxed text-slate-700">{about.jgiLegacy}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/bba"
                  className="inline-flex items-center gap-2 rounded-lg bg-jain-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-jain-royal"
                >
                  <span>Explore BBA Programme</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/mandatory-disclosure"
                  className="inline-flex items-center gap-2 rounded-lg border border-jain-navy/20 bg-jain-ice px-5 py-2.5 text-sm font-semibold text-jain-navy transition hover:bg-jain-navy hover:text-white"
                >
                  <span>AICTE Mandatory Disclosure</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-jain-blue/15 bg-jain-ice shadow-lg">
                <Image
                  src="/images/facilities/corporate-bba.jpg"
                  alt="JAIN College Hubli BBA students and academic environment"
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
      <section className="bg-jain-ice py-16 lg:py-20" aria-labelledby="vision-mission-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
                Guiding Philosophy
              </p>
              <h2
                id="vision-mission-heading"
                className="mt-2 font-serif text-3xl font-bold text-jain-navy sm:text-4xl"
              >
                Vision &amp; Mission
              </h2>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col rounded-2xl bg-jain-navy p-8 text-white shadow-md">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-jain-cta">
                  <Compass className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-bold text-white">Our Vision</h3>
                <p className="mt-3 text-lg leading-relaxed text-blue-100">{about.vision}</p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-jain-blue/15 bg-white p-8 shadow-sm">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-jain-ice text-jain-royal">
                  <Target className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-bold text-jain-navy">Our Mission</h3>
                <ul className="mt-4 space-y-3">
                  {about.mission.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-jain-blue"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Leadership Messages (White Band) */}
      <section className="bg-white py-16 lg:py-24" aria-labelledby="leadership-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
                Academic &amp; Institutional Leadership
              </p>
              <h2
                id="leadership-heading"
                className="mt-2 font-serif text-3xl font-bold text-jain-navy sm:text-4xl"
              >
                Messages from Our Leadership
              </h2>
            </div>
          </Reveal>

          <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {about.leadershipMessages.map((leader) => (
              <StaggerItem key={leader.id} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50/50 p-6 sm:p-8">
                  <div className="flex items-center gap-4">
                    {leader.photoUrl ? (
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-jain-blue/20 bg-white">
                        <Image
                          src={leader.photoUrl}
                          alt={leader.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-jain-navy font-serif text-xl font-bold text-jain-cta"
                      >
                        {getInitials(leader.name)}
                      </div>
                    )}

                    <div>
                      <h3 className="font-serif text-xl font-bold text-jain-navy">
                        {leader.name}
                      </h3>
                      <p className="text-sm font-semibold text-jain-royal">{leader.role}</p>
                      <p className="text-xs text-slate-500">{leader.organization}</p>
                    </div>
                  </div>

                  <blockquote className="mt-5 flex items-start gap-2.5 rounded-xl bg-white p-4 text-sm font-medium italic text-jain-navy shadow-xs">
                    <Quote
                      className="mt-0.5 h-4 w-4 shrink-0 text-jain-cta"
                      aria-hidden="true"
                    />
                    <span>&ldquo;{leader.quote}&rdquo;</span>
                  </blockquote>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
                    {leader.message}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Organizational Chart & Governance (Deep Navy Band) */}
      <section
        id="governance"
        className="bg-jain-navy py-16 text-white lg:py-24"
        aria-labelledby="org-chart-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-jain-cta">
                <Network className="h-3.5 w-3.5" aria-hidden="true" />
                <span>AICTE Governance Transparency</span>
              </p>
              <h2
                id="org-chart-heading"
                className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl"
              >
                Organizational Chart &amp; Governance Hierarchy
              </h2>
              <p className="mt-3 text-base text-blue-100/90">
                Clear institutional reporting structure from the JGI Group leadership to campus
                academics, placement cell, NSS, and AICTE statutory committees.
              </p>
            </div>
          </Reveal>

          <ol className="mt-10 space-y-4">
            {about.orgChart.map((node, index) => (
              <li
                key={node.title}
                className="flex flex-col justify-between gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-5 backdrop-blur-sm sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-jain-cta font-tabular text-sm font-bold text-jain-navy">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-white">{node.title}</h3>
                    <p className="text-sm font-medium text-blue-200">{node.holder}</p>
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

      {/* Vidyanagar Campus Profile & Quick Statutory Links (Ice-Blue Band) */}
      <section className="bg-jain-ice py-16 lg:py-20" aria-labelledby="campus-profile-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="rounded-2xl border border-jain-blue/15 bg-white p-8 shadow-sm">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{institution.campusName}</span>
                </p>
                <h2
                  id="campus-profile-heading"
                  className="mt-2 font-serif text-3xl font-bold text-jain-navy"
                >
                  Vidyanagar Campus Profile
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  {about.campusProfile}
                </p>

                <div className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-sm text-slate-700">
                  <p className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-jain-royal"
                      aria-hidden="true"
                    />
                    <span>{institution.address}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-jain-royal" aria-hidden="true" />
                    <span>
                      {institution.landline} · Admissions: {institution.admissionsPhones.join(', ')}
                    </span>
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-2xl bg-jain-navy p-8 text-white shadow-md">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-jain-cta">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-bold text-white">
                    Statutory Compliance &amp; Committees
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-blue-100/90">
                    Inspect our AICTE APH 2024–27 Mandatory Disclosure, Anti-Ragging Squad, SGRC
                    &amp; KUD Ombudsman, ICC (POSH), SC/ST Cell, and IQAC records.
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                  <Link
                    href="/mandatory-disclosure"
                    className="inline-flex items-center justify-between rounded-lg bg-jain-cta px-4 py-3 text-sm font-bold text-jain-navy transition hover:bg-amber-400"
                  >
                    <span>AICTE Mandatory Disclosure</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/committees"
                    className="inline-flex items-center justify-between rounded-lg border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                  >
                    <span>Statutory Committees</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
