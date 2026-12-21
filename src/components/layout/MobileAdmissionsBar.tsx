'use client';

import { ArrowRight, Phone } from 'lucide-react';
import type { InstitutionSettings } from '@/types/database';

export interface MobileAdmissionsBarProps {
  institution: InstitutionSettings;
  onApplyClick: () => void;
  hidden?: boolean;
}

export function MobileAdmissionsBar({
  institution,
  onApplyClick,
  hidden = false,
}: MobileAdmissionsBarProps) {
  if (hidden) return null;

  const primaryPhone = institution.admissionsPhones[0] || '+91 8884426235';
  const phoneHref = `tel:${primaryPhone.replace(/[^0-9+]/g, '')}`;

  return (
    <div
      role="region"
      aria-label="Quick admissions actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-jain-powder/20 bg-jain-navy/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={phoneHref}
          className="inline-flex min-h-11 items-center justify-center gap-2 border border-jain-powder/30 bg-jain-secondary px-3 text-xs font-bold tracking-wide text-white transition-colors hover:border-jain-cta hover:text-jain-cta"
        >
          <Phone className="h-4 w-4 shrink-0 text-jain-powder" aria-hidden="true" />
          <span>Call Admissions</span>
        </a>
        <button
          type="button"
          onClick={onApplyClick}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 bg-jain-cta px-3 text-xs font-extrabold tracking-wide text-jain-navy transition-colors hover:bg-jain-cta-hover active:bg-jain-cta-active"
        >
          <span>Enquire Now</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
