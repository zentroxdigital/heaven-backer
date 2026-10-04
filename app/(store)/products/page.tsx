import type { Metadata } from "next";
import { fetchProducts } from "@/lib/api/products";
import { fetchCategories } from "@/lib/api/categories";
import { ProductFilters } from "@/components/store/ProductFilters";
import { ProductSortBar } from "@/components/store/ProductSortBar";
import { ProductGrid } from "@/components/store/ProductGrid";
import { Pagination } from "@/components/store/Pagination";
import type { ProductType, ServingSize } from "@/lib/types";
import { ChevronDown, SlidersHorizontal, Sparkles } from "lucide-react";

export const metadata: Metadata = { title: "Order Bakery Items" };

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

  let products: Awaited<ReturnType<typeof fetchProducts>>["data"] = [];
  let pagination: Awaited<ReturnType<typeof fetchProducts>>["pagination"];
  let categories: Awaited<ReturnType<typeof fetchCategories>> = [];

  try {
    [{ data: products, pagination }, categories] = await Promise.all([
      fetchProducts({
        search: filters.search,
        category: filters.category,
        productType: filters.productType,
        servingSize: filters.servingSize,
        flavor: filters.flavor,
        minPrice: filters.minPrice ? Number(filters.minPrice) : undefined,
        maxPrice: filters.maxPrice ? Number(filters.maxPrice) : undefined,
        sort: filters.sort,
        page,
        limit: 24,
      }),
      fetchCategories(),
    ]);
  } catch {
    // API unreachable — render page with empty data
  }

  const activeFilterCount = [filters.category, filters.productType, filters.servingSize, filters.flavor, filters.minPrice, filters.maxPrice].filter(Boolean).length;

  return (
    <div className="pb-20">
      <section className="relative overflow-hidden border-b border-border/60 bg-[#f3e7dd]/60 py-14 sm:py-20 dark:bg-white/[0.025]">
        <div className="soft-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="luxury-container relative">
          <p className="section-heading flex items-center gap-2"><Sparkles className="h-3.5 w-3.5" />The Heaven Bakers menu</p>
          <h1 className="display-heading mt-4 max-w-4xl text-4xl sm:text-6xl lg:text-7xl">{filters.search ? `Sweet results for “${filters.search}”` : "Choose something delicious."}</h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">Cakes, pastries, desserts and savory favorites—made fresh and ready for your next lovely moment.</p>
        </div>
      </section>

      <div className="luxury-container pt-8 sm:pt-10">
        <details className="group mb-5 rounded-2xl border border-border bg-card p-2 lg:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-3 text-sm font-bold"><span className="flex items-center gap-2"><SlidersHorizontal className="h-4 w-4 text-primary" />Filters{activeFilterCount > 0 && <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] text-white">{activeFilterCount}</span>}</span><ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" /></summary>
          <div className="pt-2"><ProductFilters categories={categories} /></div>
        </details>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr] lg:gap-10">
          <div className="hidden lg:block"><div className="sticky top-32"><ProductFilters categories={categories} /></div></div>
          <div className="min-w-0">
          <ProductSortBar total={pagination?.total ?? products.length} />
          <div className="pt-7 sm:pt-9">
            <ProductGrid products={products} />
          </div>
          <Pagination page={pagination?.page ?? 1} totalPages={pagination?.totalPages ?? 1} />
          </div>
        </div>
      </div>
    </div>
  );
}
