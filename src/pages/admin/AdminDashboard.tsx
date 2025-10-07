import { useEffect, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import StatCard from '@/components/layout/StatCard';
import Table from '@/components/ui/Table';
import Chart from '@/components/ui/Chart';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { useDashboardStore } from '@/store/dashboardStore';

export default function AdminDashboard() {
  const { stats, patients, loading, fetchStats, fetchPatients } = useDashboardStore();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchStats('admin');
    fetchPatients();
  }, [fetchStats, fetchPatients]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="mx-auto flex max-w-7xl gap-4 p-4">
        <Sidebar />
        <main className="flex-1 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <StatCard title="Total Patients" value={stats?.totalPatients ?? (loading ? '...' : 0)} />
            <StatCard title="Total Doctors" value={stats?.totalDoctors ?? (loading ? '...' : 0)} />
            <StatCard title="Total Appointments" value={stats?.totalAppointments ?? (loading ? '...' : 0)} />
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-4">
            <div className="mb-2 text-sm font-medium text-gray-700">Appointments per day</div>
            <Chart data={stats?.appointmentsPerDay ?? []} />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <div className="text-sm font-medium text-gray-700">Recent patients</div>
              <Button onClick={() => setOpen(true)}>Add New User</Button>
            </div>
            <Table
              columns={[
                { key: 'name', header: 'Name' },
                { key: 'phone', header: 'Phone' },
                { key: 'createdAt', header: 'Created At' },
              ]}
              data={patients.slice(0, 5)}
              emptyText={loading ? 'Loading...' : 'No patients'}
            />
          </div>

          <Modal open={open} onClose={() => setOpen(false)} title="Add New User">
            <div className="space-y-3 text-sm">
              <p className="text-gray-600">This is a demo modal. Connect to backend to create users.</p>
              <div className="flex justify-end gap-2">
                <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
                <Button onClick={() => setOpen(false)}>Save</Button>
              </div>
            </div>
          </Modal>
        </main>
      </div>
    </div>
  );
}
