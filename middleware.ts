import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const ADMIN_LOGIN_PATH = "/admin/login";
const COOKIE_NAME = process.env.AUTH_COOKIE_NAME || "heaven_bakers_session";
const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "");

function loginRedirect(request: NextRequest): NextResponse {
  return NextResponse.redirect(new URL(ADMIN_LOGIN_PATH, request.url));
}

function accountLoginRedirect(request: NextRequest): NextResponse {
  const url = new URL("/login", request.url);
  url.searchParams.set("redirect", request.nextUrl.pathname);
  return NextResponse.redirect(url);
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAdminRoute = pathname.startsWith("/admin") && pathname !== ADMIN_LOGIN_PATH;
  const isAccountRoute = pathname.startsWith("/account");

  if (!isAdminRoute && !isAccountRoute) {
    return NextResponse.next();
  }

  const token = request.cookies.get(COOKIE_NAME)?.value;
  if (!token) return isAdminRoute ? loginRedirect(request) : accountLoginRedirect(request);

  try {
    await jwtVerify(token, JWT_SECRET, {
      algorithms: ["HS256"],
      issuer: "heaven-bakers-api",
      audience: "heaven-bakers-web",
    });

    return NextResponse.next();
  } catch {
    return isAdminRoute ? loginRedirect(request) : accountLoginRedirect(request);
  }
}

export const config = {
  matcher: ["/admin/:path*", "/account/:path*"],
};
