import { NextRequest } from "next/server";
import { connectDB } from "@/lib/server/config/db";
import { getOrderModel, toOrder } from "@/lib/server/models/Order";
import { ApiError } from "@/lib/server/utils/ApiError";
import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";
import { trackOrderQuerySchema } from "@/lib/server/validators/orderValidators";

// ---------------------------------------------------------------------------
// GET /api/orders/track?orderId=RCB-123&phone=01234567890
// ---------------------------------------------------------------------------
export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const searchParams = request.nextUrl.searchParams;
    const { orderId, phone } = trackOrderQuerySchema.parse(
      Object.fromEntries(searchParams.entries())
    );
    const normalizedPhone = phone.replace(/\D/g, "");

    // orderId is unique, so at most one document.  We match the phone by
    // stripping non-digit characters from both sides — faithful to the
    // original Postgres regexp_replace approach.
    const doc = await getOrderModel().findOne({ orderId: orderId.trim() });

    if (!doc) {
      throw ApiError.notFound(
        "We couldn't find an order with that order number and phone number"
      );
    }

    const storedPhoneDigits = (doc.customer?.phone ?? "").replace(/\D/g, "");
    if (storedPhoneDigits !== normalizedPhone) {
      throw ApiError.notFound(
        "We couldn't find an order with that order number and phone number"
      );
    }

    return successResponse(toOrder(doc as any));
  } catch (error) {
    return errorResponse(error);
  }
}
