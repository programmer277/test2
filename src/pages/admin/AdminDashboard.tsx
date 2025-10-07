import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import StatCard from '@/components/layout/StatCard';
import Chart from '@/components/ui/Chart';
import Table from '@/components/ui/Table';
import { useEffect } from 'react';
import { useDashboardStore } from '@/store/dashboardStore';

export default function AdminDashboard() {
  const { stats, patients, fetchStats, fetchPatients, isLoading } = useDashboardStore();

  useEffect(() => {
    fetchStats();
    fetchPatients();
  }, [fetchStats, fetchPatients]);

  return (
    <div className="h-screen grid grid-rows-[56px_1fr]">
      <Navbar />
      <div className="grid grid-cols-[240px_1fr] overflow-hidden">
        <Sidebar />
        <main className="p-6 overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatCard title="Total Patients" value={stats?.totalPatients ?? 0} />
            <StatCard title="Total Doctors" value={stats?.totalDoctors ?? 0} />
            <StatCard title="Appointments" value={stats?.totalAppointments ?? 0} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 rounded-xl border bg-white p-4">
              <div className="mb-3 font-medium">Appointments per day</div>
              <Chart data={stats?.appointmentsPerDay ?? []} />
            </div>

            <div className="rounded-xl border bg-white p-4">
              <div className="mb-3 font-medium">Recent patients</div>
              <Table
                header={
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Created</th>
                  </tr>
                }
              >
                {(patients ?? []).slice(0, 5).map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-2 whitespace-nowrap">{p.name}</td>
                    <td className="px-4 py-2 whitespace-nowrap">{p.phone ?? '-'}</td>
                    <td className="px-4 py-2 whitespace-nowrap">{p.createdAt ? new Date(p.createdAt).toLocaleDateString() : '-'}</td>
                  </tr>
                ))}
                {!isLoading && (patients ?? []).length === 0 && (
                  <tr>
                    <td className="px-4 py-6 text-sm text-gray-500" colSpan={3}>No patients found</td>
                  </tr>
                )}
              </Table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
