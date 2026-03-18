import type { Request, Response } from "express";
import { getAuthenticatedUser, loginUser, registerUser } from "../services/authService.js";

export async function registerController(req: Request, res: Response) {
  const result = await registerUser(req.body);
  res.status(201).json(result);
}

export async function loginController(req: Request, res: Response) {
  const result = await loginUser(req.body);
  res.json(result);
}

export async function meController(req: Request, res: Response) {
  const user = await getAuthenticatedUser(req.user!.sub);
  res.json({ user });
}

