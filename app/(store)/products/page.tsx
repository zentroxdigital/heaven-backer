import type { Metadata } from "next";
import { connectDB } from "@/lib/server/config/db";
import { getProductModel, toProduct } from "@/lib/server/models/Product";
import { listCategories, findCategoryBySlug } from "@/lib/server/models/Category";
import { ProductFilters } from "@/components/store/ProductFilters";
import { ProductSortBar } from "@/components/store/ProductSortBar";
import { ProductGrid } from "@/components/store/ProductGrid";
import { Pagination } from "@/components/store/Pagination";
import type { Product, ProductType, ServingSize, Category } from "@/lib/types";
import Image from "next/image";
import { ChevronDown, SlidersHorizontal, Sparkles } from "lucide-react";

export const metadata: Metadata = { title: "Order Bakery Items" };

type SortSpec = Record<string, 1 | -1>;
const SORT_MAP: Record<string, SortSpec> = {
  price_asc: { price: 1, createdAt: -1 },
  price_desc: { price: -1, createdAt: -1 },
  newest: { createdAt: -1 },
  best_seller: { salesCount: -1, createdAt: -1 },
};

interface ProductsPageProps {
  searchParams: Promise<{
    search?: string;
    category?: string;
    productType?: ProductType;
    servingSize?: ServingSize;
    flavor?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: "price_asc" | "price_desc" | "newest" | "best_seller";
    page?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const filters = await searchParams;
  const page = Number(filters.page) || 1;
  const limit = 24;

  let products: Product[] = [];
  let total = 0;
  let totalPages = 1;
  let categories: Category[] = [];

  try {
    await connectDB();
    const Product = getProductModel();

    const filter: Record<string, unknown> = { status: "active" };

    if (filters.search) filter.title = { $regex: filters.search, $options: "i" };
    if (filters.category) {
      const cat = await findCategoryBySlug(filters.category);
      if (cat) filter.category = cat._id;
      else { filter.category = null; }
    }
    if (filters.productType) filter.productType = filters.productType;
    if (filters.servingSize) filter.servingSizes = filters.servingSize;
    if (filters.flavor) filter.flavors = filters.flavor;
    if (filters.minPrice || filters.maxPrice) {
      const p: Record<string, number> = {};
      if (filters.minPrice) p.$gte = Number(filters.minPrice);
      if (filters.maxPrice) p.$lte = Number(filters.maxPrice);
      filter.price = p;
    }

    const offset = (page - 1) * limit;
    const sort = SORT_MAP[filters.sort ?? "newest"] ?? SORT_MAP.newest;

    const [docs, count, cats] = await Promise.all([
      Product.find(filter).populate("category", "name slug").sort(sort).skip(offset).limit(limit),
      Product.countDocuments(filter),
      listCategories(),
    ]);

    products = JSON.parse(JSON.stringify(docs.map((d) => toProduct(d))));
    categories = JSON.parse(JSON.stringify(cats));
    total = count;
    totalPages = Math.ceil(count / limit);
  } catch (err) {
    console.error("[ProductsPage] DB error:", err);
  }

  const activeFilterCount = [filters.category, filters.productType, filters.servingSize, filters.flavor, filters.minPrice, filters.maxPrice].filter(Boolean).length;

  return (
    <div className="pb-20">
      <section className="relative overflow-hidden border-b border-border/60 py-14 sm:py-20">
        <Image src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=1920&auto=format&fit=crop" alt="" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/60" />
        <div className="site-container relative">
          <p className="section-label flex items-center gap-2 text-white/70"><Sparkles className="h-3.5 w-3.5" />The Heaven Bakers menu</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">{filters.search ? `Sweet results for "${filters.search}"` : "Choose something delicious."}</h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-white/70 sm:text-base">Cakes, pastries, desserts and savory favorites—made fresh and ready for your next lovely moment.</p>
        </div>
      </section>

      <div className="site-container pt-8 sm:pt-10">
        <details className="group mb-5 rounded-2xl border border-border bg-card p-2 lg:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-3 text-sm font-bold"><span className="flex items-center gap-2"><SlidersHorizontal className="h-4 w-4 text-primary" />Filters{activeFilterCount > 0 && <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] text-white">{activeFilterCount}</span>}</span><ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" /></summary>
          <div className="pt-2"><ProductFilters categories={categories} /></div>
        </details>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr] lg:gap-10">
          <div className="hidden lg:block"><div className="sticky top-32"><ProductFilters categories={categories} /></div></div>
          <div className="min-w-0">
          <ProductSortBar total={total} />
          <div className="pt-7 sm:pt-9">
            <ProductGrid products={products} />
          </div>
          <Pagination page={page} totalPages={totalPages} />
          </div>
        </div>
      </div>
    </div>
  );
}
