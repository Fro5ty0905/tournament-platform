import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import teamRoutes from "./routes/teams.js";
import tournamentRoutes from "./routes/tournaments.js";
import matchRoutes from "./routes/matches.js";
import adminRoutes from "./routes/admin.js";
import { config } from "./config.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/teams", teamRoutes);
app.use("/api/tournaments", tournamentRoutes);
app.use("/api/matches", matchRoutes);
app.use("/api/admin", adminRoutes);

app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ message: "Внутрішня помилка сервера" });
});

app.listen(config.port, () => {
  console.log(`API started on http://localhost:${config.port}`);
});
