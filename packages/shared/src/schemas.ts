import { z } from 'zod';

export const ageBandSchema = z.enum(['10-12', '13-15', '16-17', '18+']);
export const userRoleSchema = z.enum(['teen', 'parent']);
export const linkStatusSchema = z.enum(['pending', 'active', 'revoked']);

export const topicPillarSchema = z.enum([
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
]);

export const teenOnboardingSchema = z.object({
  displayName: z.string().min(1).max(40),
  ageBand: ageBandSchema,
  birthYear: z.number().int().min(2000).max(new Date().getFullYear()).optional(),
});

export const parentOnboardingSchema = z.object({
  displayName: z.string().min(1).max(40),
});

export const chatRequestSchema = z.object({
  message: z.string().min(1).max(2000),
  ageBand: ageBandSchema,
  sessionId: z.string().uuid().optional(),
});

export const pathProgressUpdateSchema = z.object({
  pathId: z.string(),
  stepIndex: z.number().int().min(0),
  completed: z.boolean(),
  sharedWithParent: z.boolean().optional(),
});

export const inviteAcceptSchema = z.object({
  code: z.string().length(6),
});
