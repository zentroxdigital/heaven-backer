import { NextRequest } from "next/server";
import { connectDB } from "@/lib/server/config/db";
import { getCategoryModel, listCategories } from "@/lib/server/models/Category";
import { ApiError } from "@/lib/server/utils/ApiError";
import { slugify } from "@/lib/server/utils/slugify";
import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";
import { requireAdmin } from "@/lib/server/utils/withAuth";
import { createCategorySchema } from "@/lib/server/validators/categoryValidators";

export async function GET() {
  try {
    const categories = await listCategories();
    return successResponse(categories);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAdmin();
    await connectDB();
    const body = createCategorySchema.parse(await request.json());

    const name = body.name.trim();
    const slug = slugify(name);

    const M = getCategoryModel();
    const existing = await M.findOne({ slug });
    if (existing) throw ApiError.conflict("A category with this name already exists");

    const doc = await M.create({
      name,
      slug,
      image: body.image,
      description: body.description,
    });
    return successResponse(doc.toJSON(), undefined, 201);
  } catch (error) {
    return errorResponse(error);
  }
}
