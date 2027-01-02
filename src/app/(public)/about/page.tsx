import type { Metadata } from 'next';
import { publishedText } from '@/lib/published-text';
import { isGovernanceChartEnabled } from '@/lib/governance-chart';
import { PublicPageHeader } from '@/components/layout/PublicPageHeader';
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
import { aboutLeadershipMessages } from '@/lib/college-content';
import { getSiteSettings } from '@/lib/data';
import { Reveal } from '@/components/motion/Reveal';
import { StaggerGrid, StaggerItem } from '@/components/motion/StaggerGrid';

export const metadata: Metadata = {
  title: 'About JAIN College, Hubballi — Jain Group of Institutions Legacy, Vision & Governance',
  description:
    'Learn about JAIN College, Hubballi, Jain Group of Institutions legacy, Vision & Mission, Leadership Messages, and AICTE compliance.',
};

// Supplied by the college; shown word for word.
const HUBBALLI_OVERVIEW = [
  "Jain college Hubballi caters to students' need of academics and touches their lives by adding to their personality development. Education is nothing but being humble, positive and developing positive attitude leading to positive results. Our college is a platform to support the youth and equip them with good education which in turn builds a strong nation.",
  'The pride of student hood is experienced on this platform; where students showcase their skills in event management, practical learning from live projects in corporates. Our students impress their parents & teachers with their humble attitude and with their knowledge, skills, innovative ideas and creativity, new projects and ventures. Our students have brought laurels to the Institute on various occasions & brought up the name of Jain College in this part of North Karnataka.',
  'We at Jain College Hubballi give free of cost value added programs which ensure weight age to the degree program & train the students to be employed in corporate with confidence. We also make sure to give practical knowledge by live projects & academic activities. It is a top-notch Institute in this part of North Karnataka supported by close monitoring & guidance by head office at Bangalore.',
  'Our core values: Achievement, Integrity, Fairness, Respect, Care and Team work, Tolerance, Transparency. These form the foundations on which we perform our work. These are the values we hold on to and extend to our students each and every day and in every possible way.',
];

function getInitials(name: string): string {
  const cleaned = name.replace(/^(Dr\.|Prof\.|Mrs\.|Mr\.|Ms\.)\s+/i, '');
  return cleaned
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
}

