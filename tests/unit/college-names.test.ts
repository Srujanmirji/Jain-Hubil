import { describe, expect, it } from 'vitest';
import { SEED_DATA } from '@/data/seed';
import { updatePublicContent, updateSiteSettings, withoutBrackets } from '@/lib/college-content';

describe('college names and qualifications', () => {
  it('renames Hubli and Karnataka University in database text', () => {
    expect(updatePublicContent('Campus: JAIN College, Hubli, affiliated to Karnataka University, Dharwad')).toBe(
      'Campus: JAIN College, Hubballi, affiliated to Karnatak University, Dharwad',
    );
    expect(updatePublicContent('Colleges across Karnataka')).toBe('Colleges across Karnataka');
  });

  it('leaves emails, file paths and links unchanged', () => {
    for (const value of ['jaincollegehubli@gmail.com', '/documents/Hubli.pdf', 'https://maps.example/?q=Hubli']) {
      expect(updatePublicContent(value)).toBe(value);
    }
  });

  it('removes every bracket from qualifications', () => {
    expect(withoutBrackets('(PhD), MCom, MBA (Finance & Marketing)')).toBe('PhD, MCom, MBA Finance & Marketing');
    expect(SEED_DATA.faculty.filter((member) => /[()[\]]/.test(member.qualification))).toEqual([]);
  });

  it('removes degree brackets from disclosure rows but keeps role brackets', () => {
    const settings = structuredClone(SEED_DATA.siteSettings);
    settings.disclosure_meta.sections[0].details = [
      { label: 'Professor', value: 'Dr. Tanuja B ((PhD), MCom, MBA)' },
      { label: 'Chairperson', value: 'Dr. Maya Kulhalli (Director and Principal)' },
    ];
    expect(updateSiteSettings(settings).disclosure_meta.sections[0].details.map(({ value }) => value)).toEqual([
      'Dr. Tanuja B, PhD, MCom, MBA',
      'Dr. Maya Kulhalli (Director and Principal)',
    ]);
  });
});
