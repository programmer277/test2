import { useAuthStore } from '@/store/authStore';
import Button from '@/components/ui/Button';

export default function Navbar() {
  const logout = useAuthStore((s) => s.logout);
  const role = useAuthStore((s) => s.role);

  return (
    <nav className="flex h-14 items-center justify-between border-b border-gray-200 bg-white px-4">
      <div className="flex items-center gap-2">
        <div className="h-7 w-7 rounded bg-primary-600" />
        <span className="font-semibold text-gray-800">PatientCare Lite</span>
      </div>
      <div className="flex items-center gap-3 text-sm text-gray-600">
        <span className="hidden sm:inline">Role: {role ?? 'Guest'}</span>
        <Button variant="secondary" onClick={logout}>Logout</Button>
      </div>
    </nav>
  );
}
