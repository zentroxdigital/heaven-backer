import { NextRequest } from "next/server";
import { listUsers as listUsersFromDatabase } from "@/lib/server/models/User";
import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";
import { requireSuperAdmin } from "@/lib/server/utils/withAuth";
import { listUsersQuerySchema } from "@/lib/server/validators/userValidators";

export async function GET(request: NextRequest) {
  try {
    await requireSuperAdmin();
    const searchParams = request.nextUrl.searchParams;
    const input = listUsersQuerySchema.parse(Object.fromEntries(searchParams.entries()));

    const { items, total } = await listUsersFromDatabase(input);

    return successResponse(items, {
      page: input.page,
      limit: input.limit,
      total,
      totalPages: Math.ceil(total / input.limit),
    });
  } catch (error) {
    return errorResponse(error);
  }
}
