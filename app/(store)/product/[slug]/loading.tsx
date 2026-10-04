import { Skeleton } from "@/components/ui/skeleton";

export default function ProductDetailLoading() {
  return (
    <div className="luxury-container py-10">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div>
          <Skeleton className="aspect-[3/4] w-full" />
          <div className="mt-4 grid grid-cols-5 gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="aspect-[3/4] w-full" />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-9 w-3/4" />
          <Skeleton className="h-7 w-32" />
          <Skeleton className="h-16 w-full" />
          <div className="space-y-3 pt-4">
            <Skeleton className="h-3 w-16" />
            <div className="flex gap-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-10 w-11" />
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-4">
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-11 w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
