import { NextRequest } from "next/server";
import { connectDB } from "@/lib/server/config/db";
import { getCategoryModel } from "@/lib/server/models/Category";
import { getProductModel } from "@/lib/server/models/Product";
import { ApiError } from "@/lib/server/utils/ApiError";
import { slugify } from "@/lib/server/utils/slugify";
import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";
import { requireAdmin } from "@/lib/server/utils/withAuth";
import { updateCategorySchema } from "@/lib/server/validators/categoryValidators";

export async function GET(_request: NextRequest, { params }: { params: Promise<{ param: string }> }) {
  try {
    await connectDB();
    const { param } = await params;
    const doc = await getCategoryModel().findOne({ slug: param });
    if (!doc) throw ApiError.notFound("Category not found");
    return successResponse(doc.toJSON());
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ param: string }> }) {
  try {
    await requireAdmin();
    await connectDB();
    const { param: id } = await params;
    const update = updateCategorySchema.parse(await request.json());

    const M = getCategoryModel();
    const current = await M.findById(id);
    if (!current) throw ApiError.notFound("Category not found");

    if (update.name !== undefined) {
      current.name = update.name.trim();
      current.slug = slugify(current.name);
    }
    if (update.image !== undefined) current.image = update.image;
    if (update.description !== undefined) current.description = update.description;

    await current.save();
    return successResponse(current.toJSON());
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ param: string }> }) {
  try {
    await requireAdmin();
    await connectDB();
    const { param: id } = await params;

    const inUse = await getProductModel().countDocuments({ category: id });
    if (inUse > 0) {
      throw ApiError.conflict("Cannot delete a category that still has products assigned to it");
    }

    const deleted = await getCategoryModel().findByIdAndDelete(id);
    if (!deleted) throw ApiError.notFound("Category not found");
    return successResponse(null);
  } catch (error) {
    return errorResponse(error);
  }
}
