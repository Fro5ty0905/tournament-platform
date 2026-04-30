import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db.js";
import { requireAuth } from "../middleware/auth.js";
import { requireRole } from "../middleware/roles.js";
import { AuthenticatedRequest } from "../types.js";
import { startTournament } from "../services/tournamentService.js";

const router = Router();

router.get("/", async (_req, res) => {
  const tournaments = await prisma.tournament.findMany({
    include: {
      teams: { include: { team: true } },
      matches: true,
    },
    orderBy: { createdAt: "desc" },
  });
  res.json(tournaments);
});

router.get("/:id", async (req, res) => {
  const tournament = await prisma.tournament.findUnique({
    where: { id: Number(req.params.id) },
    include: {
      teams: { include: { team: true } },
      matches: true,
    },
  });
  if (!tournament) return res.status(404).json({ message: "Турнір не знайдено" });
  res.json(tournament);
});

router.post("/", requireAuth, requireRole("ADMIN"), async (req: AuthenticatedRequest, res) => {
  const schema = z.object({
    title: z.string().min(4).max(120),
    game: z.string().min(2).max(50),
    description: z.string().min(10).max(500),
    maxTeams: z.number().int().min(2).max(64),
    startsAt: z.string(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success || !req.user) {
    return res.status(400).json({ message: "Некоректні дані" });
  }

  const tournament = await prisma.tournament.create({
    data: {
      ...parsed.data,
      startsAt: new Date(parsed.data.startsAt),
      createdById: req.user.sub,
      createdByName: req.user.displayName,
      status: "REGISTRATION",
    },
  });

  res.status(201).json(tournament);
});

router.post("/:id/join", requireAuth, async (req: AuthenticatedRequest, res) => {
  const tournamentId = Number(req.params.id);
  const schema = z.object({ teamId: z.number().int() });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success || !req.user) {
    return res.status(400).json({ message: "Некоректні дані" });
  }

  const team = await prisma.team.findUnique({ where: { id: parsed.data.teamId } });
  const tournament = await prisma.tournament.findUnique({ where: { id: tournamentId } });

  if (!team || !tournament) return res.status(404).json({ message: "Об'єкт не знайдено" });
  if (team.captainId !== req.user.sub && req.user.role !== "ADMIN") {
    return res.status(403).json({ message: "Заявку може подати лише капітан" });
  }
  if (tournament.status !== "REGISTRATION") {
    return res.status(400).json({ message: "Реєстрацію вже закрито" });
  }

  const count = await prisma.tournamentTeam.count({ where: { tournamentId } });
  if (count >= tournament.maxTeams) {
    return res.status(400).json({ message: "Досягнуто максимальну кількість команд" });
  }

  const item = await prisma.tournamentTeam.create({
    data: { tournamentId, teamId: parsed.data.teamId, seed: count + 1 },
  });
  res.status(201).json(item);
});

router.post("/:id/start", requireAuth, requireRole("ADMIN"), async (req, res) => {
  try {
    const result = await startTournament(Number(req.params.id));
    res.json(result);
  } catch (error) {
    res.status(400).json({ message: error instanceof Error ? error.message : "Не вдалося запустити турнір" });
  }
});

export default router;
