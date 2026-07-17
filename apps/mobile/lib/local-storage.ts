import AsyncStorage from '@react-native-async-storage/async-storage';
import type {
  AgeBand,
  ChatMessage,
  ParentTeenLink,
  PathProgress,
  Profile,
  TeenProfile,
  UserRole,
} from '@adolescence-guide/shared';
import { generateInviteCode, requiresParentLink } from '@adolescence-guide/shared';

const KEYS = {
  session: '@ag/session',
  profile: '@ag/profile',
  teenProfile: '@ag/teenProfile',
  parentProfile: '@ag/parentProfile',
  links: '@ag/links',
  progress: '@ag/progress',
  chatSessions: '@ag/chatSessions',
};

async function readJson<T>(key: string, fallback: T): Promise<T> {
  const raw = await AsyncStorage.getItem(key);
  if (!raw) return fallback;
  return JSON.parse(raw) as T;
}

async function writeJson<T>(key: string, value: T) {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export interface LocalSession {
  userId: string;
  email: string;
}

export async function getLocalSession(): Promise<LocalSession | null> {
  return readJson<LocalSession | null>(KEYS.session, null);
}

export async function signInLocal(email: string, password: string): Promise<LocalSession> {
  const session: LocalSession = {
    userId: `user-${email.toLowerCase().replace(/[^a-z0-9]/g, '-')}`,
    email: email.toLowerCase(),
  };
  await writeJson(KEYS.session, session);
  return session;
}

export async function signUpLocal(email: string, _password: string): Promise<LocalSession> {
  return signInLocal(email, _password);
}

export async function signOutLocal() {
  await AsyncStorage.multiRemove(Object.values(KEYS));
}

export async function getProfile(userId: string): Promise<Profile | null> {
  const profile = await readJson<Profile | null>(KEYS.profile, null);
  return profile?.id === userId ? profile : null;
}

export async function saveProfile(profile: Profile) {
  await writeJson(KEYS.profile, profile);
}

export async function getTeenProfile(userId: string): Promise<TeenProfile | null> {
  const teen = await readJson<TeenProfile | null>(KEYS.teenProfile, null);
  return teen?.userId === userId ? teen : null;
}

export async function saveTeenProfile(teen: TeenProfile) {
  await writeJson(KEYS.teenProfile, teen);
}

export async function saveParentProfile(userId: string) {
  await writeJson(KEYS.parentProfile, { userId });
}

export async function completeTeenOnboarding(input: {
  userId: string;
  email: string;
  displayName: string;
  ageBand: AgeBand;
  birthYear?: number;
}) {
  const profile: Profile = {
    id: input.userId,
    email: input.email,
    role: 'teen',
    displayName: input.displayName,
    onboardingComplete: true,
    createdAt: new Date().toISOString(),
  };
  const teen: TeenProfile = {
    userId: input.userId,
    ageBand: input.ageBand,
    birthYear: input.birthYear,
    requiresParentLink: requiresParentLink(input.ageBand),
  };
  await saveProfile(profile);
  await saveTeenProfile(teen);
  return { profile, teen };
}

export async function completeParentOnboarding(input: {
  userId: string;
  email: string;
  displayName: string;
}) {
  const profile: Profile = {
    id: input.userId,
    email: input.email,
    role: 'parent',
    displayName: input.displayName,
    onboardingComplete: true,
    createdAt: new Date().toISOString(),
  };
  await saveProfile(profile);
  await saveParentProfile(input.userId);
  return profile;
}

export async function getLinks(): Promise<ParentTeenLink[]> {
  return readJson<ParentTeenLink[]>(KEYS.links, []);
}

export async function createInviteLink(parentUserId: string): Promise<ParentTeenLink> {
  const links = await getLinks();
  const link: ParentTeenLink = {
    id: `link-${Date.now()}`,
    parentUserId,
    teenUserId: '',
    status: 'pending',
    inviteCode: generateInviteCode(),
    createdAt: new Date().toISOString(),
  };
  links.push(link);
  await writeJson(KEYS.links, links);
  return link;
}

export async function acceptInviteCode(teenUserId: string, code: string): Promise<ParentTeenLink> {
  const links = await getLinks();
  const link = links.find((l) => l.inviteCode === code.toUpperCase() && l.status === 'pending');
  if (!link) throw new Error('Invalid or expired invite code');
  link.teenUserId = teenUserId;
  link.status = 'active';
  link.linkedAt = new Date().toISOString();
  await writeJson(KEYS.links, links);
  return link;
}

export async function getProgress(teenUserId: string): Promise<PathProgress[]> {
  const all = await readJson<PathProgress[]>(KEYS.progress, []);
  return all.filter((p) => p.teenUserId === teenUserId);
}

export async function upsertProgress(progress: Omit<PathProgress, 'id' | 'updatedAt'>) {
  const all = await readJson<PathProgress[]>(KEYS.progress, []);
  const existing = all.find(
    (p) => p.teenUserId === progress.teenUserId && p.pathId === progress.pathId
  );
  const record: PathProgress = {
    id: existing?.id ?? `progress-${Date.now()}`,
    ...progress,
    updatedAt: new Date().toISOString(),
  };
  const next = existing
    ? all.map((p) => (p.id === existing.id ? record : p))
    : [...all, record];
  await writeJson(KEYS.progress, next);
  return record;
}

export async function getSharedProgressForParent(parentUserId: string): Promise<
  Array<PathProgress & { teenDisplayName: string }>
> {
  const links = await getLinks();
  const activeTeenIds = links
    .filter((l) => l.parentUserId === parentUserId && l.status === 'active' && l.teenUserId)
    .map((l) => l.teenUserId);
  const profile = await readJson<Profile | null>(KEYS.profile, null);
  const all = await readJson<PathProgress[]>(KEYS.progress, []);
  return all
    .filter((p) => activeTeenIds.includes(p.teenUserId) && p.sharedWithParent)
    .map((p) => ({
      ...p,
      teenDisplayName: profile?.role === 'teen' ? profile.displayName : 'Your teen',
    }));
}

export async function sendChatMessage(input: {
  message: string;
  ageBand: AgeBand;
}): Promise<{ messages: ChatMessage[]; crisisDetected: boolean }> {
  const userMessage: ChatMessage = {
    id: `msg-${Date.now()}`,
    role: 'user',
    content: input.message,
  };

  const { CRISIS_KEYWORDS } = await import('@adolescence-guide/shared');
  const crisisDetected = CRISIS_KEYWORDS.some((k) =>
    input.message.toLowerCase().includes(k)
  );

  const assistantMessage: ChatMessage = crisisDetected
    ? {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content:
          'It sounds like you may be going through something really difficult. You deserve support from a real person right now. Please open Crisis Resources in the app or talk to a trusted adult immediately.',
      }
    : {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content:
          'Thanks for sharing. Big feelings during adolescence are normal, even when they are confusing. Try naming what you feel, take a few slow breaths, and consider talking with someone you trust. Explore our Understanding emotions path for more guidance.',
        citations: ['Understanding emotions'],
      };

  return { messages: [userMessage, assistantMessage], crisisDetected };
}

export async function getLinkedTeens(parentUserId: string) {
  const links = await getLinks();
  return links.filter(
    (l) => l.parentUserId === parentUserId && l.status === 'active' && l.teenUserId
  );
}

export function getRoleFromProfile(profile: Profile | null): UserRole | null {
  return profile?.role ?? null;
}
