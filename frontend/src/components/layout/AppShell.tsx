import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export function AppShell() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-civic-sand text-slate-900">
      <header className="border-b border-slate-200 bg-civic-navy text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link to="/" className="text-xl font-semibold">
            LocalPulse
          </Link>
          <nav className="flex items-center gap-4 text-sm">
            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/report">Report Issue</NavLink>
            <NavLink to="/map">Public Map</NavLink>
            {user?.role === "admin" && <NavLink to="/admin">Admin</NavLink>}
            {user ? (
              <>
                <span>{user.name}</span>
                <button className="rounded-full bg-white/10 px-3 py-1" onClick={logout}>
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login">Login</Link>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}

