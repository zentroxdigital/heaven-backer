import { NextRequest } from "next/server";
import { connectDB } from "@/lib/server/config/db";
import { getDeliveryAreaModel } from "@/lib/server/models/DeliveryArea";
import { ApiError } from "@/lib/server/utils/ApiError";
import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";
import { requireAdmin } from "@/lib/server/utils/withAuth";
import { updateDeliveryAreaSchema } from "@/lib/server/validators/deliveryAreaValidators";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireAdmin();
    await connectDB();
    const { id } = await params;
    const update = updateDeliveryAreaSchema.parse(await request.json());

    const M = getDeliveryAreaModel();
    const doc = await M.findById(id);
    if (!doc) throw ApiError.notFound("Delivery area not found");

    if (update.name !== undefined) doc.name = update.name.trim();
    if (update.charge !== undefined) doc.charge = update.charge;
    if (update.isActive !== undefined) doc.isActive = update.isActive;

    await doc.save();
    return successResponse(doc.toJSON());
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireAdmin();
    await connectDB();
    const { id } = await params;

    const deleted = await getDeliveryAreaModel().findByIdAndDelete(id);
    if (!deleted) throw ApiError.notFound("Delivery area not found");
    return successResponse(null);
  } catch (error) {
    return errorResponse(error);
  }
}
