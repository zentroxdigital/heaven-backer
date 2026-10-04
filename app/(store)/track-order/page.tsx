import type { Metadata } from "next";
import { PackageSearch, Search } from "lucide-react";
import { trackOrder } from "@/lib/api/orders";
import { ApiClientError } from "@/lib/api/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { OrderStatusTracker } from "@/components/store/OrderStatusTracker";
import { ORDER_STATUS_LABELS } from "@/lib/orderStatus";
import { formatBDT, formatDateTime } from "@/lib/utils";

export const metadata: Metadata = { title: "Track Your Order" };

interface TrackOrderPageProps {
  searchParams: Promise<{ orderId?: string; phone?: string }>;
}

export default async function TrackOrderPage({ searchParams }: TrackOrderPageProps) {
  const { orderId, phone } = await searchParams;
  const hasQuery = !!(orderId?.trim() && phone?.trim());

  let order = null;
  let notFoundMessage: string | null = null;
  if (hasQuery) {
    try {
      order = await trackOrder(orderId!.trim(), phone!.trim());
    } catch (err) {
      if (err instanceof ApiClientError && err.status === 404) {
        notFoundMessage = "We couldn't find an order with that order number and phone number. Please double-check and try again.";
      } else {
        throw err;
      }
    }
  }

  return (
    <div className="luxury-container max-w-2xl py-16 sm:py-24">
      <div className="text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent text-primary"><PackageSearch className="h-7 w-7" strokeWidth={1.5} /></span>
        <p className="section-heading mt-6">Order tracking</p>
        <h1 className="display-heading mt-3 text-4xl sm:text-5xl">Track your order.</h1>
        <p className="mt-3 text-sm text-muted-foreground">Enter your Order Number and phone number to see the latest status.</p>
      </div>

      <form className="surface-card mt-10 grid grid-cols-1 gap-4 p-6 sm:grid-cols-[1fr_1fr_auto] sm:items-end sm:p-8">
        <div>
          <Label htmlFor="orderId">Order Number</Label>
          <Input id="orderId" name="orderId" defaultValue={orderId} className="mt-1.5 h-11 rounded-xl" placeholder="e.g. RCB-1001" required />
        </div>
        <div>
          <Label htmlFor="phone">Phone Number</Label>
          <Input id="phone" name="phone" defaultValue={phone} className="mt-1.5 h-11 rounded-xl" placeholder="01XXXXXXXXX" required />
        </div>
        <Button type="submit" size="lg" className="cherry-button h-11 gap-2"><Search className="h-4 w-4" /> Track</Button>
      </form>

      {notFoundMessage && (
        <div className="mt-8 rounded-2xl border border-destructive/30 bg-destructive/5 p-5 text-center text-sm text-destructive">
          {notFoundMessage}
        </div>
      )}

      {order && (
        <div className="surface-card mt-8 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Order</p>
              <p className="text-lg font-bold">{order.orderId}</p>
            </div>
            <div className="text-right">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Placed</p>
              <p className="text-sm">{formatDateTime(order.createdAt)}</p>
            </div>
          </div>

          <div className="mt-8">
            <OrderStatusTracker status={order.orderStatus} />
          </div>

          <Separator className="my-6" />

          <ul className="space-y-2">
            {order.items.map((item, i) => (
              <li key={i} className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {item.title} {[item.servingSize, item.flavor].filter(Boolean).join(" / ")} × {item.quantity}
                </span>
                <span>{formatBDT(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>

          <Separator className="my-6" />

          <div className="flex justify-between text-base font-medium">
            <span>Total</span>
            <span>{formatBDT(order.totalAmount)}</span>
          </div>

          {order.statusHistory.length > 0 && (
            <>
              <Separator className="my-6" />
              <div>
                <p className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">Status History</p>
                <ul className="space-y-2">
                  {[...order.statusHistory].reverse().map((entry, i) => (
                    <li key={i} className="flex justify-between text-sm">
                      <span>{ORDER_STATUS_LABELS[entry.status]}</span>
                      <span className="text-xs text-muted-foreground">{formatDateTime(entry.changedAt)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
