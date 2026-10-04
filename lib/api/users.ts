import { api, apiFetchPaginated } from "./client";
import type { User, UserRole } from "@/lib/types";

export function fetchMe() {
  return api.get<User>("/users/me", { auth: true });
}

export function updateMe(payload: Partial<Pick<User, "name" | "phone" | "address">>) {
  return api.patch<User>("/users/me", payload, { auth: true });
}

export function fetchUsers(filters: { search?: string; role?: UserRole; page?: number; limit?: number } = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "") params.set(key, String(value));
  });
  const qs = params.toString();
  return apiFetchPaginated<User[]>(`/users${qs ? `?${qs}` : ""}`, { auth: true });
}

export function updateUserRole(id: string, role: UserRole) {
  return api.patch<User>(`/users/${id}/role`, { role }, { auth: true });
}
