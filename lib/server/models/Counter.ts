import mongoose, { Schema, Document, Model } from "mongoose";
import { connectDB } from "../config/db";

export interface ICounter {
  key: string;
  seq: number;
}

interface CounterDocument extends Document {
  key: string;
  seq: number;
}

const counterSchema = new Schema<CounterDocument>({
  key: { type: String, required: true, unique: true },
  seq: { type: Number, default: 1000 },
});

function getModel(): Model<CounterDocument> {
  return mongoose.models.Counter || mongoose.model<CounterDocument>("Counter", counterSchema);
}

export async function nextOrderSequence(): Promise<ICounter> {
  await connectDB();
  const doc = await getModel().findOneAndUpdate(
    { key: "order" },
    { $inc: { seq: 1 } },
    { upsert: true, new: true }
  );
  return { key: "order", seq: doc.seq };
}

export const Counter = { nextOrderSequence };
