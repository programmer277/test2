import { create } from 'zustand';
import api from '@/api/api';
import type { Appointment, DashboardStats, Patient } from '@/types';

interface DashboardState {
  stats: DashboardStats | null;
  patients: Patient[];
  appointments: Appointment[];
  isLoading: boolean;
  error: string | null;
  fetchStats: () => Promise<void>;
  fetchPatients: () => Promise<void>;
  fetchAppointments: (params?: { doctorId?: string }) => Promise<void>;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  stats: null,
  patients: [],
  appointments: [],
  isLoading: false,
  error: null,
  fetchStats: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await api.get<DashboardStats>('/dashboard/stats');
      set({ stats: data, isLoading: false });
    } catch (e: any) {
      set({ error: e?.response?.data?.message ?? 'Failed to load stats', isLoading: false });
    }
  },
  fetchPatients: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await api.get<Patient[]>('/patients');
      set({ patients: data, isLoading: false });
    } catch (e: any) {
      set({ error: e?.response?.data?.message ?? 'Failed to load patients', isLoading: false });
    }
  },
  fetchAppointments: async (params?: { doctorId?: string }) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await api.get<Appointment[]>('/appointments', { params });
      set({ appointments: data, isLoading: false });
    } catch (e: any) {
      set({ error: e?.response?.data?.message ?? 'Failed to load appointments', isLoading: false });
    }
  },
}));
