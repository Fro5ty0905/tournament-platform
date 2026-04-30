import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../middleware/auth.js";
import { reportMatchResult } from "../services/tournamentService.js";
import { prisma } from "../db.js";

const router = Router();

router.get("/tournament/:tournamentId", async (req, res) => {
  const matches = await prisma.match.findMany({
    where: { tournamentId: Number(req.params.tournamentId) },
    orderBy: [{ round: "asc" }, { bracketIndex: "asc" }],
  });
  res.json(matches);
});

router.post("/:matchId/report", requireAuth, async (req, res) => {
  const schema = z.object({
    winnerTeamId: z.number().int(),
    reportedScore: z.string().min(1).max(50),
  });

  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Некоректні дані" });
  }

  try {
    const match = await reportMatchResult({
      matchId: Number(req.params.matchId),
      winnerTeamId: parsed.data.winnerTeamId,
      reportedScore: parsed.data.reportedScore,
    });
    res.json(match);
  } catch (error) {
    res.status(400).json({ message: error instanceof Error ? error.message : "Не вдалося оновити матч" });
  }
});

export default router;
