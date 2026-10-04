import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createUser, findUserByEmailWithPassword } from "@/lib/server/models/User";
import { ApiError } from "@/lib/server/utils/ApiError";
import { signAuthToken, authCookieOptions, AUTH_COOKIE_NAME } from "@/lib/server/utils/authToken";
import { errorResponse } from "@/lib/server/utils/apiResponse";
import { registerSchema } from "@/lib/server/validators/authValidators";
import { checkRateLimit, rateLimitResponse, getClientIp } from "@/lib/server/utils/rateLimit";

const BCRYPT_ROUNDS = 12;

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const { allowed } = checkRateLimit(`auth:${ip}`, 900_000, 20);
    if (!allowed) return rateLimitResponse();

    const body = registerSchema.parse(await request.json());
    const normalizedEmail = body.email.trim().toLowerCase();

    const existingUser = await findUserByEmailWithPassword(normalizedEmail);
    if (existingUser) throw ApiError.conflict("An account with this email already exists");

    const passwordHash = await bcrypt.hash(body.password, BCRYPT_ROUNDS);

    const user = await createUser({
      name: body.name,
      email: normalizedEmail,
      passwordHash,
      ...(body.phone ? { phone: body.phone } : {}),
      role: "customer",
    });

    const token = await signAuthToken(user._id);
    const cookieOpts = authCookieOptions();
    const response = NextResponse.json({ success: true, data: user }, { status: 201 });
    response.cookies.set(AUTH_COOKIE_NAME, token, cookieOpts);

    return response;
  } catch (error) {
    return errorResponse(error);
  }
}
