'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Clock,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import type { InstitutionSettings } from '@/types/database';

export interface FooterProps {
  institution: InstitutionSettings;
  onApplyClick?: () => void;
}

const QUICK_LINKS = [
  { label: 'About JAIN Hubli', href: '/about' },
  { label: 'BBA Programme', href: '/bba' },
  { label: 'Faculty Directory', href: '/faculty' },
  { label: 'Placements & Careers', href: '/placements' },
  { label: 'Campus Life & Gallery', href: '/campus-life' },
  { label: 'Admissions & Fees', href: '/admissions' },
  { label: 'Contact Campus', href: '/contact' },
] as const;

const STATUTORY_LINKS = [
  { label: 'Mandatory Disclosure', href: '/mandatory-disclosure' },
  { label: 'AICTE Approvals / EoA', href: '/mandatory-disclosure#document-vault' },
  { label: 'Anti-Ragging', href: '/committees#anti-ragging' },
  { label: 'SGRC & Ombudsman', href: '/committees#sgrc' },
  { label: 'ICC (POSH)', href: '/committees#icc' },
  { label: 'SC/ST Cell', href: '/committees#sc-st-cell' },
  { label: 'IQAC', href: '/committees#iqac' },
  { label: 'Fee Refund Policy', href: '/admissions#fees' },
  { label: 'Academic Calendar', href: '/admissions#brochure-calendar' },
  { label: 'Online Grievance Portal', href: '/grievance' },
] as const;

export function Footer({ institution, onApplyClick }: FooterProps) {
  const helplineDisplay = institution.antiRaggingHelpline || '1800-180-5522';
  const helplineDigits = helplineDisplay.replace(/[^0-9+]/g, '') || '18001805522';
  const feedbackUrl = institution.aicteFeedbackUrl || 'https://www.aicte-india.org/feedback/';
  const antiRaggingUrl = institution.antiRaggingPortalUrl || 'https://www.antiragging.in/';

  return (
    <footer className="bg-jain-navy text-blue-100 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Institutional Brand & Vidyanagar BBA Campus Contact */}
          <div className="lg:col-span-4">
            <div className="inline-flex items-center rounded-lg bg-white px-3 py-1.5 shadow-sm">
              <Image
                src="/images/brand/Jain-college-logo.png"
                alt="JAIN College, Hubli"
                width={140}
                height={42}
                className="h-9 w-auto object-contain"
              />
            </div>

            <h2 className="mt-4 font-serif text-xl font-bold text-white">
              {institution.name}
            </h2>
            <p className="mt-1 text-xs font-medium text-jain-cta">
              {institution.trustName} · {institution.campusName}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-blue-100/90">
              {institution.affiliation}. {institution.recognition}.
            </p>

            <ul className="mt-5 space-y-3 text-sm text-blue-100">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-jain-cta" aria-hidden="true" />
                <span>{institution.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-jain-cta" aria-hidden="true" />
                <div className="space-y-0.5">
                  <p className="font-tabular">Landline: {institution.landline}</p>
                  <p className="font-tabular">
                    Admissions: {institution.admissionsPhones.join(' / ')}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-jain-cta" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  {institution.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="transition-colors hover:text-jain-cta hover:underline"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-jain-cta" aria-hidden="true" />
                <span>{institution.visitingHours}</span>
              </li>
            </ul>

            {(institution.instagramUrl || institution.facebookName) && (
              <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs">
                {institution.instagramUrl && (
                  <a
                    href={institution.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-semibold text-blue-100 transition-colors hover:border-jain-cta/50 hover:text-jain-cta"
                  >
                    <span>Instagram: @jaincollege_hubballi</span>
                    <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                )}
                {institution.facebookName && (
                  <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-medium text-blue-100/90">
                    Facebook: {institution.facebookName}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-blue-100/90 transition-colors hover:text-jain-cta hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: AICTE & Statutory Info */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              AICTE &amp; Statutory Info
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {STATUTORY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-blue-100/90 transition-colors hover:text-jain-cta hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Helplines & Admissions */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Helplines &amp; Portals
            </h3>
            <div className="mt-4 space-y-4">
              <div className="rounded-xl border border-white/15 bg-white/5 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-jain-cta">
                  <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>24×7 Anti-Ragging Helpline</span>
                </div>
                <a
                  href={`tel:${helplineDigits}`}
                  className="mt-1.5 block font-tabular text-lg font-bold text-white hover:text-jain-cta"
                >
                  {helplineDisplay}
                </a>
                <a
                  href={antiRaggingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-xs text-blue-200 hover:text-jain-cta hover:underline"
                >
                  <span>National Anti-Ragging Portal</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-col gap-2.5 text-sm">
                <a
                  href={feedbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-blue-100 hover:text-jain-cta hover:underline"
                >
                  <span>AICTE Student / Faculty Feedback</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>

                {institution.brochureUrl && (
                  <a
                    href={institution.brochureUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-blue-100 hover:text-jain-cta hover:underline"
                  >
                    <Download className="h-3.5 w-3.5 shrink-0 text-jain-cta" aria-hidden="true" />
                    <span>Download BBA Brochure (PDF)</span>
                  </a>
                )}
              </div>

              <div className="pt-1">
                {onApplyClick ? (
                  <button
                    type="button"
                    onClick={onApplyClick}
                    className="w-full rounded-lg bg-jain-cta px-4 py-2.5 text-sm font-bold text-jain-navy shadow-sm transition-colors hover:bg-amber-400 cursor-pointer"
                  >
                    Enquire for BBA Admissions
                  </button>
                ) : (
                  <Link
                    href="/admissions"
                    className="block w-full rounded-lg bg-jain-cta px-4 py-2.5 text-center text-sm font-bold text-jain-navy shadow-sm transition-colors hover:bg-amber-400"
                  >
                    Enquire for BBA Admissions
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-black/20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-blue-200/80 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {institution.name} ({institution.trustName}). Exclusive BBA Campus, Hubli. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/mandatory-disclosure" className="hover:text-white hover:underline">
              AICTE Compliance
            </Link>
            <Link href="/grievance" className="hover:text-white hover:underline">
              Grievance Redressal
            </Link>
            <Link href="/admin" className="hover:text-white hover:underline">
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
