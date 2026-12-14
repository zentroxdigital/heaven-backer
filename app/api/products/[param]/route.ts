import { NextRequest } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/server/config/db";
import {
  FlavorSizePrice,
  getProductModel,
  isSizeOrderable,
  ProductSize,
  toProduct,
} from "@/lib/server/models/Product";
import { categoryExists } from "@/lib/server/models/Category";
import { ApiError } from "@/lib/server/utils/ApiError";
import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";
import { requireAdmin } from "@/lib/server/utils/withAuth";
import { updateProductSchema } from "@/lib/server/validators/productValidators";

/* ------------------------------------------------------------------ */
/*  Shared helpers                                                     */
/* ------------------------------------------------------------------ */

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
/*  GET /api/products/[param] — get product by slug                    */
/* ------------------------------------------------------------------ */

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ param: string }> }
) {
  try {
    const { param } = await params;
    await connectDB();

    const doc = await getProductModel()
      .findOne({ slug: param })
      .populate("category", "name slug");

    if (!doc) throw ApiError.notFound("Product not found");
    return successResponse(toProduct(doc));
  } catch (error) {
    return errorResponse(error);
  }
}

/* ------------------------------------------------------------------ */
/*  PATCH /api/products/[param] — update product (admin, param = id)   */
/* ------------------------------------------------------------------ */

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ param: string }> }
) {
  try {
    await requireAdmin();
    const { param: id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw ApiError.notFound("Product not found");
    }

    await connectDB();
    const Product = getProductModel();

    const existingDoc = await Product.findById(id);
    if (!existingDoc) throw ApiError.notFound("Product not found");
    const existing = toProduct(existingDoc);

    const update = updateProductSchema.parse(await request.json());

    const nextSizes = update.sizes ?? existing.sizes;
    const nextFlavors = update.flavors ?? existing.flavors;
    const fallbackPrice = update.price ?? existing.price;

    // Resolve the minimum-order-size field.
    let nextMinimumSize: string | null | undefined;
    if (Object.prototype.hasOwnProperty.call(update, "minimumSize")) {
      nextMinimumSize = resolveMinimumSize(nextSizes, update.minimumSize);
    } else if (update.sizes !== undefined && existing.minimumSize) {
      const stillValid = nextSizes.some(
        (size) =>
          size.label.toLowerCase() === existing.minimumSize!.toLowerCase()
      );
      nextMinimumSize = stillValid ? undefined : null;
    }
    const effectiveMinimumSize =
      nextMinimumSize !== undefined
        ? nextMinimumSize
        : existing.minimumSize ?? null;

    // Resolve the flavor-price matrix.
    let nextFlavorPriceMatrix: FlavorSizePrice[] | undefined;
    if (update.flavorPriceMatrix !== undefined) {
      nextFlavorPriceMatrix = resolveFlavorPriceMatrix(
        nextSizes,
        nextFlavors,
        update.flavorPriceMatrix
      );
    } else if (
      (update.sizes !== undefined || update.flavors !== undefined) &&
      existing.flavorPriceMatrix.length > 0
    ) {
      const filtered = existing.flavorPriceMatrix.filter(
        (entry) =>
          nextFlavors.some(
            (f) => f.toLowerCase() === entry.flavor.toLowerCase()
          ) &&
          nextSizes.some(
            (s) => s.label.toLowerCase() === entry.size.toLowerCase()
          )
      );
      nextFlavorPriceMatrix =
        filtered.length !== existing.flavorPriceMatrix.length
          ? filtered
          : undefined;
    }
    const effectiveFlavorPriceMatrix =
      nextFlavorPriceMatrix !== undefined
        ? nextFlavorPriceMatrix
        : existing.flavorPriceMatrix;

    const { price: nextPrice, servingSizes: nextServingSizes } =
      resolveSizePricing(
        nextSizes,
        nextFlavors,
        effectiveFlavorPriceMatrix,
        fallbackPrice,
        effectiveMinimumSize
      );
    const nextDiscountPrice = nextSizes.length
      ? undefined
      : Object.prototype.hasOwnProperty.call(update, "discountPrice")
      ? update.discountPrice
      : existing.discountPrice;
    validateDiscount(nextPrice, nextDiscountPrice);

    if (update.category && !(await categoryExists(update.category))) {
      throw ApiError.badRequest("Category not found");
    }

    // Build the $set and $unset operations.
    const setFields: Record<string, unknown> = {};
    const unsetFields: Record<string, 1> = {};

    if (update.title !== undefined) {
      setFields.title = update.title.trim();
    }
    if (update.productCode !== undefined) {
      const code = update.productCode?.trim() || null;
      if (code) {
        setFields.productCode = code;
      } else {
        unsetFields.productCode = 1;
      }
    }
    if (update.designCharge !== undefined) {
      if (update.designCharge !== null && update.designCharge !== undefined) {
        setFields.designCharge = update.designCharge;
      } else {
        unsetFields.designCharge = 1;
      }
    }
    if (update.description !== undefined) {
      setFields.description = update.description;
    }
    if (
      update.price !== undefined ||
      update.sizes !== undefined ||
      update.flavors !== undefined ||
      nextMinimumSize !== undefined ||
      nextFlavorPriceMatrix !== undefined
    ) {
      setFields.price = nextPrice;
    }
    if (nextSizes.length) {
      if (update.sizes !== undefined) unsetFields.discountPrice = 1;
    } else if (update.discountPrice !== undefined) {
      setFields.discountPrice = update.discountPrice;
    }
    if (update.category !== undefined) {
      setFields.category = update.category;
    }
    if (update.productType !== undefined) {
      setFields.productType = update.productType;
    }
    if (update.sizes !== undefined) {
      setFields.servingSizes = nextServingSizes;
      setFields.sizes = update.sizes;
    }
    if (nextMinimumSize !== undefined) {
      if (nextMinimumSize !== null) {
        setFields.minimumSize = nextMinimumSize;
      } else {
        unsetFields.minimumSize = 1;
      }
    }
    if (update.flavors !== undefined) {
      setFields.flavors = update.flavors;
    }
    if (nextFlavorPriceMatrix !== undefined) {
      setFields.flavorPriceMatrix = nextFlavorPriceMatrix;
    }
    if (update.stock !== undefined) {
      setFields.stock = update.stock;
    }
    if (update.images !== undefined) {
      setFields.images = update.images;
    }
    if (update.videoUrl !== undefined) {
      setFields.videoUrl = update.videoUrl;
    }
    if (update.isFeatured !== undefined) {
      setFields.isFeatured = update.isFeatured;
    }
    if (update.isWeeklyOffer !== undefined) {
      if (update.isWeeklyOffer && !existing.isWeeklyOffer) {
        const weeklyOfferCount = await Product.countDocuments({ isWeeklyOffer: true, _id: { $ne: id } });
        if (weeklyOfferCount >= 3) {
          throw ApiError.badRequest("Only 3 products can be marked for the Weekly Offer at a time");
        }
      }
      setFields.isWeeklyOffer = update.isWeeklyOffer;
    }
    if (update.status !== undefined) {
      setFields.status = update.status;
    }

    const hasSet = Object.keys(setFields).length > 0;
    const hasUnset = Object.keys(unsetFields).length > 0;

    if (!hasSet && !hasUnset) {
      return successResponse(existing);
    }

    const updateOps: Record<string, unknown> = {};
    if (hasSet) updateOps.$set = setFields;
    if (hasUnset) updateOps.$unset = unsetFields;

    try {
      const updatedDoc = await Product.findByIdAndUpdate(id, updateOps, {
        new: true,
      }).populate("category", "name slug");

      if (!updatedDoc) throw ApiError.notFound("Product not found");
      return successResponse(toProduct(updatedDoc));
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

/* ------------------------------------------------------------------ */
/*  DELETE /api/products/[param] — delete product (admin, param = id)  */
/* ------------------------------------------------------------------ */

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ param: string }> }
) {
  try {
    await requireAdmin();
    const { param: id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw ApiError.notFound("Product not found");
    }

    await connectDB();
    const doc = await getProductModel().findByIdAndDelete(id);

    if (!doc) throw ApiError.notFound("Product not found");
    return successResponse(null);
  } catch (error) {
    return errorResponse(error);
  }
}
