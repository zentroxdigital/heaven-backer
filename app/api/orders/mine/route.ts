import { NextRequest } from "next/server";
import { connectDB } from "@/lib/server/config/db";
import { getOrderModel, toOrder } from "@/lib/server/models/Order";
import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";
import { requireAuth } from "@/lib/server/utils/withAuth";
import { myOrdersQuerySchema } from "@/lib/server/validators/orderValidators";

export async function GET(request: NextRequest) {
  try {
    const user = await requireAuth();
    await connectDB();

    const searchParams = request.nextUrl.searchParams;
    const { page, limit } = myOrdersQuerySchema.parse(
      Object.fromEntries(searchParams.entries())
    );
    const offset = (page - 1) * limit;
    const Order = getOrderModel();

    const [docs, total] = await Promise.all([
      Order.find({ user: user._id })
        .sort({ createdAt: -1 })
        .skip(offset)
        .limit(limit),
      Order.countDocuments({ user: user._id }),
    ]);

    return successResponse(
      docs.map((doc) => toOrder(doc as any)),
      { page, limit, total, totalPages: Math.ceil(total / limit) }
    );
  } catch (error) {
    return errorResponse(error);
  }
}
