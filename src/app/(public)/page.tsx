import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Download,
  FileText,
  GraduationCap,
} from 'lucide-react';
import {
  getFaculty,
  getGalleryAlbums,
  getNoticesEvents,
  getSiteSettings,
} from '@/lib/data';
import { HeroSection } from '@/components/home/HeroSection';
import { AnimatedCounter } from '@/components/motion/AnimatedCounter';
import { Reveal } from '@/components/motion/Reveal';
import { SemesterThread } from '@/components/motion/SemesterThread';

export const metadata: Metadata = {
  title: 'BBA Programme at JAIN College, Hubli',
  description:
    'Explore the BBA programme, admissions, faculty and student life at the Centre for Management Studies, JAIN College, Hubli.',
};

export default async function HomePage() {
  const [settings, faculty, albums, notices] = await Promise.all([
    getSiteSettings(),
    getFaculty(),
    getGalleryAlbums(),
    getNoticesEvents(),
  ]);
  const {
    institution,
    bba_content: bba,
    about_content: about,
    placements_content: placements,
  } = settings;
  const quickLinks = [
    { label: 'Admissions', href: '/admissions', Icon: GraduationCap },
    {
      label: 'Academic Calendar',
      href: '/admissions#brochure-calendar',
      Icon: CalendarDays,
    },
    {
      label: 'Mandatory Disclosure',
      href: '/mandatory-disclosure',
      Icon: FileText,
    },
    {
      label: 'Download Brochure',
      href: institution.brochureUrl || '/admissions#brochure-calendar',
      Icon: Download,
    },
  ];
  const campusAlbums = albums
    .filter((album) => album.cover_image_url || album.photos[0]?.image_url)
    .slice(0, 3);

  return (
    <>
      <SemesterThread />
      <div data-chapter="1">
        <HeroSection hero={settings.hero} />
      </div>
      <nav className="jgi-quick" aria-label="Popular college resources">
        <div className="jgi-wrap">
          <ul>
            {quickLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <Link href={href}>
                  <Icon size={24} aria-hidden="true" />
                  <span>{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section
        data-chapter="2"
        className="jgi-chapter"
        aria-labelledby="discover-bba"
      >
        <div className="jgi-wrap jgi-chapter-grid">
          <Reveal className="jgi-c-7">
            <p className="jgi-eyebrow">02 · The programme</p>
            <h2 id="discover-bba">Discover the BBA programme</h2>
            <p>
              Study business and management at our Vidyanagar campus, with
              opportunities to develop practical skills alongside your degree.
            </p>
            <ul className="jgi-facts">
              <li>
                <strong>
                  <AnimatedCounter value={3} />
                </strong>
                <span>Years</span>
              </li>
              <li>
                <strong>
                  <AnimatedCounter value={6} />
                </strong>
                <span>Semesters</span>
              </li>
              <li>
                <strong>
                  <AnimatedCounter value={bba.valueEnhancementPrograms.length} />
                </strong>
                <span>Value Enhancement Programmes</span>
              </li>
            </ul>
            <Link className="jgi-text-link" href="/bba">
              Explore the programme <ArrowRight size={20} aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal mask className="jgi-c-5">
            <figure className="jgi-editorial-photo jgi-photo-tall">
              <Image
                src="/images/client/highlights/campus-group.jpg"
                alt="JAIN College students gathered at the Hubli campus entrance"
                fill
                sizes="(max-width: 912px) 100vw, 40vw"
              />
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="jgi-chapter jgi-chapter-mist">
        <div className="jgi-wrap jgi-chapter-grid">
          <Reveal className="jgi-c-6">
            <h2 id="about-college">About {institution.name}</h2>
            <p>{about.overview}</p>
            <Link className="jgi-text-link" href="/about">
              About the college <ArrowRight size={20} aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="jgi-c-6">
            <h2>Value Enhancement Programmes</h2>
            <ul className="jgi-vep-list">
              {bba.valueEnhancementPrograms.map((programme) => (
                <li key={programme.id}>{programme.title}</li>
              ))}
            </ul>
            <Link className="jgi-text-link" href="/bba#veps">
              View programme details <ArrowRight size={20} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section
        data-chapter="3"
        className="jgi-chapter"
        aria-labelledby="faculty-home"
      >
        <div className="jgi-wrap jgi-chapter-grid">
          <Reveal mask className="jgi-c-7">
            <figure className="jgi-editorial-photo">
              <Image
                src="/images/client/highlights/faculty-team.jpeg"
                alt="JAIN College faculty team"
                fill
                sizes="(max-width: 912px) 100vw, 56vw"
              />
            </figure>
          </Reveal>
          <Reveal delay={0.1} className="jgi-c-5">
            <p className="jgi-eyebrow">03 · Faculty</p>
            <h2 id="faculty-home">Faculty and academic excellence</h2>
            {faculty.length > 0 && (
              <p>
                {faculty
                  .slice(0, 2)
                  .map(({ name }) => name)
                  .join(' · ')}
              </p>
            )}
            <Link className="jgi-text-link" href="/faculty">
              Meet the faculty <ArrowRight size={20} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section
        data-chapter="4"
        className="jgi-chapter jgi-chapter-mist"
        aria-labelledby="campus-home"
      >
        <div className="jgi-wrap">
          <Reveal>
            <p className="jgi-eyebrow">04 · Campus life</p>
            <h2 id="campus-home">Campus life and events</h2>
          </Reveal>
          <div className="jgi-mosaic">
            {campusAlbums.map((album, index) => (
              <Reveal key={album.id} mask delay={index * 0.08}>
                <figure>
                  <div className="jgi-editorial-photo">
                    <Image
                      src={album.cover_image_url || album.photos[0].image_url}
                      alt=""
                      fill
                      sizes={
                        index === 0
                          ? '(max-width: 912px) 100vw, 60vw'
                          : '(max-width: 912px) 100vw, 30vw'
                      }
                    />
                  </div>
                  <figcaption>{album.title}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <Link className="jgi-text-link" href="/campus-life#gallery">
            Browse the photo gallery <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section
        data-chapter="5"
        className="jgi-chapter"
        aria-labelledby="placements-home"
      >
        <div className="jgi-wrap jgi-chapter-grid">
          <Reveal className="jgi-c-5">
            <p className="jgi-eyebrow">05 · Placements</p>
            <h2 id="placements-home">Placements and career development</h2>
            <p>{placements.cellOverview}</p>
            <Link className="jgi-text-link" href="/placements">
              Career development and internships{' '}
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal mask delay={0.1} className="jgi-c-7">
            <figure className="jgi-editorial-photo">
              <Image
                src="/images/client/highlights/recruiters-placements.jpeg"
                alt="Participants at a JAIN College placement event"
                fill
                sizes="(max-width: 912px) 100vw, 56vw"
              />
            </figure>
          </Reveal>
        </div>
      </section>

      <section
        data-chapter="6"
        id="notices"
        className="jgi-chapter jgi-chapter-night"
        aria-labelledby="admissions-home"
      >
        <div className="jgi-wrap jgi-chapter-grid">
          <Reveal className="jgi-c-6">
            <p className="jgi-eyebrow">06 · Admissions</p>
            <h2 id="admissions-home">BBA admissions</h2>
            <p>
              Check eligibility, application steps and documents before you
              apply.
            </p>
            <Link href="/admissions" className="jgi-button">
              Admissions information <ArrowRight size={19} aria-hidden="true" />
            </Link>
            <h2 className="jgi-sub">Visit the Vidyanagar campus</h2>
            <address>{institution.address}</address>
            <Link href="/contact" className="jgi-light-link">
              Contact and directions <ArrowRight size={19} aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="jgi-c-6">
            <h2 id="home-notices">Notices, circulars and events</h2>
            <ul className="jgi-notice-list">
              {notices.slice(0, 6).map((notice) => (
                <li key={notice.id}>
                  {notice.link_url ? (
                    <Link href={notice.link_url}>
                      {notice.title}{' '}
                      <ChevronRight size={16} aria-hidden="true" />
                    </Link>
                  ) : (
                    <strong>{notice.title}</strong>
                  )}
                  <p>{notice.summary}</p>
                </li>
              ))}
            </ul>
            {!notices.length && <p>There are no published notices.</p>}
          </Reveal>
        </div>
      </section>
    </>
  );
}
