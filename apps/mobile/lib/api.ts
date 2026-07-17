import type {
  AgeBand,
  ChatMessage,
  ParentTeenLink,
  PathProgress,
  Profile,
  TeenProfile,
  UserRole,
} from '@adolescence-guide/shared';
import { supabase, useLocalStorage } from './supabase';
import * as local from './local-storage';

export { useLocalStorage };

export async function signIn(email: string, password: string) {
  if (useLocalStorage) return local.signInLocal(email, password);
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return { userId: data.user!.id, email: data.user!.email! };
}

export async function signUp(email: string, password: string) {
  if (useLocalStorage) return local.signUpLocal(email, password);
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;
  return { userId: data.user!.id, email: data.user!.email! };
}

export async function signOut() {
  if (useLocalStorage) return local.signOutLocal();
  await supabase.auth.signOut();
}

export async function getSession() {
  if (useLocalStorage) return local.getLocalSession();
  const { data } = await supabase.auth.getSession();
  if (!data.session?.user) return null;
  return { userId: data.session.user.id, email: data.session.user.email! };
}

export async function fetchProfile(userId: string): Promise<Profile | null> {
  if (useLocalStorage) return local.getProfile(userId);
  const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle();
  if (error) throw error;
  if (!data) return null;
  return {
    id: data.id,
    email: data.email,
    role: data.role,
    displayName: data.display_name,
    onboardingComplete: data.onboarding_complete,
    createdAt: data.created_at,
  };
}

export async function fetchTeenProfile(userId: string): Promise<TeenProfile | null> {
  if (useLocalStorage) return local.getTeenProfile(userId);
  const { data, error } = await supabase
    .from('teen_profiles')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;
  return {
    userId: data.user_id,
    ageBand: data.age_band,
    birthYear: data.birth_year,
    requiresParentLink: data.requires_parent_link,
  };
}

export async function saveTeenOnboarding(input: {
  userId: string;
  email: string;
  displayName: string;
  ageBand: AgeBand;
  birthYear?: number;
}) {
  if (useLocalStorage) return local.completeTeenOnboarding(input);
  await supabase.from('profiles').upsert({
    id: input.userId,
    email: input.email,
    role: 'teen',
    display_name: input.displayName,
    onboarding_complete: true,
  });
  await supabase.from('teen_profiles').upsert({
    user_id: input.userId,
    age_band: input.ageBand,
    birth_year: input.birthYear,
    requires_parent_link: input.ageBand === '10-12',
  });
  return fetchProfile(input.userId);
}

export async function saveParentOnboarding(input: {
  userId: string;
  email: string;
  displayName: string;
}) {
  if (useLocalStorage) return local.completeParentOnboarding(input);
  await supabase.from('profiles').upsert({
    id: input.userId,
    email: input.email,
    role: 'parent',
    display_name: input.displayName,
    onboarding_complete: true,
  });
  await supabase.from('parent_profiles').upsert({ user_id: input.userId });
  return fetchProfile(input.userId);
}

export async function createInvite(parentUserId: string): Promise<ParentTeenLink> {
  if (useLocalStorage) return local.createInviteLink(parentUserId);
  const code = Math.random().toString(36).substring(2, 8).toUpperCase();
  const { data, error } = await supabase
    .from('parent_teen_links')
    .insert({ parent_user_id: parentUserId, invite_code: code })
    .select('*')
    .single();
  if (error) throw error;
  return mapLink(data);
}

export async function acceptInvite(teenUserId: string, code: string): Promise<ParentTeenLink> {
  if (useLocalStorage) return local.acceptInviteCode(teenUserId, code);
  const { data, error } = await supabase
    .from('parent_teen_links')
    .update({ teen_user_id: teenUserId, status: 'active', linked_at: new Date().toISOString() })
    .eq('invite_code', code.toUpperCase())
    .eq('status', 'pending')
    .select('*')
    .single();
  if (error) throw error;
  return mapLink(data);
}

export async function getPathProgress(teenUserId: string): Promise<PathProgress[]> {
  if (useLocalStorage) return local.getProgress(teenUserId);
  const { data, error } = await supabase
    .from('path_progress')
    .select('*')
    .eq('teen_user_id', teenUserId);
  if (error) throw error;
  return (data ?? []).map(mapProgress);
}

export async function updatePathProgress(
  progress: Omit<PathProgress, 'id' | 'updatedAt'>
): Promise<PathProgress> {
  if (useLocalStorage) return local.upsertProgress(progress);
  const { data, error } = await supabase
    .from('path_progress')
    .upsert({
      teen_user_id: progress.teenUserId,
      path_id: progress.pathId,
      step_index: progress.stepIndex,
      completed: progress.completed,
      shared_with_parent: progress.sharedWithParent,
    })
    .select('*')
    .single();
  if (error) throw error;
  return mapProgress(data);
}

export async function getParentLinks(parentUserId: string) {
  if (useLocalStorage) return local.getLinkedTeens(parentUserId);
  const { data, error } = await supabase
    .from('parent_teen_links')
    .select('*')
    .eq('parent_user_id', parentUserId)
    .eq('status', 'active');
  if (error) throw error;
  return (data ?? []).map(mapLink);
}

export async function getSharedProgress(parentUserId: string) {
  if (useLocalStorage) return local.getSharedProgressForParent(parentUserId);
  const links = await getParentLinks(parentUserId);
  const teenIds = links.map((l) => l.teenUserId).filter(Boolean);
  if (teenIds.length === 0) return [];
  const { data, error } = await supabase
    .from('path_progress')
    .select('*')
    .in('teen_user_id', teenIds)
    .eq('shared_with_parent', true);
  if (error) throw error;
  return (data ?? []).map(mapProgress);
}

export async function chat(input: {
  message: string;
  ageBand: AgeBand;
}): Promise<{ messages: ChatMessage[]; crisisDetected: boolean }> {
  if (useLocalStorage) return local.sendChatMessage(input);
  const { data: session } = await supabase.auth.getSession();
  const token = session.session?.access_token;
  const response = await fetch(`${process.env.EXPO_PUBLIC_SUPABASE_URL}/functions/v1/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(input),
  });
  const data = await response.json();
  if (data.crisisDetected) {
    return {
      crisisDetected: true,
      messages: [
        { id: 'user', role: 'user', content: input.message },
        data.message,
      ],
    };
  }
  return {
    crisisDetected: false,
    messages: [
      { id: 'user', role: 'user', content: input.message },
      data.message,
    ],
  };
}

function mapLink(row: Record<string, unknown>): ParentTeenLink {
  return {
    id: row.id as string,
    parentUserId: row.parent_user_id as string,
    teenUserId: (row.teen_user_id as string) ?? '',
    status: row.status as ParentTeenLink['status'],
    inviteCode: row.invite_code as string | undefined,
    linkedAt: row.linked_at as string | undefined,
    createdAt: row.created_at as string,
  };
}

function mapProgress(row: Record<string, unknown>): PathProgress {
  return {
    id: row.id as string,
    teenUserId: row.teen_user_id as string,
    pathId: row.path_id as string,
    stepIndex: row.step_index as number,
    completed: row.completed as boolean,
    sharedWithParent: row.shared_with_parent as boolean,
    updatedAt: row.updated_at as string,
  };
}

export type { Profile, TeenProfile, UserRole };
