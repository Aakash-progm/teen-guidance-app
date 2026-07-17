export type UserRole = 'teen' | 'parent';

export type AgeBand = '10-12' | '13-15' | '16-17' | '18+';

export type LinkStatus = 'pending' | 'active' | 'revoked';

export type TopicPillar =
  | 'mental-health'
  | 'body-changes'
  | 'friendships'
  | 'school-stress'
  | 'identity'
  | 'family-conflict'
  | 'digital-safety'
  | 'substances'
  | 'consent-relationships'
  | 'future-planning';

export interface Profile {
  id: string;
  email: string;
  role: UserRole;
  displayName: string;
  onboardingComplete: boolean;
  createdAt: string;
}

export interface TeenProfile {
  userId: string;
  ageBand: AgeBand;
  birthYear?: number;
  requiresParentLink: boolean;
}

export interface ParentProfile {
  userId: string;
}

export interface ParentTeenLink {
  id: string;
  parentUserId: string;
  teenUserId: string;
  status: LinkStatus;
  inviteCode?: string;
  linkedAt?: string;
  createdAt: string;
}

export interface ContentArticle {
  id: string;
  slug: string;
  title: string;
  summary: string;
  body: string;
  topic: TopicPillar;
  ageBands: AgeBand[];
  audience: UserRole | 'both';
  reviewedBy: string;
  reviewedAt: string;
  readingMinutes: number;
  isMentalHealth: boolean;
}

export interface PathStep {
  id: string;
  order: number;
  title: string;
  body: string;
  reflectionPrompt: string;
  readingMinutes: number;
}

export interface LearningPath {
  id: string;
  slug: string;
  title: string;
  description: string;
  topic: TopicPillar;
  ageBands: AgeBand[];
  steps: PathStep[];
  reviewedBy: string;
  reviewedAt: string;
}

export interface PathProgress {
  id: string;
  teenUserId: string;
  pathId: string;
  stepIndex: number;
  completed: boolean;
  sharedWithParent: boolean;
  updatedAt: string;
}

export interface ConversationStarter {
  id: string;
  topic: TopicPillar;
  prompt: string;
  ageBands: AgeBand[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  citations?: string[];
}

export interface ChatResponse {
  message: ChatMessage;
  crisisDetected: boolean;
  flagged: boolean;
}

export interface CrisisResource {
  id: string;
  name: string;
  description: string;
  phone?: string;
  text?: string;
  url?: string;
}

export interface InviteCode {
  code: string;
  parentUserId: string;
  expiresAt: string;
}
