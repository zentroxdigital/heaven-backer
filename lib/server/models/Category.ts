import mongoose, { Schema, Document, Model } from "mongoose";
import { connectDB } from "../config/db";

export interface ICategory {
  _id: string;
  name: string;
  slug: string;
  image?: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

interface CategoryDocument extends Document {
  name: string;
  slug: string;
  image?: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const categorySchema = new Schema<CategoryDocument>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    image: String,
    description: String,
  },
  { timestamps: true }
);

categorySchema.set("toJSON", {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  transform: (_doc: any, ret: any) => {
    ret._id = ret._id.toString();
    delete ret.__v;
    return ret;
  },
});

function getModel(): Model<CategoryDocument> {
  return mongoose.models.Category || mongoose.model<CategoryDocument>("Category", categorySchema);
}

export function getCategoryModel(): Model<CategoryDocument> {
  return getModel();
}

function toCategory(doc: CategoryDocument): ICategory {
  return doc.toJSON() as unknown as ICategory;
}

export async function findCategoryById(id: string): Promise<ICategory | null> {
  await connectDB();
  const doc = await getModel().findById(id);
  return doc ? toCategory(doc) : null;
}

export async function findCategoryBySlug(slug: string): Promise<ICategory | null> {
  await connectDB();
  const doc = await getModel().findOne({ slug });
  return doc ? toCategory(doc) : null;
}

export async function listCategories(): Promise<ICategory[]> {
  await connectDB();
  const docs = await getModel().find().sort({ name: 1 });
  return docs.map(toCategory);
}

export async function categoryExists(id: string): Promise<boolean> {
  await connectDB();
  const count = await getModel().countDocuments({ _id: id });
  return count > 0;
}
