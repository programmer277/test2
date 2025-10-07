import { useEffect, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import StatCard from '@/components/layout/StatCard';
import Table from '@/components/ui/Table';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useDashboardStore } from '@/store/dashboardStore';

export default function ReceptionDashboard() {
  const { stats, appointments, loading, fetchStats, fetchAppointments } = useDashboardStore();
  const [form, setForm] = useState({ patientName: '', doctorId: '', time: '', reason: '' });

  useEffect(() => {
    fetchStats('reception');
    fetchAppointments();
  }, [fetchStats, fetchAppointments]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder: would POST /appointments
    alert('Appointment created (demo)');
    setForm({ patientName: '', doctorId: '', time: '', reason: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="mx-auto flex max-w-7xl gap-4 p-4">
        <Sidebar />
        <main className="flex-1 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard title="Appointments this week" value={stats?.appointmentsCreatedThisWeek ?? (loading ? '...' : 0)} />
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <div className="mb-3 text-sm font-medium text-gray-700">Add new appointment</div>
              <form onSubmit={onSubmit} className="space-y-3">
                <Input label="Patient Name" value={form.patientName} onChange={(e) => setForm({ ...form, patientName: e.target.value })} />
                <Input label="Doctor ID" value={form.doctorId} onChange={(e) => setForm({ ...form, doctorId: e.target.value })} />
                <Input label="Time" type="datetime-local" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
                <Input label="Reason" value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} />
                <Button type="submit">Create</Button>
              </form>
            </div>

            <div>
              <div className="mb-2 text-sm font-medium text-gray-700">All upcoming appointments</div>
              <Table
                columns={[
                  { key: 'time', header: 'Time' },
                  { key: 'patientName', header: 'Patient' },
                  { key: 'doctorName', header: 'Doctor' },
                  { key: 'reason', header: 'Reason' },
                ]}
                data={appointments}
                emptyText={loading ? 'Loading...' : 'No appointments'}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
