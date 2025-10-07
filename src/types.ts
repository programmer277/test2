export type Role = 'admin' | 'doctor' | 'reception';

export interface LoginResponse {
  token: string;
  role: Role;
}

export interface DashboardStats {
  totalPatients?: number;
  totalDoctors?: number;
  totalAppointments?: number;
  appointmentsPerDay?: { date: string; count: number }[];
  completedAppointments?: number;
  pendingAppointments?: number;
  createdThisWeek?: number;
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
  time: string;
  reason?: string;
  doctorId?: string;
}
