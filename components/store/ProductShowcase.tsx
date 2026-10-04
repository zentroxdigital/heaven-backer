"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowDown, ArrowUpRight, Layers, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fetchCategories } from "@/lib/api/categories";
import { fetchProducts } from "@/lib/api/products";
import { cn } from "@/lib/utils";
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
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">Explore customer favorites and fresh additions, made to turn ordinary moments into something delicious.</p>
          </div>
          <Link href="/products" className="group inline-flex w-fit items-center gap-2 rounded-lg border border-foreground/15 px-5 py-3 text-sm font-bold transition-all hover:border-primary hover:bg-primary hover:text-white">Browse all treats <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" /></Link>
        </div>

        {categories.length > 0 && <div className="mt-8 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
          <button onClick={() => chooseCategory("all")} className={pillClass(activeCategory === "all")}><Layers className="h-3.5 w-3.5" />All favorites</button>
          {categories.map((category) => <button key={category._id} onClick={() => chooseCategory(category.slug)} className={pillClass(activeCategory === category.slug)}>{category.name}</button>)}
        </div>}

        <div className="mt-8">
          {isLoading ? <ProductGridSkeleton count={8} /> : products.length > 0 && <ProductGrid products={visibleProducts} />}
        </div>

        {hasMore && <div className="mt-10 text-center"><Button onClick={() => setVisibleCount((count) => count + PAGE_SIZE)} variant="outline" className="h-12 rounded-lg border-border bg-card px-7 hover:border-primary hover:bg-primary hover:text-white">Show more treats <ArrowDown className="ml-2 h-4 w-4" /></Button></div>}
      </div>
    </section>
  );
}

function pillClass(active: boolean) {
  return cn("flex shrink-0 items-center gap-2 rounded-lg border px-5 py-2.5 text-xs font-bold transition-all", active ? "border-primary bg-primary text-white" : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-primary");
}
