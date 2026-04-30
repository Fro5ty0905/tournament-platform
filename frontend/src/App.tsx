import { useMemo, useState } from "react";
import { useAuth } from "./context/AuthContext";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { DashboardPage } from "./pages/DashboardPage";
import { TournamentPage } from "./pages/TournamentPage";
import { AdminPage } from "./pages/AdminPage";

export default function App() {
  const { user, logout } = useAuth();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [selectedTournamentId, setSelectedTournamentId] = useState<number | null>(null);

  const navigation = useMemo(() => (
    <header className="topbar">
      <div>
        <h1>Esports Tournament Platform</h1>
        <p>Демонстраційна система керування кіберспортивними турнірами</p>
      </div>
      {user && (
        <div className="topbar-actions">
          <span>{user.displayName} ({user.role})</span>
          <button onClick={logout}>Вийти</button>
        </div>
      )}
    </header>
  ), [logout, user]);

  if (!user) {
    return (
      <main className="app-shell">
        {navigation}
        <div className="auth-switch">
          <button onClick={() => setMode("login")}>Вхід</button>
          <button onClick={() => setMode("register")}>Реєстрація</button>
        </div>
        {mode === "login" ? <LoginPage /> : <RegisterPage />}
      </main>
    );
  }

  return (
    <main className="app-shell">
      {navigation}
      <nav className="subnav">
        <button onClick={() => setSelectedTournamentId(null)}>Турніри</button>
      </nav>

      {selectedTournamentId ? (
        <TournamentPage tournamentId={selectedTournamentId} />
      ) : (
        <DashboardPage onOpenTournament={setSelectedTournamentId} />
      )}

      {user.role === "ADMIN" && <AdminPage />}
    </main>
  );
}
