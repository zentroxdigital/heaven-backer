import { jwtVerify, SignJWT } from "jose";
import { env } from "../config/env";
import { ApiError } from "./ApiError";

const JWT_ISSUER = "heaven-bakers-api";
const JWT_AUDIENCE = "heaven-bakers-web";

export function getAuthCookieName(): string {
  return env.authCookieName;
}

export const AUTH_COOKIE_NAME = env.authCookieName;

function jwtSecret(): Uint8Array {
  return new TextEncoder().encode(env.jwtSecret);
}

export interface AuthCookieOptions {
  httpOnly: boolean;
  secure: boolean;
  sameSite: "lax" | "strict" | "none";
  path: string;
  maxAge: number;
  domain?: string;
}

export function authCookieOptions(): AuthCookieOptions {
  const value = String(env.authCookieSameSite).toLowerCase();
  const sameSite: "lax" | "strict" | "none" =
    value === "strict" || value === "none" ? value : "lax";

  return {
    httpOnly: true,
    secure: env.authCookieSecure,
    sameSite,
    path: "/",
    maxAge: Math.floor(env.authCookieMaxAgeMs / 1000),
    ...(env.authCookieDomain ? { domain: env.authCookieDomain } : {}),
  };
}

export async function signAuthToken(userId: string): Promise<string> {
  return new SignJWT({})
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setSubject(userId)
    .setIssuer(JWT_ISSUER)
    .setAudience(JWT_AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(env.jwtExpiresIn)
    .sign(jwtSecret());
}

export async function verifyAuthToken(token: string): Promise<string> {
  try {
    const { payload } = await jwtVerify(token, jwtSecret(), {
      algorithms: ["HS256"],
      issuer: JWT_ISSUER,
      audience: JWT_AUDIENCE,
    });

    if (!payload.sub) throw new Error("Token subject is missing");
    return payload.sub;
  } catch {
    throw ApiError.unauthorized("Invalid or expired session token");
  }
}

export function extractAuthToken(cookieHeader: string | null, authorizationHeader: string | null): string {
  if (authorizationHeader?.startsWith("Bearer ")) {
    const bearerToken = authorizationHeader.slice("Bearer ".length).trim();
    if (bearerToken) return bearerToken;
  }

  if (cookieHeader) {
    for (const part of cookieHeader.split(";")) {
      const separatorIndex = part.indexOf("=");
      if (separatorIndex < 0) continue;

      const key = part.slice(0, separatorIndex).trim();
      if (key !== AUTH_COOKIE_NAME) continue;

      const value = part.slice(separatorIndex + 1).trim();
      try {
        return decodeURIComponent(value);
      } catch {
        return value;
      }
    }
  }

  throw ApiError.unauthorized("Authentication required");
}
