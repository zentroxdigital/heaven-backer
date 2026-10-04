import { connectDB } from "@/lib/server/config/db";
import { getProductModel } from "@/lib/server/models/Product";
import { requireAdmin } from "@/lib/server/utils/withAuth";
import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";

export async function POST() {
  try {
    await requireAdmin();
    await connectDB();
    const Product = getProductModel();
    const result = await Product.updateMany(
      { status: "draft" },
      { $set: { status: "active" } }
    );
    return successResponse({ updated: result.modifiedCount });
  } catch (error) {
    return errorResponse(error);
  }
}
