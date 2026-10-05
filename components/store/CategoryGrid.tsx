import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProductType } from "@/lib/types";

const CATEGORIES: { label: string; caption: string; productType: ProductType; image: string }[] = [
  { label: "Celebration Cakes", caption: "For every reason to celebrate", productType: "cake", image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=85&w=1200&auto=format&fit=crop" },
  { label: "Fresh Pastries", caption: "Golden and baked daily", productType: "pastry", image: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?q=85&w=900&auto=format&fit=crop" },
  { label: "Sweet Desserts", caption: "Little bites of happiness", productType: "dessert", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=85&w=900&auto=format&fit=crop" },
  { label: "Savory Bakes", caption: "Comfort in every bite", productType: "savory", image: "https://images.unsplash.com/photo-1549931319-a545753467c8?q=85&w=900&auto=format&fit=crop" },
  { label: "Cupcakes", caption: "Tiny treats, big smiles", productType: "cake", image: "https://images.unsplash.com/photo-1587668178277-295251f900ce?q=85&w=900&auto=format&fit=crop" },
];

function ParallelogramCard({ category, large }: { category: typeof CATEGORIES[number]; large?: boolean }) {
  return (
    <Link href={`/products?productType=${category.productType}`} className="group relative block h-full w-full overflow-hidden" style={{ clipPath: "polygon(12% 0%, 100% 0%, 88% 100%, 0% 100%)" }}>
      <Image src={category.image} alt={category.label} fill sizes={large ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"} className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-8 pb-5 sm:pb-6">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/60">{category.caption}</p>
          <h3 className="mt-1 text-lg font-bold text-white sm:text-xl">{category.label}</h3>
        </div>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md transition-all group-hover:bg-primary group-hover:text-black">
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}

export function CategoryGrid() {
  const [main, ...rest] = CATEGORIES;

  return (
    <section className="py-14 sm:py-20">
      <div className="site-container rounded-2xl bg-[#0d0d0d] px-6 py-10 text-white sm:px-10 sm:py-14">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="section-label">Find your favorite</span>
            <h2 className="mt-2.5 max-w-2xl text-3xl font-extrabold tracking-tight text-primary sm:text-4xl lg:text-[2.75rem]">Something lovely for every craving.</h2>
          </div>
          <Link href="/products" className="group inline-flex items-center gap-2 text-sm font-bold text-primary">View the full bakery menu <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Link>
        </div>

        {/* Mobile: stack */}
        <div className="flex flex-col gap-4 md:hidden">
          <div className="h-[240px]"><ParallelogramCard category={main} large /></div>
          {rest.map((cat) => <div key={cat.productType} className="h-[180px]"><ParallelogramCard category={cat} /></div>)}
        </div>

        {/* Desktop: left large + right 2x2 grid */}
        <div className="hidden md:grid md:grid-cols-2 md:gap-4 lg:gap-5" style={{ height: "420px" }}>
          <div className="h-full">
            <ParallelogramCard category={main} large />
          </div>
          <div className="grid grid-cols-2 grid-rows-2 gap-4 lg:gap-5">
            {rest.map((cat) => (
              <div key={cat.productType} className="h-full">
                <ParallelogramCard category={cat} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
