import type { ValueEnhancementProgram } from '@/types/database';

export const CURRENT_VALUE_ENHANCEMENT_PROGRAMMES: ValueEnhancementProgram[] = [
  { id: 'vep-business-analytics', title: 'Business Analytics', focusArea: '', description: '', outcomes: [] },
  { id: 'vep-ai', title: 'AI', focusArea: '', description: '', outcomes: [] },
  { id: 'vep-advanced-excel', title: 'Advanced Excel', focusArea: '', description: '', outcomes: [] },
];

const retiredIds = [
  'vep-stock-market',
  'vep-digital-marketing',
  'vep-event-management',
  'vep-entrepreneurship',
  'vep-advertising-branding',
];

export function updateLegacyProgrammes(programmes: ValueEnhancementProgram[] = []) {
  const ids = new Set(programmes.map(({ id }) => id));
  return programmes.length === retiredIds.length && retiredIds.every((id) => ids.has(id))
    ? CURRENT_VALUE_ENHANCEMENT_PROGRAMMES
    : programmes;
}

export function validateProgrammes(programmes: ValueEnhancementProgram[]) {
  const names = programmes.map(({ title }) => title.trim().toLocaleLowerCase('en-IN'));
  if (names.some((name) => !name)) return 'Enter a name for each programme.';
  if (new Set(names).size !== names.length) return 'Give each programme a different name.';
  return null;
}
