import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, authCookieOptions } from "@/lib/server/utils/authToken";

export async function POST() {
  const response = NextResponse.json({ success: true, data: null });
  const opts = authCookieOptions();
  response.cookies.set(AUTH_COOKIE_NAME, "", { ...opts, maxAge: 0 });
  return response;
}
