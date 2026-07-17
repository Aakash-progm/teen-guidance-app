import type { CrisisResource } from './types';

export const CRISIS_KEYWORDS = [
  'suicide',
  'suicidal',
  'kill myself',
  'end my life',
  'self harm',
  'self-harm',
  'hurt myself',
  'want to die',
  'no reason to live',
];

export const CRISIS_RESOURCES: CrisisResource[] = [
  {
    id: '988',
    name: '988 Suicide & Crisis Lifeline',
    description: 'Free, confidential support 24/7 for people in distress.',
    phone: '988',
    url: 'https://988lifeline.org',
  },
  {
    id: 'crisis-text',
    name: 'Crisis Text Line',
    description: 'Text HOME to 741741 to connect with a trained crisis counselor.',
    text: 'Text HOME to 741741',
    url: 'https://www.crisistextline.org',
  },
  {
    id: 'trevor',
    name: 'The Trevor Project',
    description: 'Support for LGBTQ+ young people. Call, text, or chat 24/7.',
    phone: '1-866-488-7386',
    url: 'https://www.thetrevorproject.org',
  },
];

export const TOPIC_PILLARS = [
  'mental-health',
  'body-changes',
  'friendships',
  'school-stress',
  'identity',
  'family-conflict',
  'digital-safety',
  'substances',
  'consent-relationships',
  'future-planning',
] as const;

export const MENTAL_HEALTH_DISCLAIMER =
  'This content is for educational purposes only and is not a substitute for professional medical or mental health care. If you are in crisis, please use the crisis resources in the app or contact a trusted adult.';

export const CONTENT_ADVISORS = [
  {
    name: 'Dr. Maya Chen',
    title: 'Adolescent Psychologist (Content Advisor)',
    note: 'Placeholder advisor profile — replace with real reviewed credentials before public launch.',
  },
  {
    name: 'Jordan Rivera, LCSW',
    title: 'School Social Worker (Content Advisor)',
    note: 'Placeholder advisor profile — replace with real reviewed credentials before public launch.',
  },
];
