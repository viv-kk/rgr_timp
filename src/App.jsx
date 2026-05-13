import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import { AuthProvider, useAuth } from "./context/AuthContext";
import AdminEventsPage from "./pages/AdminEventsPage";
import GatePage from "./pages/GatePage";
import LoginPage from "./pages/LoginPage";
import SalesPage from "./pages/SalesPage";
import StatsPage from "./pages/StatsPage";

function ProtectedLayout() {
  const { token, loading } = useAuth();

  if (loading) {
    return (
      <main className="container">
        <section className="card">
          <p>Загрузка...</p>
        </section>
      </main>
    );
  }
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return <AppLayout />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedLayout />}>
            <Route path="/" element={<Navigate to="/sales" replace />} />
            <Route path="/sales" element={<SalesPage />} />
            <Route path="/gate" element={<GatePage />} />
            <Route path="/stats" element={<StatsPage />} />
            <Route path="/admin/events" element={<AdminEventsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
