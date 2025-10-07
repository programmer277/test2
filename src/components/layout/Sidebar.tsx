import { NavLink } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';

const linkBase = 'flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-100';

export default function Sidebar() {
  const role = useAuthStore((s) => s.role);

  const links = role === 'admin'
    ? [
        { to: '/admin/dashboard', label: 'Dashboard' },
        { to: '#', label: 'Patients' },
        { to: '#', label: 'Users' },
        { to: '#', label: 'Settings' },
      ]
    : role === 'doctor'
    ? [
        { to: '/doctor/dashboard', label: 'Dashboard' },
        { to: '#', label: 'Appointments' },
        { to: '#', label: 'My Patients' },
      ]
    : [
        { to: '/reception/dashboard', label: 'Dashboard' },
        { to: '#', label: 'Appointments' },
        { to: '#', label: 'Patients' },
      ];

  return (
    <aside className="w-60 border-r bg-white h-full p-4">
      <nav className="space-y-1">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            className={({ isActive }) => `${linkBase} ${isActive ? 'bg-gray-100 font-medium' : ''}`}
          >
            <span>{l.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
