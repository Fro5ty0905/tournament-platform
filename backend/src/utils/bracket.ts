export interface BracketSlot {
  round: number;
  bracketIndex: number;
  teamAId: number | null;
  teamBId: number | null;
  sourceMatchAId?: number;
  sourceMatchBId?: number;
  status: "PENDING" | "READY";
}

function nextPowerOfTwo(value: number): number {
  let power = 1;
  while (power < value) power *= 2;
  return power;
}

export function buildSingleElimination(teamIds: number[]): BracketSlot[] {
  if (teamIds.length < 2) {
    throw new Error("Для запуску турніру потрібно щонайменше 2 команди.");
  }

  const size = nextPowerOfTwo(teamIds.length);
  const filled = [...teamIds];
  while (filled.length < size) {
    filled.push(-1); // bye
  }

  const matches: BracketSlot[] = [];
  let currentRoundTeams = filled;
  let round = 1;
  let previousRoundMatchIds: number[] = [];

  while (currentRoundTeams.length > 1) {
    const roundMatches: BracketSlot[] = [];
    const currentMatchIds: number[] = [];

    for (let i = 0; i < currentRoundTeams.length; i += 2) {
      const teamAId = currentRoundTeams[i] === -1 ? null : currentRoundTeams[i];
      const teamBId = currentRoundTeams[i + 1] === -1 ? null : currentRoundTeams[i + 1];

      const matchId = matches.length + roundMatches.length + 1;
      currentMatchIds.push(matchId);

      roundMatches.push({
        round,
        bracketIndex: i / 2 + 1,
        teamAId,
        teamBId,
        sourceMatchAId: round === 1 ? undefined : previousRoundMatchIds[i],
        sourceMatchBId: round === 1 ? undefined : previousRoundMatchIds[i + 1],
        status: teamAId && teamBId ? "READY" : "PENDING",
      });
    }

    matches.push(...roundMatches);
    previousRoundMatchIds = currentMatchIds;
    currentRoundTeams = new Array(roundMatches.length).fill(-1);
    round += 1;
  }

  return matches;
}

export function resolveWinner(teamAId: number | null, teamBId: number | null): number | null {
  if (teamAId && !teamBId) return teamAId;
  if (!teamAId && teamBId) return teamBId;
  return null;
}
