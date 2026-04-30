export interface User {
  id: number;
  displayName: string;
  email: string;
  role: "USER" | "ADMIN";
}

export interface Tournament {
  id: number;
  title: string;
  game: string;
  description: string;
  status: string;
  maxTeams: number;
  startsAt: string;
  teams?: Array<{ id: number; teamId: number; team: { id: number; name: string } }>;
  matches?: Match[];
}

export interface Match {
  id: number;
  round: number;
  bracketIndex: number;
  status: string;
  teamAId: number | null;
  teamBId: number | null;
  winnerTeamId: number | null;
  reportedScore?: string;
}
