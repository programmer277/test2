import { useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import StatCard from '@/components/layout/StatCard';
import Table from '@/components/ui/Table';
import { useDashboardStore } from '@/store/dashboardStore';
import { useAuthStore } from '@/store/authStore';

export default function DoctorDashboard() {
  const { stats, appointments, patients, loading, fetchStats, fetchAppointments, fetchPatients } = useDashboardStore();
  const role = useAuthStore((s) => s.role);
  const userId = 'me';

  useEffect(() => {
    fetchStats('doctor');
    fetchAppointments({ doctorId: userId });
    fetchPatients();
  }, [fetchStats, fetchAppointments, fetchPatients]);

  const todaysAppointments = appointments.filter((a) => new Date(a.time).toDateString() === new Date().toDateString());

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="mx-auto flex max-w-7xl gap-4 p-4">
        <Sidebar />
        <main className="flex-1 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <StatCard title="Completed" value={stats?.completedAppointments ?? (loading ? '...' : 0)} />
            <StatCard title="Pending" value={stats?.pendingAppointments ?? (loading ? '...' : 0)} />
            <StatCard title="Patients" value={patients.length ?? 0} />
          </div>

          <div>
            <div className="mb-2 text-sm font-medium text-gray-700">Today's appointments</div>
            <Table
              columns={[
                { key: 'time', header: 'Time' },
                { key: 'patientName', header: 'Patient' },
                { key: 'reason', header: 'Reason' },
                { key: 'status', header: 'Status' },
              ]}
              data={todaysAppointments}
              emptyText={loading ? 'Loading...' : 'No appointments'}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
