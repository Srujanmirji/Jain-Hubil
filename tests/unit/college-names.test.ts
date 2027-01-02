import { describe, expect, it } from 'vitest';
import { SEED_DATA } from '@/data/seed';
import { updatePublicContent, updatedExperience, updateSiteSettings, withoutBrackets } from '@/lib/college-content';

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

  it('replaces the previous default overview but keeps staff edits', () => {
    const settings = structuredClone(SEED_DATA.siteSettings);
    settings.about_content.overview =
      'JAIN College, Hubli offers a three-year BBA in Hubli. The college is part of the Jain Group of Institutions and is affiliated to Karnataka University, Dharwad.';
    expect(updateSiteSettings(settings).about_content.overview).toBe(SEED_DATA.siteSettings.about_content.overview);
    settings.about_content.overview = 'Written by staff.';
    expect(updateSiteSettings(settings).about_content.overview).toBe('Written by staff.');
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
      'Dr. Maya Kulhalli (Principal and Director)',
    ]);
  });

  it('updates the old stored years for Dr. Maya Kulhalli only', () => {
    expect(updatedExperience('Dr. Maya Kulhalli', 17)).toBe(23);
    expect(updatedExperience('Dr. Maya Kulhalli', 24)).toBe(24);
    expect(updatedExperience('Dr. Tanuja B', 17)).toBe(17);
  });
});
