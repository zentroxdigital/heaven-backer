import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";
import { requireAuth } from "@/lib/server/utils/withAuth";

export async function GET() {
  try {
    const user = await requireAuth();
    return successResponse(user);
  } catch (error) {
    return errorResponse(error);
  }
}
