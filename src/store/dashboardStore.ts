import { create } from 'zustand';
import api from '@/api/api';
import { UserRole } from './authStore';

export interface DashboardStats {
  totalPatients?: number;
  totalDoctors?: number;
  totalAppointments?: number;
  appointmentsPerDay?: Array<{ date: string; count: number }>; // Admin
  completedAppointments?: number; // Doctor
  pendingAppointments?: number; // Doctor
  appointmentsCreatedThisWeek?: number; // Reception
}

export interface Patient {
  id: string;
  name: string;
  phone?: string;
  createdAt?: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  doctorName?: string;
  doctorId?: string;
  time: string;
  reason?: string;
  status?: 'pending' | 'completed' | 'cancelled';
}

interface DashboardState {
  stats: DashboardStats | null;
  patients: Patient[];
  appointments: Appointment[];
  loading: boolean;
  error: string | null;
  fetchStats: (role: UserRole) => Promise<void>;
  fetchPatients: () => Promise<void>;
  fetchAppointments: (params?: { doctorId?: string }) => Promise<void>;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  stats: null,
  patients: [],
  appointments: [],
  loading: false,
  error: null,
  fetchStats: async (role: UserRole) => {
    set({ loading: true, error: null });
    try {
      const { data } = await api.get('/dashboard/stats', { params: { role } });
      set({ stats: data, loading: false });
    } catch (e: any) {
      set({ error: e?.response?.data?.message || 'Failed to fetch stats', loading: false });
    }
  },
  fetchPatients: async () => {
    set({ loading: true, error: null });
    try {
      const { data } = await api.get('/patients');
      set({ patients: data, loading: false });
    } catch (e: any) {
      set({ error: e?.response?.data?.message || 'Failed to fetch patients', loading: false });
    }
  },
  fetchAppointments: async (params) => {
    set({ loading: true, error: null });
    try {
      const { data } = await api.get('/appointments', { params });
      set({ appointments: data, loading: false });
    } catch (e: any) {
      set({ error: e?.response?.data?.message || 'Failed to fetch appointments', loading: false });
    }
  },
}));
