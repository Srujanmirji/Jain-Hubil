import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  getGalleryAlbums,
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

export default async function HomePage() {
  const [settings, albums] = await Promise.all([
    getSiteSettings(),
    getGalleryAlbums(),
  ]);
  const { bba_content: bba } = settings;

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
    </HomeScrollChoreography>
  );
}
