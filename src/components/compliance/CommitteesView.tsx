'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Download,
  ExternalLink,
  FileClock,
  Mail,
  Phone,
  Scale,
  ShieldAlert,
  UserCheck,
  Users,
} from 'lucide-react';
import { publishedText } from '@/lib/published-text';
import type { CommitteeWithMembers } from '@/types/database';

export interface CommitteesViewProps {
  committees: CommitteeWithMembers[];
}

const COMMITTEE_HASH_ALIASES: Record<string, string[]> = {
  'anti-ragging': ['anti-ragging', 'antiragging'],
  sgrc: ['sgrc', 'grievance', 'ombudsman'],
  icc: ['icc', 'posh'],
  'sc-st-cell': ['sc-st-cell', 'sc-st', 'scst'],
  iqac: ['iqac'],
  counseling: ['counseling', 'counselling'],
};

function findCommitteeIndexByHash(
  committees: CommitteeWithMembers[],
  rawHash: string,
): number {
  const hash = rawHash.replace(/^#/, '').trim().toLowerCase();
  if (!hash) return -1;

  const exactIndex = committees.findIndex(
    (committee) => committee.slug.toLowerCase() === hash,
  );
  if (exactIndex !== -1) return exactIndex;

  for (const [canonicalSlug, aliases] of Object.entries(COMMITTEE_HASH_ALIASES)) {
    if (aliases.includes(hash)) {
      const aliasIndex = committees.findIndex((committee) => {
        const slug = committee.slug.toLowerCase();
        return slug === canonicalSlug || aliases.includes(slug);
      });
      if (aliasIndex !== -1) return aliasIndex;
    }
  }

  return -1;
}

export function CommitteesView({ committees }: CommitteesViewProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    function syncFromHash() {
      const idx = findCommitteeIndexByHash(committees, window.location.hash);
      if (idx !== -1) {
        setActiveIndex(idx);
      }
    }

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [committees]);

  const activeCommittee = committees[activeIndex] ?? committees[0];

  if (!activeCommittee) {
    return null;
  }

  const isExternalLink = (url: string) => /^https?:\/\//i.test(url);

  return (
    <div className="space-y-6">
      {/* Accessible Tab Bar */}
      <div
        role="tablist"
        aria-label="Statutory Committees and Cells"
        onKeyDown={(event) => {
          const last = committees.length - 1;
          const destinations: Partial<Record<string, number>> = {
            ArrowLeft: activeIndex === 0 ? last : activeIndex - 1,
            ArrowRight: activeIndex === last ? 0 : activeIndex + 1,
            Home: 0,
            End: last,
          };
          const next = destinations[event.key];
          if (next === undefined) return;
          event.preventDefault();
          setActiveIndex(next);
          event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
        }}
        className="flex flex-wrap gap-2 border border-jain-blue/15 bg-white p-2.5 "
      >
        {committees.map((committee, index) => {
          const isSelected = index === activeIndex;
          return (
            <button
              key={committee.id}
              id={committee.slug}
              role="tab"
              type="button"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              aria-controls={`panel-${committee.slug}`}
              onClick={() => setActiveIndex(index)}
              className={`px-4 py-2.5 text-xs font-bold transition cursor-pointer focus-visible:ring-2 focus-visible:ring-jain-cta focus-visible:ring-offset-1 sm:text-sm ${
                isSelected
                  ? 'bg-jain-navy text-white '
                  : 'text-jain-navy hover:bg-jain-ice'
              }`}
            >
              {committee.short_name || committee.name}
            </button>
          );
        })}
      </div>

      {/* Active Committee Panel */}
      <div
        id={`panel-${activeCommittee.slug}`}
        role="tabpanel"
        aria-labelledby={activeCommittee.slug}
        className="border border-jain-blue/15 bg-white p-6 sm:p-8"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 lg:flex-row lg:items-start">
          <div className="max-w-3xl">
            <h2 className="mt-1.5 font-serif text-2xl font-bold text-jain-navy sm:text-3xl">
              {activeCommittee.name}
            </h2>
            {activeCommittee.description && (
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                {activeCommittee.description}
              </p>
            )}
          </div>

          {activeCommittee.external_url && (
            <div className="shrink-0">
              {isExternalLink(activeCommittee.external_url) ? (
                <a
                  href={activeCommittee.external_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="jgi-button !py-2 !text-xs"
                >
                  <span>Visit Official Portal</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href={activeCommittee.external_url}
                  className="jgi-button !py-2 !text-xs"
                >
                  <span>Lodge Online Grievance</span>
                </Link>
              )}
            </div>
          )}
        </div>

        {/* Nodal Officer + Helpline / Ombudsman Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="border border-jain-blue/15 bg-jain-ice/50 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-jain-royal">
              <UserCheck className="h-4 w-4" aria-hidden="true" />
              <span>Nodal Officer / Chairperson</span>
            </div>
            <p className="mt-2 font-serif text-base font-bold text-jain-navy">
              {publishedText(activeCommittee.nodal_officer)}
            </p>
            <div className="mt-2 space-y-1 text-xs text-slate-700">
              {activeCommittee.nodal_phone && (
                <p className="flex items-center gap-1.5 font-tabular">
                  <Phone className="h-3.5 w-3.5 text-jain-blue" aria-hidden="true" />
                  <span>{activeCommittee.nodal_phone}</span>
                </p>
              )}
              {activeCommittee.nodal_email && (
                <p className="flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-jain-blue" aria-hidden="true" />
                  <a
                    href={`mailto:${activeCommittee.nodal_email}`}
                    className="underline decoration-jain-blue/40 hover:text-jain-royal"
                  >
                    {activeCommittee.nodal_email}
                  </a>
                </p>
              )}
            </div>
          </div>

          {activeCommittee.helpline && (
            <div className="border border-amber-200 bg-amber-50/70 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-900">
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                <span>Helpline &amp; Reporting</span>
              </div>
              <p className="mt-2 font-tabular text-sm font-bold text-jain-navy">
                {activeCommittee.helpline}
              </p>
              {activeCommittee.slug === 'anti-ragging' && (
                <p className="mt-1.5 text-xs text-slate-700">
                  Submit mandatory Anti-Ragging Affidavit online at{' '}
                  <a
                    href="https://www.antiragging.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-jain-royal underline"
                  >
                    antiragging.in
                  </a>
                  .
                </p>
              )}
            </div>
          )}
        </div>

        {/* Ombudsman (for SGRC) */}
        {activeCommittee.ombudsman_info && (
          <div className="mt-4 border border-jain-navy/15 bg-jain-navy p-4 text-white">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-jain-cta">
              <Scale className="h-4 w-4" aria-hidden="true" />
              <span>Ombudsman</span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-blue-100">
              {publishedText(activeCommittee.ombudsman_info)}
            </p>
          </div>
        )}

        {/* Member Roster Table */}
        <div className="mt-8">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-jain-blue" aria-hidden="true" />
            <h3 className="font-serif text-lg font-bold text-jain-navy">
              Committee Member Roster
            </h3>
          </div>

          <div className="mt-3 overflow-hidden border border-slate-200">
            <p className="border-b border-jain-border bg-jain-bone px-3 py-1.5 text-xs text-jain-muted sm:hidden">
              Swipe sideways to view full member roster.
            </p>
            <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Scrollable table">
              <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-jain-navy text-xs font-semibold uppercase tracking-wider text-white">
                    <th scope="col" className="px-4 py-3">
                      Member Name
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Role
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Designation / department
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Contact
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {activeCommittee.members.map((member) => (
                    <tr key={member.id} className="hover:bg-jain-ice/35">
                      <td className="px-4 py-3 font-semibold text-jain-navy">{publishedText(member.name)}</td>
                      <td className="px-4 py-3 text-slate-700">{member.role}</td>
                      <td className="px-4 py-3 text-slate-600">{publishedText(member.designation, '—')}</td>
                      <td className="px-4 py-3 font-tabular text-xs text-slate-600">
                        {member.phone || member.email ? (
                          <div className="space-y-0.5">
                            {member.phone && <p>{member.phone}</p>}
                            {member.email && <p>{member.email}</p>}
                          </div>
                        ) : (
                          <span className="text-jain-muted">Via Campus Office</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Linked Committee PDFs */}
        <div className="mt-8 border-t border-slate-100 pt-6">
          <h3 className="font-serif text-lg font-bold text-jain-navy">
            Official Constitution Orders &amp; Minutes
          </h3>
          {activeCommittee.documents.length === 0 ? (
            <p className="mt-2 text-xs text-slate-500">
              No documents attached to this committee yet.
            </p>
          ) : (
            <ul className="mt-3 space-y-3">
              {activeCommittee.documents.map((doc) => {
                const isPublished = doc.status === 'published' && Boolean(doc.file_url);
                return (
                  <li
                    key={doc.id}
                    className="flex flex-col justify-between gap-3 border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-sm font-semibold text-jain-navy">{doc.title}</p>
                      <p className="mt-0.5 text-xs text-slate-600">
                        AY {doc.academic_year}
                        {publishedText(doc.notes, '') ? ` · ${publishedText(doc.notes, '')}` : ''}
                      </p>
                    </div>

                    {isPublished && doc.file_url ? (
                      <a
                        href={doc.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 bg-jain-navy px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-jain-royal focus-visible:ring-2 focus-visible:ring-jain-cta"
                      >
                        <Download className="h-3.5 w-3.5 text-jain-cta" aria-hidden="true" />
                        <span>Download PDF</span>
                      </a>
                    ) : (
                      <span className="inline-flex shrink-0 items-center gap-1.5 border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900">
                        <FileClock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Awaiting publication</span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