// Staff can write links as [label](https://address).
function withLinks(text: string) {
  return text.split(/(\[[^\]]+\]\(https:\/\/[^\s)]+\))/).map((part) => {
    const link = /^\[([^\]]+)\]\((https:\/\/[^\s)]+)\)$/.exec(part);
    return link ? (
      <a
        key={part}
        href={link[2]}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-jain-royal underline"
      >
        {link[1]}
      </a>
    ) : (
      part
    );
  });
}

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const { institution, about_content: about } = settings;

  return (
    <>
      <PublicPageHeader
        title={`About ${institution.name}`}
        shortTitle="About"
        eyebrow="Jain Group of Institutions"
        description="Campus · Affiliated to Karnatak University, Dharwad"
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
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-7">
              <h2
                id="overview-heading"
                className="jgi-section-title"
              >
                Institutional overview
              </h2>
              {[...about.overview.split(/\n\s*\n/), about.jgiLegacy].filter(Boolean).map((paragraph) => (
                <p key={paragraph} className="mt-4 text-base leading-relaxed text-slate-700">
                  {withLinks(paragraph)}
                </p>
              ))}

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
                  <span>AICTE Mandatory Disclosure</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden border border-jain-border bg-jain-ice">
                <Image
                  src="/images/client/albums/neev-bba-orientation-2025-26/photo-1.jpg"
                  alt="BBA students at JAIN College, Hubballi orientation"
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

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col bg-jain-navy p-8 text-white ">
                <div className="inline-flex h-11 w-11 items-center justify-center bg-white/10 text-jain-ice">
                  <Compass className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-bold text-white">Our Vision</h3>
                <p className="mt-3 text-lg leading-relaxed text-blue-100">{about.vision}</p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex h-full flex-col border border-jain-blue/15 bg-white p-8 ">
                <div className="inline-flex h-11 w-11 items-center justify-center bg-jain-ice text-jain-royal">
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

      {/* JAIN College Hubballi overview (White Band) */}
      <section className="bg-white jgi-interior-section" aria-labelledby="hubballi-overview-heading">
        <div className="jgi-wrap">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-7">
              <h2 id="hubballi-overview-heading" className="jgi-section-title">
                JAIN College Hubballi overview
              </h2>
              {HUBBALLI_OVERVIEW.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-base leading-relaxed text-slate-700">
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden border border-jain-border bg-jain-ice">
                <Image
                  src="/images/client/albums/industrial-visit-2024-25/photo-1.jpg"
                  alt="JAIN College, Hubballi students and staff on an industrial visit"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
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

          <StaggerGrid className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {aboutLeadershipMessages(about.leadershipMessages).map((leader) => (
              <StaggerItem key={leader.id} className="h-full">
                <article
                  id={/chairman/i.test(leader.role) ? 'chairman-message' : /director/i.test(leader.role) ? 'director-message' : undefined}
                  className="flex h-full flex-col border border-jain-border bg-white p-6"
                >
                  <div className="flex items-center gap-4">
                    {leader.photoUrl ? (
                      <div className="relative h-24 w-20 shrink-0 overflow-hidden border border-jain-border bg-jain-ice">
                        <Image
                          src={leader.photoUrl}
                          alt={leader.name}
                          fill
                          sizes="80px"
                          className="object-cover object-top"
                        />
                      </div>
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex h-24 w-20 shrink-0 items-center justify-center bg-jain-navy font-display text-2xl font-bold text-jain-cta"
                      >
                        {getInitials(leader.name)}
                      </div>
                    )}

                    <div className="min-w-0">
                      <h3 className="font-sans text-lg font-extrabold text-jain-navy">
                        {leader.name}
                      </h3>
                      <p className="text-sm font-bold text-jain-royal">{leader.role}</p>
                      <p className="mt-0.5 text-xs font-medium text-jain-muted">{leader.organization}</p>
                    </div>
                  </div>

                  <blockquote className="mt-5 flex items-start gap-2.5 border-l-2 border-jain-royal bg-jain-bone px-4 py-3 text-sm font-semibold italic text-jain-navy">
                    <Quote
                      className="mt-0.5 h-4 w-4 shrink-0 text-jain-royal/60"
                      aria-hidden="true"
                    />
                    <span>&ldquo;{leader.quote}&rdquo;</span>
                  </blockquote>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-jain-muted">
                    {leader.message}
                  </p>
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
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-jain-ice">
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
                  Clear institutional reporting structure from the Jain Group of Institutions leadership to campus
                  academics, placement cell, NSS, and AICTE statutory committees.
                </p>
              </div>
            </Reveal>

            <ol className="mt-10 space-y-4">
              {about.orgChart.map((node, index) => (
                <li
                  key={node.title}
                  className="flex flex-col justify-between gap-2 border border-white/15 bg-white/5 px-6 py-5 backdrop-blur-sm sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-jain-blue font-tabular text-sm font-bold text-white">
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
              <div className="border border-jain-blue/15 bg-white p-8 ">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{institution.campusName}</span>
                </p>
                <h2
                  id="campus-profile-heading"
                  className="mt-2 font-serif text-3xl font-bold text-jain-navy"
                >
                  Campus Profile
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
              <div className="flex h-full flex-col justify-between bg-jain-navy p-8 text-white ">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center bg-white/10 text-jain-ice">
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
                    className="jgi-button w-full justify-between"
                  >
                    <span>AICTE Mandatory Disclosure</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/committees"
                    className="inline-flex items-center justify-between border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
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
