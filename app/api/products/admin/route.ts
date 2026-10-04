import { NextRequest } from "next/server";
import { connectDB } from "@/lib/server/config/db";
import { getProductModel, toProduct } from "@/lib/server/models/Product";
import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";
import { requireAdmin } from "@/lib/server/utils/withAuth";

/* ------------------------------------------------------------------ */
/*  GET /api/products/admin — admin product list                       */
/* ------------------------------------------------------------------ */

export async function GET(request: NextRequest) {
  try {
    await requireAdmin();
    await connectDB();

    const searchParams = request.nextUrl.searchParams;
    const search = searchParams.get("search") || undefined;
    const pageNum = Number(searchParams.get("page") ?? 1);
    const limitNum = Number(searchParams.get("limit") ?? 20);

    const filter: Record<string, unknown> = {};

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { productCode: { $regex: search, $options: "i" } },
      ];
    }

    const offset = (pageNum - 1) * limitNum;
    const Product = getProductModel();

    const [docs, total] = await Promise.all([
      Product.find(filter)
        .populate("category", "name slug")
        .sort({ createdAt: -1 })
        .skip(offset)
        .limit(limitNum),
      Product.countDocuments(filter),
    ]);

    return successResponse(
      docs.map((doc) => toProduct(doc)),
      {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum),
      }
    );
  } catch (error) {
    return errorResponse(error);
  }
}
