"use client";

import { use } from "react";
import { useQuery } from "@tanstack/react-query";
import { ProductForm } from "@/components/admin/ProductForm";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchProductById } from "@/lib/api/products";
import { ApiClientError } from "@/lib/api/client";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, RotateCcw } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { Button } from "@/components/ui/button";

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const {
    data: product,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["admin", "product", id],
    queryFn: () => fetchProductById(id),
    retry: 1,
  });

  return (
    <div className="space-y-7">
      <AdminPageHeader eyebrow="Catalog / Edit item" title="Refine this product" description="Update storefront details, images, options and inventory without changing its history." action={<Button asChild variant="outline" className="h-10 rounded-full"><Link href="/admin/products"><ArrowLeft className="mr-2 h-4 w-4" />Back to catalog</Link></Button>} />
      {isError ? (
        <div className="flex flex-col items-center gap-4 rounded-[1.5rem] border border-destructive/30 bg-destructive/5 p-10 text-center">
          <AlertTriangle className="h-8 w-8 text-destructive" />
          <div>
            <p className="font-semibold text-destructive">Couldn&apos;t load this product</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {error instanceof ApiClientError ? error.message : "Something went wrong while fetching this product."}
            </p>
          </div>
          <Button type="button" variant="outline" className="rounded-full" onClick={() => refetch()}>
            <RotateCcw className="mr-2 h-4 w-4" /> Try again
          </Button>
        </div>
      ) : isLoading || !product ? (
        <Skeleton className="h-96 w-full rounded-[1.5rem]" />
      ) : (
        <ProductForm product={product} />
      )}
    </div>
  );
}
