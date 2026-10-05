"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowDown, ChevronDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fetchCategories } from "@/lib/api/categories";
import { fetchProducts } from "@/lib/api/products";
import { ProductGrid } from "./ProductGrid";
import { ProductGridSkeleton } from "./ProductCardSkeleton";

const PAGE_SIZE = 8;

export function ProductShowcase() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const { data: categories = [] } = useQuery({ queryKey: ["categories"], queryFn: fetchCategories });
  const { data, isLoading } = useQuery({
    queryKey: ["product-showcase", activeCategory],
    queryFn: () => fetchProducts({ category: activeCategory === "all" ? undefined : activeCategory, sort: "newest", limit: 100 }),
    staleTime: 0,
  });

  const products = data?.data ?? [];
  const visibleProducts = products.slice(0, visibleCount);
  const hasMore = products.length > visibleCount;

  function chooseCategory(category: string) {
    setActiveCategory(category);
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <section className="bg-background py-14 sm:py-20">
      <div className="site-container">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="section-label flex items-center gap-2"><Sparkles className="h-3.5 w-3.5" />Fresh from Heaven Bakers</p>
            <h2 className="section-title mt-3 text-3xl sm:text-4xl lg:text-[2.75rem]">The treats everyone is talking about.</h2>
          </div>
          {categories.length > 0 && (
            <div className="relative">
              <select value={activeCategory} onChange={(e) => chooseCategory(e.target.value)} className="appearance-none rounded-lg border border-border bg-card px-5 py-3 pr-10 text-sm font-bold text-foreground transition-all hover:border-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20">
                <option value="all">All Categories</option>
                {categories.map((cat) => <option key={cat._id} value={cat.slug}>{cat.name}</option>)}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          )}
        </div>

        <div className="mt-8">
          {isLoading ? <ProductGridSkeleton count={8} /> : products.length > 0 && <ProductGrid products={visibleProducts} />}
        </div>

        {hasMore && <div className="mt-10 text-center"><Button onClick={() => setVisibleCount((count) => count + PAGE_SIZE)} variant="outline" className="h-12 rounded-lg border-border bg-card px-7 hover:border-primary hover:bg-primary hover:text-white">Show more treats <ArrowDown className="ml-2 h-4 w-4" /></Button></div>}
      </div>
    </section>
  );
}
