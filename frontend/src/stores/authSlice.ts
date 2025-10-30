import { create } from 'zustand';
import type { User } from '@/types';

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
}

const loadFromStorage = (): { user: User | null; token: string | null } => {
  try {
    const raw = sessionStorage.getItem('auth');
    if (!raw) return { user: null, token: null };
    const parsed = JSON.parse(raw) as { user: User; token: string };
    return { user: parsed.user, token: parsed.token };
  } catch {
    return { user: null, token: null };
  }
};

export const useAuthStore = create<AuthState>((set) => {
  const initial = loadFromStorage();
  return {
    user: initial.user,
    token: initial.token,
    isLoading: false,
    login: (user, token) => set({ user, token }),
    logout: () => {
      sessionStorage.removeItem('auth');
      set({ user: null, token: null });
    },
    setLoading: (isLoading) => set({ isLoading }),
  };
});
