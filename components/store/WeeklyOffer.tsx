"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Sparkles } from "lucide-react";
import { fetchProducts } from "@/lib/api/products";
import { cn, formatBDT } from "@/lib/utils";

export function WeeklyOffer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { data, isLoading } = useQuery({
    queryKey: ["weekly-offer"],
    queryFn: () => fetchProducts({ isWeeklyOffer: true, limit: 3 }),
  });

  const products = data?.data ?? [];
  const active = products[activeIndex];

  if (!isLoading && products.length === 0) return null;

  return (
    <section className="bg-background py-14 sm:py-20">
      <div className="site-container">
        <div className="text-center">
          <span className="section-label mx-auto"><Sparkles className="h-3.5 w-3.5" />This Week Offer</span>
          <h2 className="section-title mt-3">A treat on us, this week only</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
            We offer something different every week and ensure you enjoy a memorable baking experience.
          </p>
        </div>

        {active && (
          <div className="mt-10 flex flex-col gap-6 rounded-[1.75rem] border-2 border-primary/70 p-4 sm:flex-row sm:gap-8 sm:p-8">
            <div className="flex shrink-0 flex-row gap-4 sm:flex-col">
              {products.map((product, index) => (
                <button
                  key={product._id}
                  onClick={() => setActiveIndex(index)}
                  aria-label={product.title}
                  className={cn(
                    "relative h-[90px] w-[90px] shrink-0 overflow-hidden rounded-full border-2 transition-all sm:h-[110px] sm:w-[110px]",
                    index === activeIndex ? "border-primary shadow-[0_8px_20px_-6px_rgba(230,185,5,0.5)]" : "border-border/60 opacity-70 hover:opacity-100"
                  )}
                >
                  <Image src={product.images[0]} alt={product.title} fill sizes="110px" className="object-cover" />
                </button>
              ))}
            </div>

            <div className="flex flex-1 flex-col justify-center py-2">
              <h3 className="text-2xl font-extrabold uppercase tracking-wide text-foreground sm:text-3xl">{active.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">{active.description}</p>
              <div className="mt-6 flex items-center gap-3">
                <span className="text-3xl font-extrabold text-primary">{formatBDT((active.discountPrice ?? active.price) + (active.designCharge ?? 0))}</span>
                {typeof active.discountPrice === "number" && active.discountPrice < active.price && (
                  <span className="text-base font-semibold text-muted-foreground line-through">{formatBDT(active.price + (active.designCharge ?? 0))}</span>
                )}
              </div>
              <Link href={`/product/${active.slug}`} className="mt-6 inline-flex h-12 w-fit items-center gap-2 rounded-lg bg-primary px-7 text-sm font-bold text-primary-foreground shadow-sm transition-all hover:brightness-110 active:scale-[0.98]">
                Order Now <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="relative min-h-[320px] w-full overflow-hidden rounded-[1.25rem] sm:w-[300px]">
              <Image src={active.images[0]} alt={active.title} fill sizes="(min-width: 640px) 300px, 100vw" className="object-cover" />
              <span className="absolute right-4 top-0 rounded-b-md bg-destructive px-3 py-2 text-[11px] font-extrabold uppercase tracking-wide text-destructive-foreground shadow-md">
                Hot
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
