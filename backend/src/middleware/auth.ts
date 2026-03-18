import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/errors.js";
import { verifyToken } from "../utils/jwt.js";

export function requireAuth(req: Request, _res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return next(new AppError("Authentication required", 401));
  }

  const token = authHeader.replace("Bearer ", "");

  try {
    req.user = verifyToken(token);
    return next();
  } catch {
    return next(new AppError("Invalid token", 401));
  }
}

export function requireRole(role: "citizen" | "admin") {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AppError("Authentication required", 401));
    }

    if (req.user.role !== role) {
      return next(new AppError("Forbidden", 403));
    }

    return next();
  };
}

