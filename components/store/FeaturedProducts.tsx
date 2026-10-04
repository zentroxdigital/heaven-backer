import Link from "next/link";
import { ProductCard } from "./ProductCard";
import { Button } from "@/components/ui/button";
import { fetchProducts } from "@/lib/api/products";

export async function FeaturedProducts() {
  const { data: products } = await fetchProducts({ isFeatured: true, limit: 8 });

  if (products.length === 0) return null;

  return (
    <section className="luxury-container py-16">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="section-heading">Trending Now</p>
          <h2 className="mt-2 text-2xl font-semibold">Featured Products</h2>
        </div>
        <Button asChild variant="outline">
          <Link href="/products">View All</Link>
        </Button>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
}
