import { NextFunction, Response } from "express";
import { AuthenticatedRequest } from "../types.js";

export function requireRole(role: "ADMIN" | "USER") {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: "Потрібна авторизація" });
    }
    if (req.user.role !== role) {
      return res.status(403).json({ message: "Недостатньо прав" });
    }
    next();
  };
}
