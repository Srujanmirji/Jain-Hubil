import type { FacultyMember } from '@/types/database';

export function formatFacultyExperience(member: FacultyMember): string {
  const corporate = member.corporate_experience_years;
  const academic = member.academic_experience_years;
  if (corporate == null && academic == null) {
    return member.experience_years == null
      ? 'Experience not published'
      : `${member.experience_years} years total (breakdown not published)`;
  }
  const years = (value: number) => `${value} ${value === 1 ? 'year' : 'years'}`;
  return [
    corporate == null ? 'Corporate experience not published' : `${years(corporate)} corporate`,
    academic == null ? 'Academic experience not published' : `${years(academic)} academic`,
  ].join(' and ');
}
