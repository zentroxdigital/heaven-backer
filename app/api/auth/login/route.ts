import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { findUserByEmailWithPassword, IUser } from "@/lib/server/models/User";
import { ApiError } from "@/lib/server/utils/ApiError";
import { signAuthToken, authCookieOptions, AUTH_COOKIE_NAME } from "@/lib/server/utils/authToken";
import { errorResponse } from "@/lib/server/utils/apiResponse";
import { loginSchema } from "@/lib/server/validators/authValidators";
import { checkRateLimit, rateLimitResponse, getClientIp } from "@/lib/server/utils/rateLimit";

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const { allowed } = checkRateLimit(`auth:${ip}`, 900_000, 20);
    if (!allowed) return rateLimitResponse();

    const body = loginSchema.parse(await request.json());
    const user = await findUserByEmailWithPassword(body.email.trim().toLowerCase());

    if (!user || !(await bcrypt.compare(body.password, user.passwordHash))) {
      throw ApiError.unauthorized("Invalid email or password");
    }

    const publicUser: IUser = {
      _id: user._id,
      name: user.name,
      email: user.email,
      ...(user.phone ? { phone: user.phone } : {}),
      role: user.role,
      ...(user.address ? { address: user.address } : {}),
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    const token = await signAuthToken(publicUser._id);
    const cookieOpts = authCookieOptions();
    const response = NextResponse.json({ success: true, data: publicUser });
    response.cookies.set(AUTH_COOKIE_NAME, token, cookieOpts);

    return response;
  } catch (error) {
    return errorResponse(error);
  }
}
