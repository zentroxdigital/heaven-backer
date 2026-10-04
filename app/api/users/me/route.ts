import { NextRequest } from "next/server";
import { updateUserProfile } from "@/lib/server/models/User";
import { ApiError } from "@/lib/server/utils/ApiError";
import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";
import { requireAuth } from "@/lib/server/utils/withAuth";
import { updateProfileSchema } from "@/lib/server/validators/userValidators";

export async function GET() {
  try {
    const user = await requireAuth();
    return successResponse(user);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const user = await requireAuth();
    const body = updateProfileSchema.parse(await request.json());

    const updated = await updateUserProfile(user._id, body);
    if (!updated) throw ApiError.notFound("User not found");

    return successResponse(updated);
  } catch (error) {
    return errorResponse(error);
  }
}
