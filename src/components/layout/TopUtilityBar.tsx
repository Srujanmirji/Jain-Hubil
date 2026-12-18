'use client';

import Link from 'next/link';
import { ExternalLink, FileCheck2, MessageSquareWarning, PhoneCall, Sparkles } from 'lucide-react';
import type { InstitutionSettings } from '@/types/database';

export interface TopUtilityBarProps {
  institution: InstitutionSettings;
  onApplyClick?: () => void;
}

export function TopUtilityBar({ institution, onApplyClick }: TopUtilityBarProps) {
  const helplineDisplay = institution.antiRaggingHelpline || '1800-180-5522';
  const helplineDigits = helplineDisplay.replace(/[^0-9+]/g, '') || '18001805522';
  const feedbackUrl = institution.aicteFeedbackUrl || 'https://www.aicte-india.org/feedback/';

  return (
    <div
      role="region"
      aria-label="Statutory and quick admissions bar"
      className="bg-jain-navy text-white border-b border-white/10"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-2 text-xs sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <Link
            href="/mandatory-disclosure"
            className="inline-flex items-center gap-1.5 font-medium text-blue-100 transition-colors hover:text-jain-cta whitespace-nowrap"
          >
            <FileCheck2 className="h-3.5 w-3.5 shrink-0 text-jain-cta" aria-hidden="true" />
            <span>AICTE Mandatory Disclosure</span>
          </Link>

          <span className="hidden text-white/25 sm:inline" aria-hidden="true">
            |
          </span>

          <Link
            href="/grievance"
            className="inline-flex items-center gap-1.5 font-medium text-blue-100 transition-colors hover:text-jain-cta whitespace-nowrap"
          >
            <MessageSquareWarning className="h-3.5 w-3.5 shrink-0 text-jain-cta" aria-hidden="true" />
            <span>Online Grievance</span>
          </Link>

          <span className="hidden text-white/25 md:inline" aria-hidden="true">
            |
          </span>

          <a
            href={`tel:${helplineDigits}`}
            className="inline-flex items-center gap-1.5 font-medium text-blue-100 transition-colors hover:text-jain-cta whitespace-nowrap"
          >
            <PhoneCall className="h-3.5 w-3.5 shrink-0 text-jain-cta" aria-hidden="true" />
            <span>
              Anti-Ragging Helpline:{' '}
              <strong className="font-tabular font-semibold text-white">{helplineDisplay}</strong>
            </span>
          </a>

          <span className="hidden text-white/25 lg:inline" aria-hidden="true">
            |
          </span>

          <a
            href={feedbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-blue-100 transition-colors hover:text-jain-cta whitespace-nowrap"
          >
            <span>AICTE Feedback</span>
            <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="flex items-center">
          {onApplyClick ? (
            <button
              type="button"
              onClick={onApplyClick}
              className="inline-flex items-center gap-1.5 rounded-full bg-jain-cta px-3.5 py-1 text-xs font-bold text-jain-navy shadow-sm transition-colors hover:bg-amber-400 cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>Apply Now</span>
            </button>
          ) : (
            <Link
              href="/admissions"
              className="inline-flex items-center gap-1.5 rounded-full bg-jain-cta px-3.5 py-1 text-xs font-bold text-jain-navy shadow-sm transition-colors hover:bg-amber-400 whitespace-nowrap"
            >
              <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>Apply Now</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
