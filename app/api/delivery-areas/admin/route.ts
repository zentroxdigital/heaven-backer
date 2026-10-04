import { connectDB } from "@/lib/server/config/db";
import { getDeliveryAreaModel } from "@/lib/server/models/DeliveryArea";
import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";
import { requireAdmin } from "@/lib/server/utils/withAuth";

export async function GET() {
  try {
    await requireAdmin();
    await connectDB();
    const docs = await getDeliveryAreaModel().find().sort({ isActive: -1, name: 1 });
    return successResponse(docs.map((d) => d.toJSON()));
  } catch (error) {
    return errorResponse(error);
  }
}
