import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '@/api/api';

export type UserRole = 'admin' | 'doctor' | 'reception';

interface AuthState {
  token: string | null;
  role: UserRole | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      role: null,
      loading: false,
      error: null,
      login: async (email: string, password: string) => {
        set({ loading: true, error: null });
        try {
          const { data } = await api.post('/auth/login', { email, password });
          const { token, role } = data as { token: string; role: UserRole };
          localStorage.setItem('token', token);
          localStorage.setItem('role', role);
          set({ token, role, loading: false });
        } catch (e: any) {
          const message = e?.response?.data?.message || 'Login failed';
          set({ error: message, loading: false });
          throw e;
        }
      },
      logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        set({ token: null, role: null, loading: false, error: null });
      },
    }),
    { name: 'auth-store' }
  )
);
