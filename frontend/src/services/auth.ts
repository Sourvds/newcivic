import { api } from "./api";
import type { AuthUser } from "../types";

interface AuthResponse {
  token: string;
  user: AuthUser;
}

export async function login(payload: { email: string; password: string }) {
  const { data } = await api.post<AuthResponse>("/auth/login", payload);
  return data;
}

export async function register(payload: { name: string; email: string; password: string }) {
  const { data } = await api.post<AuthResponse>("/auth/register", payload);
  return data;
}

export async function fetchMe() {
  const { data } = await api.get<{ user: AuthUser }>("/auth/me");
  return data.user;
}

