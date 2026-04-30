import { useEffect, useState } from "react";
import { api } from "../api";
import type { Tournament } from "../types";
import { TournamentCard } from "../components/TournamentCard";
import { TeamForm } from "../components/TeamForm";

export function DashboardPage({ onOpenTournament }: { onOpenTournament: (id: number) => void }) {
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api<Tournament[]>("/tournaments").then(setTournaments).catch(console.error);
  }, []);

  return (
    <section className="page-stack">
      <div className="card">
        <h2>Панель користувача</h2>
        <p>Оберіть турнір або створіть нову команду для участі.</p>
        <TeamForm
          onCreate={async (name) => {
            await api("/teams", {
              method: "POST",
              body: JSON.stringify({ name }),
            });
            setMessage(`Команду "${name}" створено`);
          }}
        />
        {message && <div className="success">{message}</div>}
      </div>

      <div className="card-grid">
        {tournaments.map((tournament) => (
          <TournamentCard
            key={tournament.id}
            tournament={tournament}
            onOpen={() => onOpenTournament(tournament.id)}
          />
        ))}
      </div>
    </section>
  );
}
