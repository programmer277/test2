import { NavLink } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';

export default function Sidebar() {
  const role = useAuthStore((s) => s.role);

  const adminLinks = [
    { to: '/admin/dashboard', label: 'Dashboard' },
    { to: '/admin/patients', label: 'Patients' },
    { to: '/admin/users', label: 'Users' },
    { to: '/admin/settings', label: 'Settings' },
  ];

  const doctorLinks = [
    { to: '/doctor/dashboard', label: 'Dashboard' },
    { to: '/doctor/appointments', label: 'Appointments' },
    { to: '/doctor/patients', label: 'My Patients' },
  ];

  const receptionLinks = [
    { to: '/reception/dashboard', label: 'Dashboard' },
    { to: '/reception/appointments', label: 'Appointments' },
    { to: '/reception/patients', label: 'Patients' },
  ];

  const links = role === 'admin' ? adminLinks : role === 'doctor' ? doctorLinks : receptionLinks;

  return (
    <aside className="hidden w-60 shrink-0 border-r border-gray-200 bg-white p-4 md:block">
      <div className="mb-4 text-xs font-medium uppercase text-gray-500">Menu</div>
      <nav className="flex flex-col gap-1">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            className={({ isActive }) =>
              `rounded px-3 py-2 text-sm ${isActive ? 'bg-primary-50 text-primary-700' : 'text-gray-700 hover:bg-gray-100'}`
            }
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
