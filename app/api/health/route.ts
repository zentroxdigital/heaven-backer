import { NextResponse } from "next/server";
import { connectDB } from "@/lib/server/config/db";
import { getProductModel } from "@/lib/server/models/Product";

export async function GET() {
  try {
    await connectDB();
    const Product = getProductModel();
    const count = await Product.countDocuments();
    const sample = await Product.findOne().lean();
    return NextResponse.json({
      success: true,
      db: "connected",
      productCount: count,
      sampleStatus: sample?.status ?? null,
      sampleTitle: sample?.title ?? null,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}
