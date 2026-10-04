import { Skeleton } from "@/components/ui/skeleton";
import { ProductGridSkeleton } from "@/components/store/ProductCardSkeleton";

export default function ProductsLoading() {
  return (
    <div className="luxury-container py-10">
      <div className="mb-8 space-y-2">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-8 w-64" />
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="hidden space-y-6 lg:block">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          ))}
        </aside>
        <div>
          <div className="flex items-center justify-between border-b border-border pb-4">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-9 w-52" />
          </div>
          <div className="pt-8">
            <ProductGridSkeleton count={12} />
          </div>
        </div>
      </div>
    </div>
  );
}
