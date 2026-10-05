import { connectDB } from "@/lib/server/config/db";
import { getProductModel, toProduct } from "@/lib/server/models/Product";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDB();
    const Product = getProductModel();

    const rawDocs = await Product.find({ status: "active" }).limit(5).lean();
    const rawResult = { step: "raw_find", count: rawDocs.length, docs: rawDocs };

    try {
      const populatedDocs = await Product.find({ status: "active" })
        .populate("category", "name slug")
        .limit(5);
      const mapped = populatedDocs.map((doc) => toProduct(doc));
      return NextResponse.json({ success: true, rawResult, mapped });
    } catch (mapError) {
      return NextResponse.json({
        success: false,
        step: "populate_or_map",
        rawResult,
        error: String(mapError),
        stack: mapError instanceof Error ? mapError.stack : undefined,
      }, { status: 500 });
    }
  } catch (error) {
    return NextResponse.json({
      success: false,
      step: "connect_or_find",
      error: String(error),
      stack: error instanceof Error ? error.stack : undefined,
    }, { status: 500 });
  }
}
