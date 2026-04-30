import type { Request } from "express";
import type { UserRole } from "@prisma/client";

export interface JwtPayload {
  sub: number;
  role: UserRole;
  displayName: string;
}

export interface AuthenticatedRequest extends Request {
  user?: JwtPayload;
}
