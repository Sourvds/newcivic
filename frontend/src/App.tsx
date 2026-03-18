import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { AppShell } from "./components/layout/AppShell";
import { ProtectedRoute } from "./components/layout/ProtectedRoute";
import { AuthPage } from "./pages/AuthPage";
import { HomePage } from "./pages/HomePage";
import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage";
import { ComplaintDetailPage } from "./pages/citizen/ComplaintDetailPage";
import { DashboardPage } from "./pages/citizen/DashboardPage";
import { PublicMapPage } from "./pages/citizen/PublicMapPage";
import { ReportIssuePage } from "./pages/citizen/ReportIssuePage";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<AppShell />}>
              <Route index element={<HomePage />} />
              <Route path="login" element={<AuthPage mode="login" />} />
              <Route path="register" element={<AuthPage mode="register" />} />
              <Route path="map" element={<PublicMapPage />} />

              <Route element={<ProtectedRoute />}>
                <Route path="dashboard" element={<DashboardPage />} />
                <Route path="report" element={<ReportIssuePage />} />
                <Route path="complaints/:id" element={<ComplaintDetailPage />} />
              </Route>

              <Route element={<ProtectedRoute role="admin" />}>
                <Route path="admin" element={<AdminDashboardPage />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}

