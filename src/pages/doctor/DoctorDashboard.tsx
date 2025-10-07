import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import StatCard from '@/components/layout/StatCard';
import Table from '@/components/ui/Table';
import { useEffect, useMemo } from 'react';
import { useDashboardStore } from '@/store/dashboardStore';

export default function DoctorDashboard() {
  const { stats, patients, appointments, fetchStats, fetchPatients, fetchAppointments, isLoading } = useDashboardStore();

  useEffect(() => {
    fetchStats();
    fetchPatients();
    fetchAppointments();
  }, [fetchStats, fetchPatients, fetchAppointments]);

  const today = new Date().toISOString().slice(0, 10);
  const todaysAppointments = useMemo(
    () => (appointments ?? []).filter((a) => a.time?.slice(0, 10) === today),
    [appointments, today]
  );

  return (
    <div className="h-screen grid grid-rows-[56px_1fr]">
      <Navbar />
      <div className="grid grid-cols-[240px_1fr] overflow-hidden">
        <Sidebar />
        <main className="p-6 overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatCard title="Completed" value={stats?.completedAppointments ?? 0} />
            <StatCard title="Pending" value={stats?.pendingAppointments ?? 0} />
            <StatCard title="Today" value={todaysAppointments.length} />
          </div>

          <div className="rounded-xl border bg-white p-4">
            <div className="mb-3 font-medium">Today's patients</div>
            <Table
              header={
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Reason</th>
                </tr>
              }
            >
              {todaysAppointments.map((a) => (
                <tr key={a.id}>
                  <td className="px-4 py-2 whitespace-nowrap">{a.patientName}</td>
                  <td className="px-4 py-2 whitespace-nowrap">{new Date(a.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                  <td className="px-4 py-2 whitespace-nowrap">{a.reason ?? '-'}</td>
                </tr>
              ))}
              {!isLoading && todaysAppointments.length === 0 && (
                <tr>
                  <td className="px-4 py-6 text-sm text-gray-500" colSpan={3}>No appointments for today</td>
                </tr>
              )}
            </Table>
          </div>
        </main>
      </div>
    </div>
  );
}
