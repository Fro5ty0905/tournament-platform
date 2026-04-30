import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db.js";
import { requireAuth } from "../middleware/auth.js";
import { AuthenticatedRequest } from "../types.js";

const router = Router();
router.use(requireAuth);

router.get("/", async (_req, res) => {
  const teams = await prisma.team.findMany({
    include: {
      captain: { select: { id: true, displayName: true } },
      members: { include: { user: { select: { id: true, displayName: true, email: true } } } },
    },
  });
  res.json(teams);
});

router.post("/", async (req: AuthenticatedRequest, res) => {
  const schema = z.object({
    name: z.string().min(2).max(40),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success || !req.user) {
    return res.status(400).json({ message: "Некоректні дані" });
  }

  const team = await prisma.team.create({
    data: {
      name: parsed.data.name,
      captainId: req.user.sub,
      members: {
        create: {
          userId: req.user.sub,
          isCaptain: true,
        },
      },
    },
    include: { members: true },
  });

  res.status(201).json(team);
});

router.post("/:teamId/members", async (req: AuthenticatedRequest, res) => {
  const teamId = Number(req.params.teamId);
  const schema = z.object({
    userId: z.number().int(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success || !req.user) {
    return res.status(400).json({ message: "Некоректні дані" });
  }

  const team = await prisma.team.findUnique({ where: { id: teamId } });
  if (!team) return res.status(404).json({ message: "Команду не знайдено" });
  if (team.captainId !== req.user.sub && req.user.role !== "ADMIN") {
    return res.status(403).json({ message: "Лише капітан або адміністратор може змінювати склад" });
  }

  const member = await prisma.teamMember.create({
    data: { teamId, userId: parsed.data.userId },
  });

  res.status(201).json(member);
});

export default router;
