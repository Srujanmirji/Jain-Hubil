import { describe, expect, it } from 'vitest';
import { BBA_SECTIONS } from '@/components/layout/navigation';
import { KUD_BBA_SEMESTERS, KUD_CREDIT_TABLE, withCurrentSemesters } from '@/data/kud-bba-curriculum';
import { readFileSync } from 'node:fs';

describe('KUD BBA curriculum', () => {
  it('adds up to the credits the university publishes', () => {
    KUD_BBA_SEMESTERS.forEach(({ credits, subjects }, i) => {
      expect(subjects.reduce((total, subject) => total + (subject.credits ?? 0), 0)).toBe(credits);
      expect(KUD_CREDIT_TABLE.reduce((total, row) => total + row.credits[i], 0)).toBe(credits);
    });
    expect(KUD_BBA_SEMESTERS.reduce((total, { credits }) => total + (credits ?? 0), 0)).toBe(146);
  });

  it('replaces placeholder semesters and keeps the ones staff entered', () => {
    const [first, second] = KUD_BBA_SEMESTERS;
    const placeholder = { ...first, id: 'stored', subjects: [{ code: 'BBA-101', name: 'Old', category: 'Core' as const }] };
    const edited = { ...second, subjects: [{ code: 'D2BBA1T1', name: 'Entered by staff', category: 'Core' as const }] };
    const result = withCurrentSemesters([placeholder, edited]);
    expect(result[0]).toEqual({ ...first, id: 'stored' });
    expect(result[1]).toBe(edited);
  });

  it('lists the menu sections in page order', () => {
    const source = ['src/app/(public)/bba/page.tsx'].map((path) => readFileSync(path, 'utf8')).join('')
      .replace('<CourseStructure />', 'id="course-structure"');
    const positions = BBA_SECTIONS.map(([, href]) => source.indexOf(`id="${href.split('#')[1]}"`));
    expect(positions.every((position) => position > 0)).toBe(true);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
  });
});
