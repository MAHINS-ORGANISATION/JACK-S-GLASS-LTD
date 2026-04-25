import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { STORAGE_KEYS } from '@/lib/storage-keys';

export type UserProfile = {
  id: string;
  displayName: string;
  emoji: string;
  email: string;
  phone?: string;
  company?: string;
  addressLine?: string;
  notes?: string;
  updatedAt: string;
};

const ProfileContext = createContext<{
  profile: UserProfile | null;
  loading: boolean;
  saveProfile: (p: Omit<UserProfile, 'id' | 'updatedAt'> & { id?: string }) => Promise<void>;
  deleteProfile: () => Promise<void>;
  refresh: () => Promise<void>;
} | null>(null);

function randomId() {
  return `u_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
}

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEYS.profile);
      if (raw) setProfile(JSON.parse(raw) as UserProfile);
      else setProfile(null);
    } catch {
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const saveProfile = useCallback(
    async (p: Omit<UserProfile, 'id' | 'updatedAt'> & { id?: string }) => {
      const next: UserProfile = {
        id: p.id ?? profile?.id ?? randomId(),
        displayName: p.displayName.trim(),
        emoji: p.emoji || '🧑',
        email: p.email.trim(),
        phone: p.phone?.trim(),
        company: p.company?.trim(),
        addressLine: p.addressLine?.trim(),
        notes: p.notes?.trim(),
        updatedAt: new Date().toISOString(),
      };
      await AsyncStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(next));
      setProfile(next);
    },
    [profile?.id],
  );

  const deleteProfile = useCallback(async () => {
    await AsyncStorage.removeItem(STORAGE_KEYS.profile);
    setProfile(null);
  }, []);

  const value = useMemo(
    () => ({ profile, loading, saveProfile, deleteProfile, refresh }),
    [profile, loading, saveProfile, deleteProfile, refresh],
  );

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider');
  return ctx;
}
