import { describe, expect, it } from 'vitest';
import { COMMITTEES_2026_27 } from '@/data/committees-2026-27';
import { SEED_DATA } from '@/data/seed';
import { withCurrentCommittees } from '@/lib/college-content';

const iqac = SEED_DATA.committees.find(({ slug }) => slug === 'iqac')!;
const icc = COMMITTEES_2026_27.find(({ slug }) => slug === 'icc')!;

describe('2026-27 committees', () => {
  it('holds every member from the signed lists', () => {
    expect(Object.fromEntries(COMMITTEES_2026_27.map(({ slug, members }) => [slug, members.length]))).toEqual({
      'anti-ragging': 7, sgrc: 5, icc: 6, 'sc-st-cell': 7, counseling: 5, 'student-counselor': 1, nss: 7, uba: 8,
    });
    const ids = SEED_DATA.committees.flatMap(({ members }) => members.map(({ id }) => id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('never publishes student contact details', () => {
    const students = COMMITTEES_2026_27.flatMap(({ members }) => members).filter(({ role }) => /student member/i.test(role));
    expect(students).toHaveLength(16);
    expect(students.every(({ phone, email }) => phone === null && email === null)).toBe(true);
  });

  it('replaces placeholder rows, adds new committees and keeps rows staff completed', () => {
    const placeholder = { ...icc, id: 'stored-icc', members: [{ ...icc.members[0], name: 'Not published' }] };
    const result = withCurrentCommittees([placeholder, iqac]);
    expect(result.map(({ slug }) => slug)).toEqual(['icc', 'iqac', 'counseling', 'student-counselor', 'nss', 'uba']);
    expect(result[0]).toMatchObject({ id: 'stored-icc', members: icc.members });

    const edited = { ...icc, members: [{ ...icc.members[0], name: 'Entered by staff' }] };
    expect(withCurrentCommittees([edited])[0]).toBe(edited);
  });
});
