import type { User } from "@/lib/types";
import { api } from "./client";

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export function register(payload: RegisterPayload) {
  return api.post<User>("/auth/register", payload);
}

export function login(payload: LoginPayload) {
  return api.post<User>("/auth/login", payload);
}

export function logout() {
  return api.post<null>("/auth/logout");
}

export function fetchCurrentUser() {
  return api.get<User>("/auth/me", { auth: true });
}
