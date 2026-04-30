import { useEffect, useState } from "react";
import { api } from "../api";
import type { Tournament } from "../types";
import { BracketView } from "../components/BracketView";

export function TournamentPage({ tournamentId }: { tournamentId: number }) {
  const [tournament, setTournament] = useState<Tournament | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api<Tournament>(`/tournaments/${tournamentId}`)
      .then(setTournament)
      .catch((err) => setError(err instanceof Error ? err.message : "Помилка"));
  }, [tournamentId]);

  if (error) return <div className="error">{error}</div>;
  if (!tournament) return <div>Завантаження…</div>;

  return (
    <section className="page-stack">
      <div className="card">
        <h2>{tournament.title}</h2>
        <p>{tournament.description}</p>
        <p><strong>Гра:</strong> {tournament.game}</p>
        <p><strong>Статус:</strong> {tournament.status}</p>
      </div>

      <div className="card">
        <h3>Команди</h3>
        <ul>
          {tournament.teams?.map((entry) => (
            <li key={entry.id}>{entry.team.name}</li>
          ))}
        </ul>
      </div>

      <div className="card">
        <h3>Сітка турніру</h3>
        <BracketView matches={tournament.matches || []} />
      </div>
    </section>
  );
}
