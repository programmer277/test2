import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import { ProtectedRoute } from './routes/ProtectedRoute';
import AdminDashboard from './pages/admin/AdminDashboard';
import DoctorDashboard from './pages/doctor/DoctorDashboard';
import ReceptionDashboard from './pages/reception/ReceptionDashboard';
import { useAuthStore } from './store/authStore';

function App() {
  const role = useAuthStore((s) => s.role);

  const toHome = role === 'admin' ? '/admin/dashboard' : role === 'doctor' ? '/doctor/dashboard' : role === 'reception' ? '/reception/dashboard' : '/login';

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<Navigate to={toHome} replace />} />

      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute roles={["admin"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/doctor/dashboard"
        element={
          <ProtectedRoute roles={["doctor"]}>
            <DoctorDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/reception/dashboard"
        element={
          <ProtectedRoute roles={["reception"]}>
            <ReceptionDashboard />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to={toHome} replace />} />
    </Routes>
  );
}

export default App;
