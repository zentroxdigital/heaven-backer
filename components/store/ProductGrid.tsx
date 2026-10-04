import { ProductCard } from "./ProductCard";
import type { Product } from "@/lib/types";
import Link from "next/link";
import { CakeSlice, RotateCcw } from "lucide-react";

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <div className="flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 px-6 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-primary"><CakeSlice className="h-6 w-6" /></span>
        <h3 className="mt-5 font-semibold text-2xl font-semibold">No treats match those filters</h3>
        <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">Try removing a filter or explore the complete bakery menu.</p>
        <Link href="/products" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-xs font-bold text-white"><RotateCcw className="h-3.5 w-3.5" />Clear all filters</Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
