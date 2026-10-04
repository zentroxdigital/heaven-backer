import { connectDB } from "@/lib/server/config/db";
import { getOrderModel, toOrder } from "@/lib/server/models/Order";
import { ApiError } from "@/lib/server/utils/ApiError";
import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ orderId: string }> }
) {
  try {
    await connectDB();
    const { orderId } = await params;

    const doc = await getOrderModel().findOne({ orderId });
    if (!doc) throw ApiError.notFound("Order not found");

    return successResponse(toOrder(doc as any));
  } catch (error) {
    return errorResponse(error);
  }
}
