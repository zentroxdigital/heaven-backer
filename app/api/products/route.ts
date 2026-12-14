import { NextRequest } from "next/server";
import { connectDB } from "@/lib/server/config/db";
import {
  FlavorSizePrice,
  getProductModel,
  isSizeOrderable,
  ProductSize,
  toProduct,
} from "@/lib/server/models/Product";
import {
  categoryExists,
  findCategoryBySlug,
} from "@/lib/server/models/Category";
import { ApiError } from "@/lib/server/utils/ApiError";
import { slugify } from "@/lib/server/utils/slugify";
import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";
import { requireAdmin } from "@/lib/server/utils/withAuth";
import {
  listProductsQuerySchema,
  createProductSchema,
} from "@/lib/server/validators/productValidators";

/* ------------------------------------------------------------------ */
/*  Shared helpers                                                     */
/* ------------------------------------------------------------------ */

type SortSpec = Record<string, 1 | -1>;

const SORT_MAP: Record<string, SortSpec> = {
  price_asc: { price: 1, createdAt: -1 },
  price_desc: { price: -1, createdAt: -1 },
  newest: { createdAt: -1 },
  best_seller: { salesCount: -1, createdAt: -1 },
};

function validateDiscount(
  price: number,
  discountPrice: number | undefined
): void {
  if (discountPrice !== undefined && discountPrice >= price) {
    throw ApiError.badRequest(
      "Discount price must be lower than the regular price"
    );
  }
}

function resolveSizePricing(
  sizes: ProductSize[],
  flavors: string[],
  flavorPriceMatrix: FlavorSizePrice[],
  fallbackPrice: number,
  minimumSize: string | null
): { price: number; servingSizes: string[] } {
  if (sizes.length === 0)
    return { price: fallbackPrice, servingSizes: [] };
  const orderableSizes = sizes.filter((size) =>
    isSizeOrderable(sizes, minimumSize ?? undefined, size.label)
  );
  const pricedSizes = orderableSizes.length ? orderableSizes : sizes;

  let candidatePrices: number[];
  if (flavorPriceMatrix.length > 0 && flavors.length > 0) {
    candidatePrices = pricedSizes.flatMap((size) =>
      flavors.map((flavor) => {
        const override = flavorPriceMatrix.find(
          (entry) =>
            entry.flavor.toLowerCase() === flavor.toLowerCase() &&
            entry.size.toLowerCase() === size.label.toLowerCase()
        );
        return override ? override.price : size.price;
      })
    );
  } else {
    candidatePrices = pricedSizes.map((size) => size.price);
  }

  return {
    price: Math.min(...candidatePrices),
    servingSizes: sizes.map((size) => size.label),
  };
}

function resolveFlavorPriceMatrix(
  sizes: ProductSize[],
  flavors: string[],
  matrix: FlavorSizePrice[]
): FlavorSizePrice[] {
  const resolved = new Map<string, FlavorSizePrice>();
  for (const entry of matrix) {
    const flavor = flavors.find(
      (f) => f.toLowerCase() === entry.flavor.toLowerCase()
    );
    const size = sizes.find(
      (s) => s.label.toLowerCase() === entry.size.toLowerCase()
    );
    if (!flavor || !size) {
      throw ApiError.badRequest(
        "Flavor price entries must reference the product's own flavors and sizes"
      );
    }
    resolved.set(
      `${flavor.toLowerCase()}::${size.label.toLowerCase()}`,
      { flavor, size: size.label, price: entry.price }
    );
  }
  return Array.from(resolved.values());
}

function resolveMinimumSize(
  sizes: ProductSize[],
  minimumSize: string | null | undefined
): string | null {
  if (!minimumSize) return null;
  const match = sizes.find(
    (size) => size.label.toLowerCase() === minimumSize.toLowerCase()
  );
  if (!match) {
    throw ApiError.badRequest(
      "Minimum order size must match one of the product's sizes"
    );
  }
  return match.label;
}

