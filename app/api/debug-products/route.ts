import { connectDB } from "@/lib/server/config/db";
import { getProductModel, toProduct } from "@/lib/server/models/Product";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug");
  try {
    await connectDB();
    const Product = getProductModel();

    if (slug) {
      const doc = await Product.findOne({ slug }).populate("category", "name slug");
      if (!doc) return NextResponse.json({ success: false, error: "Product not found", slug });
      const product = toProduct(doc);
      const serialized = JSON.parse(JSON.stringify(product));
      return NextResponse.json({ success: true, slug, product: serialized });
    }

    const allSlugs = await Product.find({ status: "active" }).select("slug title").lean();
    const apiUrl = typeof window !== "undefined" ? "/api" : (process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")) + "/api";

    return NextResponse.json({
      success: true,
      apiUrl,
      vercelUrl: process.env.VERCEL_URL || "not set",
      siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "not set",
      products: allSlugs,
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: String(error),
      stack: error instanceof Error ? error.stack : undefined,
    }, { status: 500 });
  }
}
