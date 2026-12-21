'use client';

import { staffUrl } from '@/lib/site-origins';

import Image from 'next/image';
import Link from 'next/link';
import { brochureLinkLabel } from '@/lib/document-availability';
import { AccessibilityToolbar } from './AccessibilityToolbar';
import {
  ArrowRight,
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
    <footer className="bg-jain-navy text-jain-bone/85 border-t border-jain-powder/15">
      <div className="jgi-wrap py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Institutional Brand & Campus Contact */}
          <div className="lg:col-span-4">
            <div className="inline-flex items-center rounded-sm bg-white px-3 py-1.5">
              <Image
                src="/images/brand/Jain-college-logo.png"
                alt="JAIN College, Hubli"
                width={140}
                height={42}
                priority
                className="h-9 w-auto object-contain"
              />
            </div>

            <h2 className="mt-5 font-sans text-xl font-extrabold text-white">
              {institution.name}
            </h2>
            <p className="mt-1 text-xs font-semibold text-jain-powder">
              {institution.trustName} · {institution.campusName}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-jain-bone/75">
              {institution.affiliation}. {institution.recognition}.
            </p>

            <ul className="mt-5 space-y-3 text-sm text-jain-bone/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-jain-powder" aria-hidden="true" />
                <span>{institution.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-jain-powder" aria-hidden="true" />
                <div className="space-y-0.5">
                  <p>Landline: {institution.landline}</p>
                  <p>Admissions: {institution.admissionsPhones.join(' / ')}</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-jain-powder" aria-hidden="true" />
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
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-jain-powder" aria-hidden="true" />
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
                    className="inline-flex items-center gap-1.5 border border-jain-powder/25 bg-jain-secondary px-3 py-1.5 font-semibold text-jain-bone transition-colors hover:border-jain-cta hover:text-jain-cta"
                  >
                    <span>Instagram: @jaincollege_hubballi</span>
                    <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                )}
                {institution.facebookName && (
                  <span className="inline-flex items-center border border-jain-powder/20 bg-jain-midnight px-3 py-1.5 font-medium text-jain-bone/85">
                    Facebook: {institution.facebookName}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.12em] text-jain-powder">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-1.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-jain-bone/85 transition-colors hover:text-jain-cta hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: AICTE & Statutory Info */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.12em] text-jain-powder">
              AICTE &amp; Statutory Info
            </h3>
            <ul className="mt-4 space-y-1.5 text-sm">
              {STATUTORY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-jain-bone/85 transition-colors hover:text-jain-cta hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Helplines & Portals */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.12em] text-jain-powder">
              Helplines &amp; Portals
            </h3>
            <div className="mt-4 space-y-4">
              <div className="border border-jain-powder/20 bg-jain-secondary p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-jain-powder">
                  <ShieldAlert className="h-4 w-4 shrink-0 text-jain-cta" aria-hidden="true" />
                  <span>24×7 Anti-Ragging Helpline</span>
                </div>
                <div className="mt-1.5 flex flex-col items-start">
                  <a
                    href={`tel:${helplineDigits}`}
                    className="font-display text-2xl font-bold tracking-wide text-white hover:text-jain-cta"
                  >
                    {helplineDisplay}
                  </a>
                  <a
                    href={antiRaggingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-jain-powder hover:text-white hover:underline"
                  >
                    <span>National Anti-Ragging Portal</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-1 text-sm">
                <a
                  href={feedbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-jain-bone/90 hover:text-jain-cta hover:underline"
                >
                  <span>AICTE Student / Faculty Feedback</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>

                {institution.brochureUrl && (
                  <a
                    href={institution.brochureUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-jain-bone/90 hover:text-jain-cta hover:underline"
                  >
                    <Download className="h-3.5 w-3.5 shrink-0 text-jain-powder" aria-hidden="true" />
                    <span>{brochureLinkLabel(institution.brochureUrl)}</span>
                  </a>
                )}
              </div>

              <div className="pt-1">
                {onApplyClick ? (
                  <button
                    type="button"
                    onClick={onApplyClick}
                    className="jgi-button w-full"
                  >
                    <span>Ask about admissions</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <Link
                    href="/admissions"
                    className="jgi-button w-full"
                  >
                    <span>Ask about admissions</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-jain-powder/15 bg-jain-midnight pb-20 md:pb-0">
        <div className="jgi-wrap flex flex-col items-center justify-between gap-3 py-4 text-xs text-jain-powder/85 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {institution.name} ({institution.trustName}). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5">
            <Link href="/privacy" className="jgi-footer-link">Privacy policy</Link>
            <Link href={staffUrl('/admin/login')} className="jgi-footer-link">Staff sign-in</Link>
            <AccessibilityToolbar />
          </div>
        </div>
      </div>
    </footer>
  );
}
