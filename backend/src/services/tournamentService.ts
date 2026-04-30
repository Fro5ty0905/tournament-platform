
import { prisma } from "../db.js";
import { buildSingleElimination, resolveWinner } from "../utils/bracket.js";

export async function startTournament(tournamentId: number) {
  const tournament = await prisma.tournament.findUnique({
    where: { id: tournamentId },
    include: { teams: { include: { team: true }, orderBy: { id: "asc" } } },
  });

  if (!tournament) throw new Error("Турнір не знайдено");
  if (tournament.teams.length < 2) throw new Error("Недостатньо команд");
  if (tournament.status === "IN_PROGRESS") return tournament;

  const teamIds = tournament.teams.map((tt) => tt.teamId);
  const slots = buildSingleElimination(teamIds);

  await prisma.match.deleteMany({ where: { tournamentId } });
  await prisma.tournament.update({
    where: { id: tournamentId },
    data: { status: "IN_PROGRESS" },
  });

  for (const slot of slots) {
    const autoWinner = resolveWinner(slot.teamAId, slot.teamBId);
    await prisma.match.create({
      data: {
        tournamentId,
        round: slot.round,
        bracketIndex: slot.bracketIndex,
        teamAId: slot.teamAId,
        teamBId: slot.teamBId,
        winnerTeamId: autoWinner,
        status: autoWinner ? "COMPLETED" : slot.status,
        sourceMatchAId: slot.sourceMatchAId,
        sourceMatchBId: slot.sourceMatchBId,
        reportedScore: autoWinner ? "BYE" : null,
      },
    });
  }

  return prisma.tournament.findUnique({
    where: { id: tournamentId },
    include: { matches: true, teams: { include: { team: true } } },
  });
}

export async function reportMatchResult(params: {
  matchId: number;
  winnerTeamId: number;
  reportedScore: string;
}) {
  const current = await prisma.match.findUnique({ where: { id: params.matchId } });
  if (!current) throw new Error("Матч не знайдено");

  const updated = await prisma.match.update({
    where: { id: params.matchId },
    data: {
      winnerTeamId: params.winnerTeamId,
      reportedScore: params.reportedScore,
      status: "COMPLETED",
    },
  });

  const nextMatch = await prisma.match.findFirst({
    where: {
      tournamentId: current.tournamentId,
      round: current.round + 1,
      OR: [{ sourceMatchAId: current.id }, { sourceMatchBId: current.id }],
    },
  });

  if (nextMatch) {
    const data: { teamAId?: number; teamBId?: number; status?: string } = {};
    if (nextMatch.sourceMatchAId === current.id) data.teamAId = params.winnerTeamId;
    if (nextMatch.sourceMatchBId === current.id) data.teamBId = params.winnerTeamId;

    const previewTeamA = data.teamAId ?? nextMatch.teamAId ?? null;
    const previewTeamB = data.teamBId ?? nextMatch.teamBId ?? null;
    if (previewTeamA && previewTeamB) data.status = "READY";

    await prisma.match.update({
      where: { id: nextMatch.id },
      data,
    });
  } else {
    await prisma.tournament.update({
      where: { id: current.tournamentId },
      data: { status: "FINISHED" },
    });
  }

  return updated;
}
