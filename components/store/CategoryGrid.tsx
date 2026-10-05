import Image from "next/image";
import Link from "next/link";
import type { ProductType } from "@/lib/types";

const CATEGORIES: { label: string; productType: ProductType; image: string }[] = [
  { label: "Cakes", productType: "cake", image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=85&w=800&auto=format&fit=crop" },
  { label: "Pastries", productType: "pastry", image: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?q=85&w=800&auto=format&fit=crop" },
  { label: "Desserts", productType: "dessert", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=85&w=800&auto=format&fit=crop" },
  { label: "Savory", productType: "savory", image: "https://images.unsplash.com/photo-1549931319-a545753467c8?q=85&w=800&auto=format&fit=crop" },
];

export function CategoryGrid() {
  return (
    <section className="py-14 sm:py-20">
      <div className="site-container rounded-2xl bg-[#0d0d0d] px-6 py-10 text-white sm:px-10 sm:py-14">
        <div className="mb-10 text-center">
          <span className="section-label mx-auto">Find your favorite</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-primary sm:text-4xl lg:text-[2.75rem]">Something lovely for every craving.</h2>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 lg:gap-10">
          {CATEGORIES.map((category) => (
            <Link key={category.productType} href={`/products?productType=${category.productType}`} className="group flex flex-col items-center gap-4">
              <div className="relative h-36 w-36 rotate-45 overflow-hidden rounded-3xl border-2 border-white/10 transition-all duration-500 group-hover:border-primary group-hover:shadow-[0_0_30px_rgba(229,184,0,0.25)] sm:h-44 sm:w-44 lg:h-52 lg:w-52">
                <div className="-rotate-45 scale-[1.42] h-full w-full">
                  <Image src={category.image} alt={category.label} fill sizes="220px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/5" />
              </div>
              <h3 className="text-center text-sm font-bold uppercase tracking-[0.12em] text-white/80 transition-colors group-hover:text-primary sm:text-base">{category.label}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
