import { headers, cookies } from "next/headers";
import { extractAuthToken, verifyAuthToken } from "./authToken";
import { findUserById, IUser } from "../models/User";
import { ApiError } from "./ApiError";

export async function getAuthUser(): Promise<IUser | null> {
  try {
    const headerStore = await headers();
    const cookieHeader = headerStore.get("cookie");
    const authorizationHeader = headerStore.get("authorization");

    const token = extractAuthToken(cookieHeader, authorizationHeader);
    const userId = await verifyAuthToken(token);
    return await findUserById(userId);
  } catch {
    return null;
  }
}

export async function requireAuth(): Promise<IUser> {
  const headerStore = await headers();
  const cookieHeader = headerStore.get("cookie");
  const authorizationHeader = headerStore.get("authorization");

  const token = extractAuthToken(cookieHeader, authorizationHeader);
  const userId = await verifyAuthToken(token);
  const user = await findUserById(userId);

  if (!user) throw ApiError.unauthorized("User not found");
  return user;
}

export async function requireAdmin(): Promise<IUser> {
  const user = await requireAuth();
  if (user.role !== "admin" && user.role !== "super_admin") {
    throw ApiError.forbidden("Admin access required");
  }
  return user;
}

export async function requireSuperAdmin(): Promise<IUser> {
  const user = await requireAuth();
  if (user.role !== "super_admin") {
    throw ApiError.forbidden("Super admin access required");
  }
  return user;
}
