import { z } from "zod";

const productTypeEnum = z.enum(["cake", "pastry", "dessert", "savory"]);
const statusEnum = z.enum(["active", "draft", "out_of_stock"]);

const productSizeSchema = z.object({
  label: z.string().trim().min(1, "Size name is required").max(30),
  price: z.coerce.number().positive("Size price must be greater than 0"),
});

const sizesSchema = z
  .array(productSizeSchema)
  .default([])
  .refine(
    (sizes) => new Set(sizes.map((size) => size.label.toLowerCase())).size === sizes.length,
    { message: "Size names must be unique" }
  );

const flavorPriceMatrixSchema = z.array(
  z.object({
    flavor: z.string().trim().min(1),
    size: z.string().trim().min(1),
    price: z.coerce.number().positive("Price must be greater than 0"),
  })
).default([]);

export const createProductSchema = z.object({
  title: z.string().min(2).max(160),
  productCode: z.string().trim().min(1).max(40).optional().nullable(),
  description: z.string().min(10),
  price: z.coerce.number().positive(),
  discountPrice: z.coerce.number().positive().optional(),
  designCharge: z.coerce.number().positive("Design charge must be greater than 0").optional().nullable(),
  category: z.string().min(1, "Category is required"),
  productType: productTypeEnum,
  sizes: sizesSchema,
  minimumSize: z.string().trim().min(1).max(30).optional().nullable(),
  flavors: z.array(z.string().min(1)).default([]),
  flavorPriceMatrix: flavorPriceMatrixSchema,
  stock: z.coerce.number().int().min(0),
  images: z.array(z.string().url()).min(1, "At least one image is required"),
  videoUrl: z.string().url().optional(),
  isFeatured: z.boolean().optional().default(false),
  isWeeklyOffer: z.boolean().optional().default(false),
  status: statusEnum.optional().default("active"),
});

export const updateProductSchema = createProductSchema.partial();

export const listProductsQuerySchema = z.object({
  search: z.string().optional(),
  category: z.string().optional(),
  productType: productTypeEnum.optional(),
  servingSize: z.string().optional(),
  flavor: z.string().optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  status: statusEnum.optional(),
  isFeatured: z
    .enum(["true", "false"])
    .transform((v) => v === "true")
    .optional(),
  isWeeklyOffer: z
    .enum(["true", "false"])
    .transform((v) => v === "true")
    .optional(),
  sort: z.enum(["price_asc", "price_desc", "newest", "best_seller"]).optional().default("newest"),
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
});
