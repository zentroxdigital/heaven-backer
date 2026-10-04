import { NextRequest } from "next/server";
import { connectDB } from "@/lib/server/config/db";
import { getProductModel, toProduct } from "@/lib/server/models/Product";
import { ApiError } from "@/lib/server/utils/ApiError";
import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";

/* ------------------------------------------------------------------ */
/*  GET /api/products/[param]/related — related products by slug       */
/* ------------------------------------------------------------------ */

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ param: string }> }
) {
  try {
    const { param } = await params;
    await connectDB();
    const Product = getProductModel();

    const product = await Product.findOne({ slug: param }).select(
      "_id category"
    );
    if (!product) throw ApiError.notFound("Product not found");

    const relatedDocs = await Product.find({
      _id: { $ne: product._id },
      category: product.category,
      status: "active",
    })
      .populate("category", "name slug")
      .sort({ createdAt: -1 })
      .limit(8);

    return successResponse(relatedDocs.map((doc) => toProduct(doc)));
  } catch (error) {
    return errorResponse(error);
  }
}
