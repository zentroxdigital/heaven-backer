"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowDown, ArrowUpRight, CakeSlice, Layers, MessageCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fetchCategories } from "@/lib/api/categories";
import { fetchProducts } from "@/lib/api/products";
import { WHATSAPP_NUMBER } from "@/lib/constants";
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
      <div className="luxury-container">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="section-heading flex items-center gap-2"><Sparkles className="h-3.5 w-3.5" />Fresh from Red Cherry</p>
            <h2 className="display-heading mt-3 text-3xl sm:text-4xl lg:text-[2.75rem]">The treats everyone is talking about.</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">Explore customer favorites and fresh additions, made to turn ordinary moments into something delicious.</p>
          </div>
          <Link href="/products" className="group inline-flex w-fit items-center gap-2 rounded-full border border-foreground/15 px-5 py-3 text-sm font-bold transition-all hover:border-primary hover:bg-primary hover:text-white">Browse all treats <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" /></Link>
        </div>

        {categories.length > 0 && <div className="mt-8 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
          <button onClick={() => chooseCategory("all")} className={pillClass(activeCategory === "all")}><Layers className="h-3.5 w-3.5" />All favorites</button>
          {categories.map((category) => <button key={category._id} onClick={() => chooseCategory(category._id)} className={pillClass(activeCategory === category._id)}>{category.name}</button>)}
        </div>}

        <div className="mt-8">
          {isLoading ? <ProductGridSkeleton count={8} /> : products.length > 0 ? <ProductGrid products={visibleProducts} /> : <EmptyBakeryMenu />}
        </div>

        {hasMore && <div className="mt-10 text-center"><Button onClick={() => setVisibleCount((count) => count + PAGE_SIZE)} variant="outline" className="h-12 rounded-full border-border bg-card px-7 hover:border-primary hover:bg-primary hover:text-white">Show more treats <ArrowDown className="ml-2 h-4 w-4" /></Button></div>}
      </div>
    </section>
  );
}

function EmptyBakeryMenu() {
  return (
    <div className="grid overflow-hidden rounded-[1.75rem] border border-border/70 bg-secondary/40 lg:grid-cols-[.85fr_1.15fr]">
      <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-primary"><CakeSlice className="h-5 w-5" /></span>
        <h3 className="mt-6 font-serif text-2xl font-semibold sm:text-3xl">Our online menu is being prepared.</h3>
        <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">We are adding fresh bakery items now. Message us for today&apos;s available cakes, pastries and custom orders.</p>
        <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Red Cherry Bakery, what is available today?")}`} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white"><MessageCircle className="h-4 w-4" />Ask on WhatsApp</a>
      </div>
      <div className="relative min-h-[300px] lg:min-h-[380px]"><Image src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=85&w=1400&auto=format&fit=crop" alt="Fresh bakery selection" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" /></div>
    </div>
  );
}

function pillClass(active: boolean) {
  return cn("flex shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold transition-all", active ? "border-primary bg-primary text-white" : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-primary");
}
