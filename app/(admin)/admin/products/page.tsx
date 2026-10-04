"use client";

import { useState } from "react";
import Link from "next/link";
import NextImage from "next/image";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { PackageSearch, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { Pagination } from "@/components/store/Pagination";
import { fetchAdminProducts, deleteProduct } from "@/lib/api/products";
import { formatBDT } from "@/lib/utils";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import { useSearchParams } from "next/navigation";

const STATUS_VARIANT: Record<string, "success" | "secondary" | "destructive"> = {
  active: "success",
  draft: "secondary",
  out_of_stock: "destructive",
};

export default function AdminProductsPage() {
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 400);
  const page = Number(searchParams.get("page")) || 1;

  const [deleteTarget, setDeleteTarget] = useState<{ id: string; title: string } | null>(null);
  const [deleting, setDeleting] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["admin", "products", debouncedSearch, page],
    queryFn: () => fetchAdminProducts({ search: debouncedSearch, page, limit: 15 }),
  });

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteProduct(deleteTarget.id);
      toast.success("Product deleted");
      queryClient.invalidateQueries({ queryKey: ["admin", "products"] });
      setDeleteTarget(null);
    } catch {
      toast.error("Failed to delete product");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-7">
      <AdminPageHeader
        eyebrow="Menu & inventory"
        title="Product catalog"
        description="Create, price and manage every cake, pastry and bakery item customers can discover."
        action={<Button asChild className="h-11 w-full rounded-full px-5 sm:w-auto">
          <Link href="/admin/products/new">
            <Plus className="mr-2 h-4 w-4" /> Add Product
          </Link>
        </Button>}
      />

      <div className="flex flex-col gap-3 rounded-[1.35rem] border border-border/70 bg-card p-3 shadow-[0_8px_30px_rgba(64,35,29,.035)] sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search by name or product code..." className="h-11 rounded-xl border-0 bg-secondary/60 pl-11 shadow-none focus-visible:ring-1 focus-visible:ring-primary" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="flex items-center gap-2 px-2 text-xs text-muted-foreground">
          <PackageSearch className="h-4 w-4 text-primary" />
          <span><strong className="text-foreground">{data?.pagination?.total ?? 0}</strong> catalog items</span>
        </div>
      </div>

      <div className="overflow-hidden rounded-[1.5rem] border border-border/70 bg-card shadow-[0_10px_35px_rgba(64,35,29,.04)]">
        <div className="overflow-x-auto px-2 pb-2 sm:px-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>Code</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i} className="border-border/50">
                  <TableCell colSpan={7}>
                    <Skeleton className="h-10 w-full" />
                  </TableCell>
                </TableRow>
              ))
            ) : data?.data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-40 text-center text-muted-foreground">
                  <PackageSearch className="mx-auto mb-3 h-7 w-7 text-primary/50" />No products found.
                </TableCell>
              </TableRow>
            ) : (
              data?.data.map((product) => (
                <TableRow key={product._id} className="border-border/50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-secondary ring-1 ring-border/50">
                        <NextImage src={product.images[0]} alt={product.title} fill className="object-cover" sizes="40px" />
                      </div>
                      <div className="min-w-0"><span className="block max-w-[220px] truncate text-sm font-bold">{product.title}</span><span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-wider text-primary">{product.productType}</span></div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">
                    {product.productCode ? (
                      <code className="rounded-md bg-secondary/60 px-2 py-1 text-xs font-semibold">{product.productCode}</code>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {typeof product.category === "object" ? product.category.name : "—"}
                  </TableCell>
                  <TableCell className="text-sm">
                    {product.discountPrice ? formatBDT(product.discountPrice) : formatBDT(product.price)}
                  </TableCell>
                  <TableCell>
                    <Badge variant={product.stock <= 5 ? "destructive" : "outline"}>{product.stock} left</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={STATUS_VARIANT[product.status]} className="capitalize">
                      {product.status.replace("_", " ")}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button asChild variant="ghost" size="icon" className="rounded-xl">
                        <Link href={`/admin/products/${product._id}/edit`} aria-label="Edit product">
                          <Pencil className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-xl text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                        aria-label="Delete product"
                        onClick={() => setDeleteTarget({ id: product._id, title: product.title })}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        </div>
      </div>

      {data?.pagination && data.pagination.totalPages > 1 && (
        <Pagination page={data.pagination.page} totalPages={data.pagination.totalPages} />
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete Product"
        description={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </div>
  );
}
