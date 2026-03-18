import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import type { UserRole } from "../../types";

export function ProtectedRoute({ role }: { role?: UserRole }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="rounded-3xl bg-white p-6 shadow">Loading session...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}

