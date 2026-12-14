"use client";

import { useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { MoveLeft, MoveRight, Sparkles } from "lucide-react";
import { fetchCategories } from "@/lib/api/categories";
import { fetchProducts } from "@/lib/api/products";
import { ProductCard } from "./ProductCard";
import { ProductCardSkeleton } from "./ProductCardSkeleton";
import { cn } from "@/lib/utils";

export function ProductShowcase() {
  const [activeCategory, setActiveCategory] = useState("all");
  const scrollerRef = useRef<HTMLDivElement>(null);
  const { data: categories = [] } = useQuery({ queryKey: ["categories"], queryFn: fetchCategories });
  const { data, isLoading } = useQuery({
    queryKey: ["product-showcase", activeCategory],
    queryFn: () => fetchProducts({ category: activeCategory === "all" ? undefined : activeCategory, sort: "newest", limit: 100 }),
    staleTime: 0,
  });

  const products = data?.data ?? [];

  function scrollByCards(direction: 1 | -1) {
    scrollerRef.current?.scrollBy({ left: direction * 300, behavior: "smooth" });
  }

  return (
    <section className="bg-background py-14 sm:py-20">
      <div className="site-container">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <span className="section-label"><Sparkles className="h-3.5 w-3.5" />Testy and Flavour</span>
            <h2 className="section-title mt-3 text-3xl sm:text-4xl lg:text-[2.75rem]">Our Products</h2>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setActiveCategory("all")}
                className={cn("rounded-full px-4 py-2 text-sm font-bold transition-colors", activeCategory === "all" ? "bg-foreground text-background" : "text-muted-foreground hover:bg-secondary")}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat._id}
                  onClick={() => setActiveCategory(cat.slug)}
                  className={cn("rounded-full px-4 py-2 text-sm font-bold transition-colors", activeCategory === cat.slug ? "bg-foreground text-background" : "text-muted-foreground hover:bg-secondary")}
                >
                  {cat.name}
                </button>
              ))}
            </div>
            <div className="hidden shrink-0 gap-2 sm:flex">
              <button onClick={() => scrollByCards(-1)} aria-label="Scroll left" className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background hover:border-primary hover:text-primary"><MoveLeft className="h-4 w-4" /></button>
              <button onClick={() => scrollByCards(1)} aria-label="Scroll right" className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background hover:border-primary hover:text-primary"><MoveRight className="h-4 w-4" /></button>
            </div>
          </div>
        </div>

        <div ref={scrollerRef} className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {isLoading
            ? Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="w-[220px] shrink-0 snap-start sm:w-[260px]"><ProductCardSkeleton /></div>
              ))
            : products.map((product) => (
                <div key={product._id} className="w-[220px] shrink-0 snap-start sm:w-[260px]">
                  <ProductCard product={product} />
                </div>
              ))}
          {!isLoading && products.length === 0 && (
            <p className="py-10 text-sm text-muted-foreground">No treats match those filters yet.</p>
          )}
        </div>
      </div>
    </section>
  );
}
