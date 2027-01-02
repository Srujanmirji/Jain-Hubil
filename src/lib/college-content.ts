import { COMMITTEES_2026_27 } from '@/data/committees-2026-27';
import { SEED_DATA } from '@/data/seed';
import { publishedText } from '@/lib/published-text';
import type { AboutContentSettings, CommitteeWithMembers, SiteSettingsMap } from '@/types/database';

const isMaya = (name: string) => /\bMaya Kulhalli\b/i.test(name);
const isTanuja = (name: string) => /\bTanuja B\b/i.test(name);
const isDinesh = (name: string) => /\bDinesh Nilkant\b/i.test(name);

export function updateCollegeCopy(value: string): string {
  return value
    .replace(/\bJGI Group(?: \(Jain Group of Institutions\))?/gi, 'Jain Group of Institutions')
    .replace(/Centre (?:for|of) Management Studies/gi, 'Jain Group of Institutions')
    .replace(/\bKarnataka University\b/gi, 'Karnatak University')
    .replace(/\bHubli\b/g, 'Hubballi')
    .replace(/\bDirector (?:and|&) Principal\b/g, 'Principal and Director')
    .replace(/\bHUBLI\b/g, 'HUBBALLI')
    .replace(/Recognised by Govt\. of Karnataka & AICTE/gi, 'Approved by AICTE')
    .replace(/,\s*Vidyanagar\b/gi, '')
    .replace(/\bVidyanagar\s+(?:BBA\s+)?campus\b/gi, 'campus')
    .replace(/\bVidyanagar\b\s*/gi, '')
    .replace(/\b(?:Mrs|Ms)\.\s+(Maya Kulhalli|Tanuja B)\b/gi, 'Dr. $1');
}

/** "(PhD), MBA (Finance)" becomes "PhD, MBA Finance". */
export function withoutBrackets(qualification: string): string {
  return qualification.replace(/[()[\]{}]/g, '').replace(/\s+/g, ' ').trim();
}

// Disclosure rows hold a name and degrees in one value: "Dr. A ((PhD), MBA)".
function withoutDegreeBrackets(value: string): string {
  const match = /^((?:Dr|Prof|Mrs|Mr|Ms)\.[^(]*?)\s*\((.*\b(?:Ph\.?D|MPhil|MBA|MCom|MA|MEd|BEd|BBA|BE)\b.*)\)$/i.exec(value);
  return match ? `${match[1]}, ${withoutBrackets(match[2])}` : value;
}

// CMS rows predate the copy update. Preserve their custom entries and asset URLs.
export function updatePublicContent<T>(value: T): T {
  if (typeof value === 'string' && !/^(?:[a-z]+:|\/)\S*$/i.test(value)) {
    return updateCollegeCopy(value) as T;
  }
  if (Array.isArray(value)) return value.map(updatePublicContent) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [key, updatePublicContent(entry)]),
    ) as T;
  }
  return value;
}

export function updatedDesignation(name: string, designation: string): string {
  if (isMaya(name)) return 'Principal and Director';
  if (isTanuja(name)) return 'Professor';
  return designation;
}

// The stored record still has the old figure; any later staff edit is kept.
export function updatedExperience(name: string, years: number | null): number | null {
  return isMaya(name) && years === 17 ? 23 : years;
}

// The About page only: the BBA page still shows Dr. Tanuja B's introduction.
export function aboutLeadershipMessages(
  messages: AboutContentSettings['leadershipMessages'],
): AboutContentSettings['leadershipMessages'] {
  return messages.filter(({ name }) => !isTanuja(name));
}

// Stored rows still holding the previous default text get the new one; staff edits are kept.
const PREVIOUS_OVERVIEW =
  'JAIN College, Hubballi offers a three-year BBA in Hubballi. The college is part of the Jain Group of Institutions and is affiliated to Karnatak University, Dharwad.';
const PREVIOUS_LEGACY =
  'Dr. Chenraj Roychand founded the Jain Group of Institutions. Its Hubballi college offers undergraduate management education.';

export function updateSiteSettings(settings: SiteSettingsMap): SiteSettingsMap {
  const updated = updatePublicContent(settings);
  updated.institution.mapEmbedUrl = updated.institution.mapEmbedUrl?.replace(/(?:\+|%20)Vidyanagar\b/gi, '') ?? '';
  const about = updated.about_content;
  if (about.overview === PREVIOUS_OVERVIEW) about.overview = SEED_DATA.siteSettings.about_content.overview;
  if (about.jgiLegacy === PREVIOUS_LEGACY) about.jgiLegacy = '';
  const originalChart = about.orgChart;
  const previousDirector = originalChart.find((node) => isDinesh(node.holder));
  const removedTitle = previousDirector?.title;
  const originalMayaTitle = originalChart.find((node) => isMaya(node.holder))?.title;
  const originalTanujaTitle = originalChart.find((node) => isTanuja(node.holder))?.title;

  about.leadershipMessages = about.leadershipMessages
    .filter((message) => !isDinesh(message.name))
    .map((message) => ({
      ...message,
      role: updatedDesignation(message.name, message.role),
    }));
  about.orgChart = originalChart
    .filter((node) => !isDinesh(node.holder))
    .map((node) => {
      let reportsTo = node.reportsTo;
      if (reportsTo && reportsTo === removedTitle) {
        reportsTo = isMaya(node.holder) ? previousDirector?.reportsTo : 'Principal and Director';
      } else if (reportsTo && (reportsTo === originalMayaTitle || reportsTo === originalTanujaTitle)) {
        reportsTo = 'Principal and Director';
      }
      return { ...node, title: updatedDesignation(node.holder, node.title), reportsTo };
    });
  updated.disclosure_meta.sections = updated.disclosure_meta.sections.map((section) => ({
    ...section,
    details: section.details
      .filter((detail) => !isDinesh(detail.value))
      .map((detail) => ({
        ...detail,
        label: updatedDesignation(detail.value, detail.label),
        value: withoutDegreeBrackets(detail.value).replace('Dr. Maya Kulhalli — 17+ Years', 'Dr. Maya Kulhalli — 23+ Years'),
      })),
  }));
  return updated;
}

const COMMITTEES_ALREADY_STORED = ['anti-ragging', 'sgrc', 'icc', 'sc-st-cell'];

/**
 * Uses the signed 2026-27 list while a stored committee has missing or placeholder members.
 * Once staff enter every member, the stored committee is shown instead.
 */
export function withCurrentCommittees(stored: CommitteeWithMembers[]): CommitteeWithMembers[] {
  const updated = stored.map((committee) => {
    const current = COMMITTEES_2026_27.find(({ slug }) => slug === committee.slug);
    const isComplete = committee.members.length > 0 && committee.members.every(({ name }) => publishedText(name, ''));
    return current && !isComplete
      ? { ...current, id: committee.id, sort_order: committee.sort_order, documents: committee.documents }
      : committee;
  });
  const added = COMMITTEES_2026_27.filter(
    ({ slug }) => !COMMITTEES_ALREADY_STORED.includes(slug) && !stored.some((committee) => committee.slug === slug),
  );
  return [...updated, ...added];
}
