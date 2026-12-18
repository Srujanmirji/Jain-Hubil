import type { DisclosureSection } from '@/types/database';

export const annexureTopics = [
  'Institution name and address',
  'Trust, society or company and trustees',
  'Vice Chancellor, Principal or Director contact details',
  'Affiliating university',
  'Governance',
  'Programmes',
  'Faculty',
  'Leadership and faculty profiles',
  'Fees',
  'Admission',
  'Admission procedure',
  'Admission criteria and weightages',
  'List of applicants',
  'Management and vacant-seat admission results',
  'Infrastructure and other resources',
  'Student enrolment and placements over the last three years',
  'Research projects and consultancy',
  'Industry memoranda of understanding',
] as const;

export const annexureLinks: Partial<Record<number, { href: string; label: string }[]>> = {
  2: [{ href: '/about#overview-heading', label: 'About JAIN College' }],
  3: [{ href: '/about#leadership-heading', label: 'College leadership' }],
  4: [{ href: '#document-vault', label: 'Affiliation documents' }],
  5: [{ href: '/about#governance', label: 'Governance chart' }, { href: '/committees', label: 'Statutory committees' }, { href: '/grievance', label: 'Online grievance portal' }],
  6: [{ href: '/bba', label: 'BBA programme' }],
  7: [{ href: '/faculty', label: 'Faculty directory' }],
  8: [{ href: '/about#leadership-heading', label: 'Leadership profiles' }, { href: '/faculty', label: 'Faculty profiles' }],
  9: [{ href: '/admissions#fees', label: 'Fees and refunds' }],
  10: [{ href: '/admissions#eligibility-heading', label: 'Admission eligibility' }],
  11: [{ href: '/admissions#timeline-heading', label: 'Application steps' }],
  12: [{ href: '/admissions', label: 'Admissions information' }],
  15: [{ href: '/campus-life#infrastructure', label: 'Campus facilities' }],
  16: [{ href: '/placements#placement-records', label: 'Placement records' }],
};

export function annexureRecords(sections: DisclosureSection[]) {
  // Older CMS entries used an institutional list with different section numbers.
  const legacy = sections.some((section) =>
    section.sectionNumber === 13 && /infrastructure/i.test(section.title) ||
    section.sectionNumber === 17 && /LoA|EoA/i.test(section.title));
  const legacyMapping: Record<number, number[]> = {
    1: [1], 2: [2], 3: [3], 4: [4], 5: [5, 15], 6: [6], 7: [7],
    8: [8], 9: [9], 10: [10], 11: [], 12: [11], 13: [12], 14: [],
    15: [13], 16: [14], 17: [], 18: [],
  };
  return annexureTopics.map((title, index) => {
    const number = index + 1;
    const sourceNumbers = legacy ? legacyMapping[number] : [number];
    return { number, title, records: sections.filter(({ sectionNumber }) => sourceNumbers.includes(sectionNumber)) };
  });
}
