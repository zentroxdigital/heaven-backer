import { connectDB } from "@/lib/server/config/db";
import { getOrderModel, toOrder } from "@/lib/server/models/Order";
import { ApiError } from "@/lib/server/utils/ApiError";
import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";
import { requireAdmin } from "@/lib/server/utils/withAuth";
import { updateOrderStatusSchema } from "@/lib/server/validators/orderValidators";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ orderId: string }> }
) {
  try {
    await requireAdmin();
    await connectDB();
    const { orderId } = await params;
    const { orderStatus, paymentStatus } = updateOrderStatusSchema.parse(
      await request.json()
    );

    const Order = getOrderModel();
    const doc = await Order.findById(orderId);
    if (!doc) throw ApiError.notFound("Order not found");

    const update: Record<string, unknown> = {};
    const push: Record<string, unknown> = {};

    if (orderStatus) {
      update.orderStatus = orderStatus;
      if (orderStatus !== doc.orderStatus) {
        push.statusHistory = { status: orderStatus, changedAt: new Date() };
      }
    }
    if (paymentStatus) {
      update.paymentStatus = paymentStatus;
    }

    if (Object.keys(update).length === 0) {
      return successResponse(toOrder(doc as any));
    }

    const updated = await Order.findByIdAndUpdate(
      orderId,
      {
        $set: update,
        ...(Object.keys(push).length > 0 ? { $push: push } : {}),
      },
      { new: true }
    );
    if (!updated) throw ApiError.notFound("Order not found");

    return successResponse(toOrder(updated as any));
  } catch (error) {
    return errorResponse(error);
  }
}
