import type { AgeBand } from './types';

export const AGE_BANDS: { value: AgeBand; label: string; minAge: number; maxAge: number }[] = [
  { value: '10-12', label: '10–12', minAge: 10, maxAge: 12 },
  { value: '13-15', label: '13–15', minAge: 13, maxAge: 15 },
  { value: '16-17', label: '16–17', minAge: 16, maxAge: 17 },
  { value: '18+', label: '18+', minAge: 18, maxAge: 99 },
];

export const TOPIC_LABELS: Record<string, string> = {
  'mental-health': 'Mental health',
  'body-changes': 'Body changes',
  friendships: 'Friendships',
  'school-stress': 'School stress',
  identity: 'Identity',
  'family-conflict': 'Family conflict',
  'digital-safety': 'Digital safety',
  substances: 'Substances',
  'consent-relationships': 'Consent & relationships',
  'future-planning': 'Future planning',
};

export function ageBandFromBirthYear(birthYear: number): AgeBand {
  const age = new Date().getFullYear() - birthYear;
  if (age <= 12) return '10-12';
  if (age <= 15) return '13-15';
  if (age <= 17) return '16-17';
  return '18+';
}

export function requiresParentLink(ageBand: AgeBand): boolean {
  return ageBand === '10-12';
}

export function filterByAgeBand<T extends { ageBands: AgeBand[] }>(
  items: T[],
  ageBand: AgeBand
): T[] {
  return items.filter((item) => item.ageBands.includes(ageBand));
}

export function generateInviteCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}
