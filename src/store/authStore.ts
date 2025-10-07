import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '@/api/api';
import type { Role, LoginResponse } from '@/types';

interface AuthState {
  token: string | null;
  role: Role | null;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      role: null,
      isLoading: false,
      error: null,
      login: async (email: string, password: string) => {
        set({ isLoading: true, error: null });
        try {
          const { data } = await api.post<LoginResponse>('/auth/login', { email, password });
          localStorage.setItem('token', data.token);
          localStorage.setItem('role', data.role);
          set({ token: data.token, role: data.role, isLoading: false });
        } catch (e: any) {
          const message = e?.response?.data?.message ?? 'Login failed';
          set({ error: message, isLoading: false });
          throw e;
        }
      },
      logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        set({ token: null, role: null });
      },
    }),
    { name: 'auth-store' }
  )
);