/* ------------------------------------------------------------------ */
/*  GET /api/products — storefront list                                */
/* ------------------------------------------------------------------ */

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const searchParams = request.nextUrl.searchParams;
    const input = listProductsQuerySchema.parse(
      Object.fromEntries(searchParams.entries())
    );

    // Build Mongoose filter
    const filter: Record<string, unknown> = {
      status: input.status ?? "active",
    };

    if (input.search) {
      filter.title = { $regex: input.search, $options: "i" };
    }
    if (input.category) {
      const categoryDoc = await findCategoryBySlug(input.category);
      if (categoryDoc) {
        filter.category = categoryDoc._id;
      } else {
        // No matching category — return empty result
        return successResponse([], {
          page: input.page,
          limit: input.limit,
          total: 0,
          totalPages: 0,
        });
      }
    }
    if (input.productType) {
      filter.productType = input.productType;
    }
    if (input.servingSize) {
      filter.servingSizes = input.servingSize;
    }
    if (input.flavor) {
      filter.flavors = input.flavor;
    }
    if (typeof input.isFeatured === "boolean") {
      filter.isFeatured = input.isFeatured;
    }
    if (typeof input.isWeeklyOffer === "boolean") {
      filter.isWeeklyOffer = input.isWeeklyOffer;
    }
    if (input.minPrice !== undefined || input.maxPrice !== undefined) {
      const priceFilter: Record<string, number> = {};
      if (input.minPrice !== undefined) priceFilter.$gte = input.minPrice;
      if (input.maxPrice !== undefined) priceFilter.$lte = input.maxPrice;
      filter.price = priceFilter;
    }

    const offset = (input.page - 1) * input.limit;
    const sort = SORT_MAP[input.sort] ?? SORT_MAP.newest;
    const Product = getProductModel();

    const [docs, total] = await Promise.all([
      Product.find(filter)
        .populate("category", "name slug")
        .sort(sort)
        .skip(offset)
        .limit(input.limit),
      Product.countDocuments(filter),
    ]);

    return successResponse(
      docs.map((doc) => toProduct(doc)),
      {
        page: input.page,
        limit: input.limit,
        total,
        totalPages: Math.ceil(total / input.limit),
      }
    );
  } catch (error) {
    return errorResponse(error);
  }
}

/* ------------------------------------------------------------------ */
/*  POST /api/products — create product (admin)                        */
/* ------------------------------------------------------------------ */

export async function POST(request: NextRequest) {
  try {
    await requireAdmin();
    await connectDB();
    const payload = createProductSchema.parse(await request.json());

    const title = payload.title.trim();
    const slug = slugify(title);
    const productCode = payload.productCode?.trim() || null;
    const minimumSize = resolveMinimumSize(payload.sizes, payload.minimumSize);
    const flavorPriceMatrix = resolveFlavorPriceMatrix(
      payload.sizes,
      payload.flavors,
      payload.flavorPriceMatrix
    );
    const { price, servingSizes } = resolveSizePricing(
      payload.sizes,
      payload.flavors,
      flavorPriceMatrix,
      payload.price,
      minimumSize
    );

    validateDiscount(
      price,
      payload.sizes.length ? undefined : payload.discountPrice
    );
    if (!(await categoryExists(payload.category))) {
      throw ApiError.badRequest("Category not found");
    }

    const Product = getProductModel();

    const existing = await Product.findOne({ slug }).select("_id").lean();
    if (existing) {
      throw ApiError.conflict("A product with this title already exists");
    }

    if (payload.isWeeklyOffer) {
      const weeklyOfferCount = await Product.countDocuments({ isWeeklyOffer: true });
      if (weeklyOfferCount >= 3) {
        throw ApiError.badRequest("Only 3 products can be marked for the Weekly Offer at a time");
      }
    }

    try {
      const doc = await Product.create({
        title,
        slug,
        productCode,
        description: payload.description,
        price,
        discountPrice: payload.sizes.length ? null : (payload.discountPrice ?? null),
        designCharge: payload.designCharge ?? null,
        category: payload.category,
        productType: payload.productType,
        servingSizes,
        sizes: payload.sizes,
        minimumSize,
        flavors: payload.flavors,
        flavorPriceMatrix,
        stock: payload.stock,
        images: payload.images,
        videoUrl: payload.videoUrl ?? null,
        isFeatured: payload.isFeatured,
        isWeeklyOffer: payload.isWeeklyOffer,
        status: payload.status,
      });
      await doc.populate("category", "name slug");
      return successResponse(toProduct(doc), undefined, 201);
    } catch (error) {
      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        (error as { code: number }).code === 11000
      ) {
        const keyPattern = (error as { keyPattern?: Record<string, unknown> })
          .keyPattern;
        if (keyPattern && "productCode" in keyPattern) {
          throw ApiError.conflict("A product with this code already exists");
        }
        throw ApiError.conflict("A product with this title already exists");
      }
      throw error;
    }
  } catch (error) {
    return errorResponse(error);
  }
}
