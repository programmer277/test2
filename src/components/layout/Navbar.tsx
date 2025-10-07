import { useAuthStore } from '@/store/authStore';

export default function Navbar() {
  const role = useAuthStore((s) => s.role);
  const logout = useAuthStore((s) => s.logout);

  return (
    <header className="h-14 border-b bg-white px-4 flex items-center justify-between">
      <div className="font-semibold">PatientCare Lite</div>
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-600 capitalize">{role}</span>
        <button
          onClick={logout}
          className="px-3 py-1.5 rounded bg-gray-100 hover:bg-gray-200 text-sm"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
