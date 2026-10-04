"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { PackageOpen, ShoppingBag } from "lucide-react";
import { OrderStatusBadge } from "@/components/admin/OrderStatusBadge";
import { Pagination } from "@/components/store/Pagination";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchMyOrders } from "@/lib/api/orders";
import { formatBDT, formatDateTime } from "@/lib/utils";
import { useAuth } from "@/providers/auth-provider";

export default function MyOrdersPage() {
  const { profile, loading: authLoading } = useAuth();
  const searchParams = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;

  const { data, isLoading } = useQuery({
    queryKey: ["my-orders", page],
    queryFn: () => fetchMyOrders({ page, limit: 10 }),
    enabled: !!profile,
  });

  if (authLoading) {
    return (
      <div className="luxury-container max-w-3xl py-16 sm:py-24">
        <Skeleton className="h-40 w-full rounded-2xl" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="luxury-container max-w-3xl py-16 sm:py-24">
        <div className="surface-card flex flex-col items-center px-6 py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-primary"><ShoppingBag className="h-6 w-6" /></span>
          <p className="mt-5 font-serif text-2xl font-semibold">Please sign in.</p>
          <p className="mt-2 text-sm text-muted-foreground">Sign in to see your order history.</p>
          <Button asChild size="lg" className="cherry-button mt-6"><Link href="/login?redirect=/account/orders">Sign In</Link></Button>
        </div>
      </div>
    );
  }

  return (
    <div className="luxury-container max-w-3xl py-12 sm:py-16">
      <p className="section-heading">My account</p>
      <h1 className="display-heading mt-3 text-4xl sm:text-5xl">Your order history.</h1>
      <p className="mt-3 text-sm text-muted-foreground">Signed in as {profile.name} ({profile.email})</p>

      <div className="mt-10 space-y-5">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-32 w-full rounded-2xl" />)
        ) : data?.data.length === 0 ? (
          <div className="surface-card flex flex-col items-center px-6 py-16 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-primary"><PackageOpen className="h-6 w-6" /></span>
            <p className="mt-5 font-serif text-2xl font-semibold">No orders yet.</p>
            <p className="mt-2 text-sm text-muted-foreground">Once you place an order, it will show up here.</p>
            <Button asChild size="lg" className="cherry-button mt-6"><Link href="/products">Browse the menu</Link></Button>
          </div>
        ) : (
          data?.data.map((order) => (
            <div key={order._id} className="surface-card p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Order</p>
                  <Link href={`/track-order?orderId=${order.orderId}&phone=${order.customer.phone}`} className="text-lg font-bold text-primary hover:underline">
                    {order.orderId}
                  </Link>
                </div>
                <OrderStatusBadge status={order.orderStatus} />
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{formatDateTime(order.createdAt)}</p>

              <Separator className="my-4" />

              <ul className="space-y-1.5">
                {order.items.map((item, i) => (
                  <li key={i} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {item.title} {[item.servingSize, item.flavor].filter(Boolean).join(" / ")} × {item.quantity}
                    </span>
                    <span>{formatBDT(item.price * item.quantity)}</span>
                  </li>
                ))}
              </ul>

              <Separator className="my-4" />

              <div className="flex items-center justify-between text-sm font-medium">
                <span>Total</span>
                <span>{formatBDT(order.totalAmount)}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {data?.pagination && data.pagination.totalPages > 1 && (
        <Pagination page={data.pagination.page} totalPages={data.pagination.totalPages} />
      )}
    </div>
  );
}
