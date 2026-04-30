import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { prisma } from "../db.js";
import { config } from "../config.js";

const router = Router();

const schema = z.object({
  email: z.string().email(),
  password: z.string(),
  displayName: z.string(),
});

router.post("/register", async (req, res) => {
  const parsed = schema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({ message: "Некоректні дані", errors: parsed.error.flatten() });
  }

  const exists = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  if (exists) {
    return res.status(409).json({ message: "Користувач уже існує" });
  }

  const passwordHash = await bcrypt.hash(parsed.data.password, 10);
  const user = await prisma.user.create({
  data: {
    email: parsed.data.email,
displayName: parsed.data.displayName,
    passwordHash: passwordHash,
  }
});

  return res.status(201).json({
    id: user.id,
    email: user.email,
    displayName: user.displayName,
    role: user.role,
  });
});

router.post("/login", async (req, res) => {
  const schema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
  });
 const parsed = schema.safeParse(req.body);

if (!parsed.success) {
  return res.status(400).json({
    message: "Некоректні дані",
    errors: parsed.error.flatten(),
  });
}

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  if (!user) return res.status(401).json({ message: "Невірний email або пароль" });

  const ok = await bcrypt.compare(parsed.data.password, user.passwordHash);
  if (!ok) return res.status(401).json({ message: "Невірний email або пароль" });

  const token = jwt.sign(
    { sub: user.id, role: user.role, displayName: user.displayName },
    config.jwtSecret,
    { expiresIn: "8h" }
  );

  return res.json({
    token,
    user: {
      id: user.id,
      displayName: user.displayName,
      role: user.role,
      email: user.email,
    },
  });
});

export default router;
