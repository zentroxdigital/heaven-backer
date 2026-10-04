"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { History, Printer } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ORDER_STATUS_LABELS, OrderStatusBadge, PaymentStatusBadge } from "./OrderStatusBadge";
import { updateOrderStatus } from "@/lib/api/orders";
import { formatBDT, formatDateTime } from "@/lib/utils";
import type { Order, OrderStatus, PaymentStatus } from "@/lib/types";

interface OrderDetailsDialogProps {
  order: Order | null;
  onOpenChange: (open: boolean) => void;
}

const ORDER_STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "processing",
  "ready",
  "out_for_delivery",
  "delivered",
  "cancelled",
];
const PAYMENT_STATUSES: PaymentStatus[] = ["pending", "paid"];

export function OrderDetailsDialog({ order, onOpenChange }: OrderDetailsDialogProps) {
  const queryClient = useQueryClient();
  const [saving, setSaving] = useState(false);

  if (!order) return null;
  const isPickup = order.fulfillmentMethod === "pickup";

  async function handleStatusChange(field: "orderStatus" | "paymentStatus", value: string) {
    setSaving(true);
    try {
      await updateOrderStatus(order!._id, { [field]: value } as never);
      toast.success("Order updated");
      queryClient.invalidateQueries({ queryKey: ["admin", "orders"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "dashboard-stats"] });
    } catch {
      toast.error("Failed to update order");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={!!order} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto rounded-[1.6rem] border-border/70 p-6 print:max-w-full sm:p-7">
        <DialogHeader>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-primary">Order details</p>
          <DialogTitle className="font-serif text-2xl">Order {order.orderId}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
            <div className="rounded-2xl bg-secondary/45 p-4">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Customer</p>
              <p className="mt-1">{order.customer.name}</p>
              <p className="text-muted-foreground">{order.customer.phone}</p>
              <p className="text-muted-foreground">{isPickup ? "Shop Pickup" : `${order.customer.address}, ${order.deliveryArea?.name ?? order.customer.city}`}</p>
            </div>
            <div className="rounded-2xl bg-secondary/45 p-4">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Order Info</p>
              <p className="mt-1">{formatDateTime(order.createdAt)}</p>
              <p className="text-muted-foreground">{isPickup ? "Shop Pickup" : `Home Delivery${order.deliveryArea?.name ? ` - ${order.deliveryArea.name}` : ""}`}</p>
              <p className="text-muted-foreground">{order.paymentMethod}</p>
              {order.transactionId && <p className="text-muted-foreground">TxID: {order.transactionId}</p>}
            </div>
          </div>

          <Separator />

          <ul className="space-y-2 rounded-2xl border border-border/60 p-4">
            {order.items.map((item, i) => (
              <li key={i} className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {item.productCode && (
                    <code className="mr-1.5 rounded bg-secondary/60 px-1.5 py-0.5 text-xs font-semibold text-foreground">{item.productCode}</code>
                  )}
                  {item.title} {[item.servingSize, item.flavor].filter(Boolean).join(" / ")} × {item.quantity}
                </span>
                <span>{formatBDT(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>

          <Separator />

          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatBDT(order.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{isPickup ? "Shop Pickup" : "Delivery Charge"}</span>
              <span>{isPickup ? "Free" : formatBDT(order.deliveryCharge)}</span>
            </div>
            <div className="flex justify-between font-medium">
              <span>Total</span>
              <span>{formatBDT(order.totalAmount)}</span>
            </div>
          </div>

          <Separator className="print:hidden" />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 print:hidden">
            <div>
              <p className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">Order Status</p>
              <Select
                defaultValue={order.orderStatus}
                onValueChange={(v) => handleStatusChange("orderStatus", v)}
                disabled={saving}
              >
                <SelectTrigger className="h-11 rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ORDER_STATUSES.map((s) => (
                    <SelectItem key={s} value={s}>
                      {ORDER_STATUS_LABELS[s]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <p className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">Payment Status</p>
              <Select
                defaultValue={order.paymentStatus}
                onValueChange={(v) => handleStatusChange("paymentStatus", v)}
                disabled={saving}
              >
                <SelectTrigger className="h-11 rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PAYMENT_STATUSES.map((s) => (
                    <SelectItem key={s} value={s} className="capitalize">
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center gap-3 print:hidden">
            <OrderStatusBadge status={order.orderStatus} />
            <PaymentStatusBadge status={order.paymentStatus} />
          </div>

          {order.statusHistory.length > 0 && (
            <div className="print:hidden">
              <p className="mb-2 flex items-center gap-1.5 text-xs uppercase tracking-wider text-muted-foreground"><History className="h-3.5 w-3.5" /> Status History</p>
              <ul className="space-y-2 rounded-2xl border border-border/60 p-4">
                {[...order.statusHistory].reverse().map((entry, i) => (
                  <li key={i} className="flex items-center justify-between text-sm">
                    <span>{ORDER_STATUS_LABELS[entry.status]}</span>
                    <span className="text-xs text-muted-foreground">{formatDateTime(entry.changedAt)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <DialogFooter className="print:hidden">
          <Button variant="outline" className="rounded-full" onClick={() => window.print()}>
            <Printer className="mr-2 h-4 w-4" /> Print Invoice
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
