import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { requireRole } from "../middleware/roles.js";
import { prisma } from "../db.js";

const router = Router();
router.use(requireAuth, requireRole("ADMIN"));

router.get("/dashboard", async (_req, res) => {
  const [users, teams, tournaments, matches, logs] = await Promise.all([
    prisma.user.count(),
    prisma.team.count(),
    prisma.tournament.count(),
    prisma.match.count(),
    prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 20 }),
  ]);

  res.json({
    summary: { users, teams, tournaments, matches },
    logs,
  });
});

export default router;
