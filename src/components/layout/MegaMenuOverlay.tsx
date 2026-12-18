'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Building2,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  MapPin,
  MessageSquareWarning,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import type { InstitutionSettings } from '@/types/database';

export interface MegaMenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyClick?: () => void;
  institution: InstitutionSettings;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function isElementVisible(el: HTMLElement): boolean {
  let current: HTMLElement | null = el;
  while (current) {
    if (current.hasAttribute('hidden')) return false;
    const style = window.getComputedStyle(current);
    if (style.display === 'none' || style.visibility === 'hidden') return false;
    current = current.parentElement;
  }
  return true;
}

export function MegaMenuOverlay({
  isOpen,
  onClose,
  onApplyClick,
  institution,
}: MegaMenuOverlayProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter(isElementVisible);
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const feedbackUrl = institution.aicteFeedbackUrl || 'https://www.aicte-india.org/feedback/';
  const helpline = institution.antiRaggingHelpline || '1800-180-5522';

  return (
    <div
      className="fixed inset-0 z-50 flex items-stretch justify-center bg-slate-950/70 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        id="mega-menu-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation menu"
        className="relative flex h-full w-full max-w-6xl flex-col overflow-y-auto bg-white shadow-2xl lg:my-6 lg:h-auto lg:max-h-[calc(100vh-3rem)] lg:flex-row lg:rounded-2xl"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-jain-navy/80 text-white shadow-sm transition-colors hover:bg-jain-royal lg:border-slate-200 lg:bg-white lg:text-slate-700 lg:hover:bg-jain-ice lg:hover:text-jain-navy cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Left Panel: Quick-Access Icon Tile Grid (Compliance & Portals) */}
        <div className="flex flex-col justify-between bg-gradient-to-br from-jain-navy via-jain-royal to-jain-blue p-6 text-white sm:p-8 lg:w-5/12">
          <div>
            <div className="pr-12 lg:pr-0">
              <p className="text-xs font-semibold uppercase tracking-widest text-jain-cta">
                Quick Access & Portals
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-white">
                {institution.name}
              </h2>
            </div>

            <p className="mt-2 text-xs text-blue-100">
              {institution.affiliation} · {institution.recognition}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <Link
                href="/mandatory-disclosure"
                onClick={onClose}
                className="group flex flex-col gap-2 rounded-xl border border-white/15 bg-white/10 p-4 transition-colors hover:bg-white/20"
              >
                <FileCheck2 className="h-5 w-5 text-jain-cta" aria-hidden="true" />
                <span className="text-sm font-semibold text-white">Mandatory Disclosure</span>
                <span className="text-[11px] text-blue-100">AICTE Annexure-18</span>
              </Link>

              <Link
                href="/grievance"
                onClick={onClose}
                className="group flex flex-col gap-2 rounded-xl border border-white/15 bg-white/10 p-4 transition-colors hover:bg-white/20"
              >
                <MessageSquareWarning className="h-5 w-5 text-jain-cta" aria-hidden="true" />
                <span className="text-sm font-semibold text-white">Online Grievance</span>
                <span className="text-[11px] text-blue-100">Submit & Track SGRC</span>
              </Link>

              <Link
                href="/committees"
                onClick={onClose}
                className="group flex flex-col gap-2 rounded-xl border border-white/15 bg-white/10 p-4 transition-colors hover:bg-white/20"
              >
                <ShieldCheck className="h-5 w-5 text-jain-cta" aria-hidden="true" />
                <span className="text-sm font-semibold text-white">Statutory Committees</span>
                <span className="text-[11px] text-blue-100">Anti-Ragging, ICC, IQAC</span>
              </Link>

              <a
                href={feedbackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-2 rounded-xl border border-white/15 bg-white/10 p-4 transition-colors hover:bg-white/20"
              >
                <ExternalLink className="h-5 w-5 text-jain-cta" aria-hidden="true" />
                <span className="text-sm font-semibold text-white">AICTE Feedback</span>
                <span className="text-[11px] text-blue-100">Official AICTE Portal</span>
              </a>

              {onApplyClick ? (
                <button
                  type="button"
                  onClick={onApplyClick}
                  className="group flex flex-col gap-2 rounded-xl border border-jain-cta/50 bg-jain-cta/15 p-4 text-left transition-colors hover:bg-jain-cta/25 cursor-pointer"
                >
                  <Sparkles className="h-5 w-5 text-jain-cta" aria-hidden="true" />
                  <span className="text-sm font-semibold text-white">Apply for BBA</span>
                  <span className="text-[11px] text-amber-100">Quick Admissions Enquiry</span>
                </button>
              ) : (
                <Link
                  href="/admissions"
                  onClick={onClose}
                  className="group flex flex-col gap-2 rounded-xl border border-jain-cta/50 bg-jain-cta/15 p-4 transition-colors hover:bg-jain-cta/25"
                >
                  <Sparkles className="h-5 w-5 text-jain-cta" aria-hidden="true" />
                  <span className="text-sm font-semibold text-white">Apply for BBA</span>
                  <span className="text-[11px] text-amber-100">Admissions & Fees</span>
                </Link>
              )}

              <Link
                href="/contact"
                onClick={onClose}
                className="group flex flex-col gap-2 rounded-xl border border-white/15 bg-white/10 p-4 transition-colors hover:bg-white/20"
              >
                <MapPin className="h-5 w-5 text-jain-cta" aria-hidden="true" />
                <span className="text-sm font-semibold text-white">Contact Campus</span>
                <span className="text-[11px] text-blue-100">Vidyanagar, Hubli</span>
              </Link>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-white/15 bg-black/20 p-4 text-xs text-blue-100">
            <div className="flex items-center gap-2 font-semibold text-white">
              <PhoneCall className="h-4 w-4 text-jain-cta" aria-hidden="true" />
              <span>24×7 Anti-Ragging Helpline: {helpline}</span>
            </div>
            <p className="mt-1 text-[11px] text-blue-100/90">
              Admissions Desk: {institution.admissionsPhones.join(' / ')}
            </p>
          </div>
        </div>

        {/* Right Panel: Structured Navigation Links */}
        <div className="flex flex-1 flex-col justify-between bg-white p-6 sm:p-8">
          <div>
            <div className="hidden items-center justify-between border-b border-slate-200 pb-4 pr-12 lg:flex">
              <p className="text-sm font-semibold text-jain-navy">
                Explore JAIN College, Hubli — Exclusive BBA Campus
              </p>
            </div>

            <div className="mt-2 grid gap-8 sm:grid-cols-2 lg:mt-6 lg:grid-cols-3">
              <div>
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-jain-blue">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>Academics & BBA</span>
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm">
                  <li>
                    <Link href="/about" onClick={onClose} className="text-slate-700 hover:text-jain-navy hover:underline">
                      About JAIN Hubli & JGI
                    </Link>
                  </li>
                  <li>
                    <Link href="/bba" onClick={onClose} className="text-slate-700 hover:text-jain-navy hover:underline">
                      BBA Programme Overview
                    </Link>
                  </li>
                  <li>
                    <Link href="/bba#curriculum" onClick={onClose} className="text-slate-700 hover:text-jain-navy hover:underline">
                      6-Semester Curriculum
                    </Link>
                  </li>
                  <li>
                    <Link href="/bba#veps" onClick={onClose} className="text-slate-700 hover:text-jain-navy hover:underline">
                      Value Enhancement Programmes
                    </Link>
                  </li>
                  <li>
                    <Link href="/faculty" onClick={onClose} className="text-slate-700 hover:text-jain-navy hover:underline">
                      Faculty Directory
                    </Link>
                  </li>
                  <li>
                    <Link href="/admissions" onClick={onClose} className="text-slate-700 hover:text-jain-navy hover:underline">
                      Admissions & Fee Structure
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-jain-blue">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  <span>Campus & Careers</span>
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm">
                  <li>
                    <Link href="/placements" onClick={onClose} className="text-slate-700 hover:text-jain-navy hover:underline">
                      Placements & Recruiters
                    </Link>
                  </li>
                  <li>
                    <Link href="/campus-life" onClick={onClose} className="text-slate-700 hover:text-jain-navy hover:underline">
                      Campus Life & Events
                    </Link>
                  </li>
                  <li>
                    <Link href="/campus-life#gallery" onClick={onClose} className="text-slate-700 hover:text-jain-navy hover:underline">
                      Photo Gallery
                    </Link>
                  </li>
                  <li>
                    <Link href="/#notices" onClick={onClose} className="text-slate-700 hover:text-jain-navy hover:underline">
                      Notices & Circulars
                    </Link>
                  </li>
                  <li>
                    <Link href="/campus-life#infrastructure" onClick={onClose} className="text-slate-700 hover:text-jain-navy hover:underline">
                      Infrastructure & Library
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" onClick={onClose} className="text-slate-700 hover:text-jain-navy hover:underline">
                      Contact & Directions
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-jain-blue">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>AICTE & Statutory</span>
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm">
                  <li>
                    <Link href="/mandatory-disclosure" onClick={onClose} className="text-slate-700 hover:text-jain-navy hover:underline">
                      Mandatory Disclosure
                    </Link>
                  </li>
                  <li>
                    <Link href="/mandatory-disclosure#document-vault" onClick={onClose} className="text-slate-700 hover:text-jain-navy hover:underline">
                      AICTE Approvals / EoA
                    </Link>
                  </li>
                  <li>
                    <Link href="/committees#anti-ragging" onClick={onClose} className="text-slate-700 hover:text-jain-navy hover:underline">
                      Anti-Ragging Committee
                    </Link>
                  </li>
                  <li>
                    <Link href="/committees#sgrc" onClick={onClose} className="text-slate-700 hover:text-jain-navy hover:underline">
                      SGRC & Ombudsman
                    </Link>
                  </li>
                  <li>
                    <Link href="/committees#icc" onClick={onClose} className="text-slate-700 hover:text-jain-navy hover:underline">
                      Internal Complaints (ICC)
                    </Link>
                  </li>
                  <li>
                    <Link href="/committees#sc-st-cell" onClick={onClose} className="text-slate-700 hover:text-jain-navy hover:underline">
                      SC/ST Cell
                    </Link>
                  </li>
                  <li>
                    <Link href="/committees#iqac" onClick={onClose} className="text-slate-700 hover:text-jain-navy hover:underline">
                      IQAC
                    </Link>
                  </li>
                  <li>
                    <Link href="/admissions#fees" onClick={onClose} className="text-slate-700 hover:text-jain-navy hover:underline">
                      Fee Refund Policy
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-jain-blue" aria-hidden="true" />
              <span>{institution.campusName} · {institution.visitingHours}</span>
            </span>
            <Link
              href="/admin"
              onClick={onClose}
              className="font-medium text-jain-blue hover:text-jain-navy hover:underline"
            >
              Staff CMS Portal →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
