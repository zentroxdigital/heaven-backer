import mongoose, { Schema, Document, Model } from "mongoose";
import { connectDB } from "../config/db";

export interface IDeliveryArea {
  _id: string;
  name: string;
  charge: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

interface DeliveryAreaDocument extends Document {
  name: string;
  charge: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const deliveryAreaSchema = new Schema<DeliveryAreaDocument>(
  {
    name: { type: String, required: true },
    charge: { type: Number, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

deliveryAreaSchema.set("toJSON", {
  transform: (_doc: any, ret: any) => {
    ret._id = ret._id.toString();
    delete ret.__v;
    return ret;
  },
});

function getModel(): Model<DeliveryAreaDocument> {
  return mongoose.models.DeliveryArea || mongoose.model<DeliveryAreaDocument>("DeliveryArea", deliveryAreaSchema);
}

export function getDeliveryAreaModel(): Model<DeliveryAreaDocument> {
  return getModel();
}

function toDeliveryArea(doc: DeliveryAreaDocument): IDeliveryArea {
  return doc.toJSON() as unknown as IDeliveryArea;
}

export async function findActiveDeliveryAreas(): Promise<IDeliveryArea[]> {
  await connectDB();
  const docs = await getModel().find({ isActive: true }).sort({ name: 1 });
  return docs.map(toDeliveryArea);
}

export async function findAllDeliveryAreas(): Promise<IDeliveryArea[]> {
  await connectDB();
  const docs = await getModel().find().sort({ name: 1 });
  return docs.map(toDeliveryArea);
}
