import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProductType } from "@/lib/types";
import { cn } from "@/lib/utils";

const CATEGORIES: { label: string; caption: string; productType: ProductType; image: string; className: string }[] = [
  { label: "Celebration Cakes", caption: "For every reason to celebrate", productType: "cake", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=85&w=1200&auto=format&fit=crop", className: "md:col-span-2 md:row-span-2" },
  { label: "Fresh Pastries", caption: "Golden and baked daily", productType: "pastry", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=85&w=900&auto=format&fit=crop", className: "md:col-span-1" },
  { label: "Sweet Desserts", caption: "Little bites of happiness", productType: "dessert", image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?q=85&w=900&auto=format&fit=crop", className: "md:col-span-1" },
  { label: "Savory Bakes", caption: "Comfort in every bite", productType: "savory", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=85&w=1200&auto=format&fit=crop", className: "md:col-span-2" },
];

export function CategoryGrid() {
  return (
    <section className="py-14 sm:py-20">
      <div className="luxury-container">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="section-heading">Find your favorite</p><h2 className="display-heading mt-2.5 max-w-2xl text-3xl sm:text-4xl lg:text-[2.75rem]">Something lovely for every craving.</h2></div>
          <Link href="/products" className="group inline-flex items-center gap-2 text-sm font-bold text-primary">View the full bakery menu <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Link>
        </div>
        <div className="grid auto-rows-[190px] gap-3.5 md:grid-cols-4 md:auto-rows-[175px] lg:auto-rows-[205px]">
          {CATEGORIES.map((category, index) => (
            <Link key={category.productType} href={`/products?productType=${category.productType}`} className={cn("group relative overflow-hidden rounded-[1.5rem] bg-secondary", category.className)}>
              <Image src={category.image} alt={category.label} fill sizes={index === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 100vw"} className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#251310]/75 via-[#251310]/5 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white sm:p-6">
                <div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/65">{category.caption}</p><h3 className="mt-1.5 font-serif text-xl font-semibold sm:text-2xl">{category.label}</h3></div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md transition-all group-hover:rotate-45 group-hover:bg-white group-hover:text-[#251310]"><ArrowUpRight className="h-3.5 w-3.5" /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
