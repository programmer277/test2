import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import StatCard from '@/components/layout/StatCard';
import Table from '@/components/ui/Table';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { FormEvent, useEffect, useState } from 'react';
import { useDashboardStore } from '@/store/dashboardStore';

export default function ReceptionDashboard() {
  const { stats, appointments, fetchStats, fetchAppointments } = useDashboardStore();
  const [patientName, setPatientName] = useState('');
  const [time, setTime] = useState('');
  const [reason, setReason] = useState('');

  useEffect(() => {
    fetchStats();
    fetchAppointments();
  }, [fetchStats, fetchAppointments]);

  const onCreate = (e: FormEvent) => {
    e.preventDefault();
    // Dummy create - in a real app we'd POST /appointments
    setPatientName('');
    setTime('');
    setReason('');
  };

  return (
    <div className="h-screen grid grid-rows-[56px_1fr]">
      <Navbar />
      <div className="grid grid-cols-[240px_1fr] overflow-hidden">
        <Sidebar />
        <main className="p-6 overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatCard title="Created this week" value={stats?.createdThisWeek ?? 0} />
            <StatCard title="Upcoming" value={(appointments ?? []).length} />
            <StatCard title="Total" value={stats?.totalAppointments ?? 0} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-xl border bg-white p-4 lg:col-span-1">
              <div className="mb-3 font-medium">Add new appointment</div>
              <form onSubmit={onCreate} className="space-y-3">
                <div>
                  <label className="mb-1 block text-sm text-gray-600">Patient name</label>
                  <Input value={patientName} onChange={(e) => setPatientName(e.target.value)} required />
                </div>
                <div>
                  <label className="mb-1 block text-sm text-gray-600">Time</label>
                  <Input type="datetime-local" value={time} onChange={(e) => setTime(e.target.value)} required />
                </div>
                <div>
                  <label className="mb-1 block text-sm text-gray-600">Reason</label>
                  <Input value={reason} onChange={(e) => setReason(e.target.value)} />
                </div>
                <Button type="submit" className="w-full">Create</Button>
              </form>
            </div>

            <div className="rounded-xl border bg-white p-4 lg:col-span-2">
              <div className="mb-3 font-medium">Upcoming appointments</div>
              <Table
                header={
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Reason</th>
                  </tr>
                }
              >
                {(appointments ?? []).map((a) => (
                  <tr key={a.id}>
                    <td className="px-4 py-2 whitespace-nowrap">{a.patientName}</td>
                    <td className="px-4 py-2 whitespace-nowrap">{new Date(a.time).toLocaleString()}</td>
                    <td className="px-4 py-2 whitespace-nowrap">{a.reason ?? '-'}</td>
                  </tr>
                ))}
              </Table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
