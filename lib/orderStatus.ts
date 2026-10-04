import type { OrderStatus } from "./types";

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  processing: "Processing",
  ready: "Ready",
  out_for_delivery: "Out for Delivery",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export const ORDER_STATUS_BADGE_VARIANT: Record<
  OrderStatus,
  "default" | "secondary" | "success" | "warning" | "destructive" | "outline"
> = {
  pending: "outline",
  confirmed: "secondary",
  processing: "warning",
  ready: "secondary",
  out_for_delivery: "warning",
  delivered: "success",
  cancelled: "destructive",
};

/** Forward progression through the fulfilment lifecycle (excludes the
 *  terminal "cancelled" state, which every consumer handles separately). */
export const ORDER_STATUS_STEPS: OrderStatus[] = [
  "pending",
  "confirmed",
  "processing",
  "ready",
  "out_for_delivery",
  "delivered",
];
