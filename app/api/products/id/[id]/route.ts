import { NextRequest } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/server/config/db";
import { getProductModel, toProduct } from "@/lib/server/models/Product";
import { ApiError } from "@/lib/server/utils/ApiError";
import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";

/* ------------------------------------------------------------------ */
/*  GET /api/products/id/[id] — get product by ID                      */
/* ------------------------------------------------------------------ */

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw ApiError.notFound("Product not found");
    }

    await connectDB();
    const doc = await getProductModel()
      .findById(id)
      .populate("category", "name slug");

    if (!doc) throw ApiError.notFound("Product not found");
    return successResponse(toProduct(doc));
  } catch (error) {
    return errorResponse(error);
  }
}
