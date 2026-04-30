import type { Match } from "../types";

function teamLabel(teamId: number | null) {
  return teamId ? `Команда #${teamId}` : "TBD";
}

export function BracketView({ matches }: { matches: Match[] }) {
  const rounds = matches.reduce<Record<number, Match[]>>((acc, match) => {
    acc[match.round] ??= [];
    acc[match.round].push(match);
    return acc;
  }, {});

  return (
    <div className="bracket">
      {Object.entries(rounds).map(([round, items]) => (
        <section key={round} className="round-column">
          <h4>Раунд {round}</h4>
          {items.map((match) => (
            <div key={match.id} className="match-card">
              <div>{teamLabel(match.teamAId)}</div>
              <div>{teamLabel(match.teamBId)}</div>
              <div className="match-meta">
                <span>{match.status}</span>
                {match.reportedScore && <span>{match.reportedScore}</span>}
              </div>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
