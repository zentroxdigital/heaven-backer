import { NextRequest } from "next/server";
import { connectDB } from "@/lib/server/config/db";
import { findActiveDeliveryAreas, getDeliveryAreaModel } from "@/lib/server/models/DeliveryArea";
import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";
import { requireAdmin } from "@/lib/server/utils/withAuth";
import { createDeliveryAreaSchema } from "@/lib/server/validators/deliveryAreaValidators";

export async function GET() {
  try {
    const areas = await findActiveDeliveryAreas();
    return successResponse(areas);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAdmin();
    await connectDB();
    const body = createDeliveryAreaSchema.parse(await request.json());

    const doc = await getDeliveryAreaModel().create({
      name: body.name.trim(),
      charge: body.charge,
      isActive: body.isActive,
    });
    return successResponse(doc.toJSON(), undefined, 201);
  } catch (error) {
    return errorResponse(error);
  }
}
