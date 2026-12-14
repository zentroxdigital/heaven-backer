import mongoose, { Schema, Document, Model } from "mongoose";
import { connectDB } from "../config/db";
import { getCategoryModel as _ensureCategoryModel } from "./Category";

export type ProductType = "cake" | "pastry" | "dessert" | "savory";
export type ServingSize = string;
export type ProductStatus = "active" | "draft" | "out_of_stock";

export interface ProductSize {
  label: string;
  price: number;
}

export interface FlavorSizePrice {
  flavor: string;
  size: string;
  price: number;
}

export interface ProductCategorySummary {
  _id: string;
  name: string;
  slug: string;
}

export interface IProduct {
  _id: string;
  title: string;
  slug: string;
  productCode?: string;
  description: string;
  price: number;
  discountPrice?: number;
  designCharge?: number;
  category: string | ProductCategorySummary;
  productType: ProductType;
  servingSizes: ServingSize[];
  sizes: ProductSize[];
  minimumSize?: string;
  flavors: string[];
  flavorPriceMatrix: FlavorSizePrice[];
  stock: number;
  images: string[];
  videoUrl?: string;
  isFeatured: boolean;
  isWeeklyOffer: boolean;
  status: ProductStatus;
  salesCount: number;
  createdAt: Date;
  updatedAt: Date;
}

interface ProductDocument extends Document {
  title: string;
  slug: string;
  productCode?: string;
  description: string;
  price: number;
  discountPrice?: number;
  designCharge?: number;
  category: mongoose.Types.ObjectId;
  productType: ProductType;
  servingSizes: string[];
  sizes: ProductSize[];
  minimumSize?: string;
  flavors: string[];
  flavorPriceMatrix: FlavorSizePrice[];
  stock: number;
  images: string[];
  videoUrl?: string;
  isFeatured: boolean;
  isWeeklyOffer: boolean;
  status: ProductStatus;
  salesCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const productSizeSchema = new Schema({ label: String, price: Number }, { _id: false });
const flavorSizePriceSchema = new Schema({ flavor: String, size: String, price: Number }, { _id: false });

const productSchema = new Schema<ProductDocument>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    productCode: String,
    description: { type: String, required: true },
    price: { type: Number, required: true },
    discountPrice: Number,
    designCharge: Number,
    category: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    productType: { type: String, enum: ["cake", "pastry", "dessert", "savory"], required: true },
    servingSizes: [String],
    sizes: [productSizeSchema],
    minimumSize: String,
    flavors: [String],
    flavorPriceMatrix: [flavorSizePriceSchema],
    stock: { type: Number, default: 0 },
    images: [String],
    videoUrl: String,
    isFeatured: { type: Boolean, default: false },
    isWeeklyOffer: { type: Boolean, default: false },
    status: { type: String, enum: ["active", "draft", "out_of_stock"], default: "active" },
    salesCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

productSchema.set("toJSON", {
  transform: (_doc: any, ret: any) => {
    const out = { ...ret };
    if (out._id) out._id = out._id.toString();
    if (out.category && typeof out.category === "object" && out.category !== null) {
      const categoryId = (out.category as { _id?: unknown })._id;
      out.category = { ...out.category, _id: categoryId ? String(categoryId) : categoryId };
    } else if (out.category) {
      out.category = String(out.category);
    }
    delete out.__v;
    return out;
  },
});

function getModel(): Model<ProductDocument> {
  return mongoose.models.Product || mongoose.model<ProductDocument>("Product", productSchema);
}

export function getProductModel(): Model<ProductDocument> {
  _ensureCategoryModel();
  return getModel();
}

export function toProduct(doc: ProductDocument): IProduct {
  return doc.toJSON() as unknown as IProduct;
}

export function resolveFlavorSizePrice(
  sizes: ProductSize[],
  flavorPriceMatrix: FlavorSizePrice[],
  flavor: string | undefined,
  sizeLabel: string | undefined
): number | undefined {
  const matchedSize = sizeLabel
    ? sizes.find((size) => size.label.toLowerCase() === sizeLabel.toLowerCase())
    : undefined;

  if (flavorPriceMatrix.length === 0) {
    return matchedSize?.price;
  }
  if (!flavor || !matchedSize) return undefined;

  const override = flavorPriceMatrix.find(
    (entry) =>
      entry.flavor.toLowerCase() === flavor.toLowerCase() &&
      entry.size.toLowerCase() === matchedSize.label.toLowerCase()
  );
  return override ? override.price : matchedSize.price;
}

export function minimumSizeIndex(sizes: ProductSize[], minimumSize: string | undefined): number {
  if (!minimumSize) return -1;
  return sizes.findIndex((size) => size.label.toLowerCase() === minimumSize.toLowerCase());
}

export function isSizeOrderable(sizes: ProductSize[], minimumSize: string | undefined, label: string): boolean {
  const minIndex = minimumSizeIndex(sizes, minimumSize);
  if (minIndex === -1) return true;
  const sizeIndex = sizes.findIndex((size) => size.label.toLowerCase() === label.toLowerCase());
  return sizeIndex === -1 ? false : sizeIndex >= minIndex;
}

export async function findProductById(id: string): Promise<IProduct | null> {
  await connectDB();
  const doc = await getModel().findById(id).populate("category", "name slug");
  return doc ? toProduct(doc) : null;
}

export async function findProductBySlug(slug: string): Promise<IProduct | null> {
  await connectDB();
  const doc = await getModel().findOne({ slug }).populate("category", "name slug");
  return doc ? toProduct(doc) : null;
}
