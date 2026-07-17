import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { Profile, TeenProfile } from '@adolescence-guide/shared';
import * as api from './api';

interface AuthContextValue {
  loading: boolean;
  session: { userId: string; email: string } | null;
  profile: Profile | null;
  teenProfile: TeenProfile | null;
  refresh: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<{ userId: string; email: string } | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [teenProfile, setTeenProfile] = useState<TeenProfile | null>(null);

  const refresh = async () => {
    const current = await api.getSession();
    setSession(current);
    if (!current) {
      setProfile(null);
      setTeenProfile(null);
      return;
    }
    const nextProfile = await api.fetchProfile(current.userId);
    setProfile(nextProfile);
    if (nextProfile?.role === 'teen') {
      setTeenProfile(await api.fetchTeenProfile(current.userId));
    } else {
      setTeenProfile(null);
    }
  };

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      loading,
      session,
      profile,
      teenProfile,
      refresh,
      signIn: async (email, password) => {
        await api.signIn(email, password);
        await refresh();
      },
      signUp: async (email, password) => {
        await api.signUp(email, password);
        await refresh();
      },
      signOut: async () => {
        await api.signOut();
        setSession(null);
        setProfile(null);
        setTeenProfile(null);
      },
    }),
    [loading, session, profile, teenProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
