import type { Tournament } from "../types";

export function TournamentCard({ tournament, onOpen }: { tournament: Tournament; onOpen: () => void }) {
  return (
    <article className="card">
      <div className="card-header">
        <h3>{tournament.title}</h3>
        <span className={`badge badge-${tournament.status.toLowerCase()}`}>{tournament.status}</span>
      </div>
      <p><strong>Гра:</strong> {tournament.game}</p>
      <p>{tournament.description}</p>
      <p><strong>Початок:</strong> {new Date(tournament.startsAt).toLocaleString("uk-UA")}</p>
      <button onClick={onOpen}>Відкрити турнір</button>
    </article>
  );
}
