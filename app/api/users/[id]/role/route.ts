import { NextRequest } from "next/server";
import { updateUserRole as updateRoleInDatabase } from "@/lib/server/models/User";
import { ApiError } from "@/lib/server/utils/ApiError";
import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";
import { requireSuperAdmin } from "@/lib/server/utils/withAuth";
import { updateUserRoleSchema } from "@/lib/server/validators/userValidators";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const currentUser = await requireSuperAdmin();
    const { id } = await params;
    const { role } = updateUserRoleSchema.parse(await request.json());

    if (currentUser._id === id && role !== "super_admin") {
      throw ApiError.badRequest("You cannot demote your own account");
    }

    const user = await updateRoleInDatabase(id, role);
    if (!user) throw ApiError.notFound("User not found");

    return successResponse(user);
  } catch (error) {
    return errorResponse(error);
  }
}
