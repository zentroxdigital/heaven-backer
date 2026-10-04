import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { fetchOrderByOrderId } from "@/lib/api/orders";
import { ApiClientError } from "@/lib/api/client";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { OrderStatusTracker } from "@/components/store/OrderStatusTracker";
import { formatBDT, formatDateTime } from "@/lib/utils";
import { WHATSAPP_NUMBER } from "@/lib/constants";

export const metadata: Metadata = { title: "Order Confirmed" };

interface OrderSuccessPageProps {
  params: Promise<{ orderId: string }>;
}

export default async function OrderSuccessPage({ params }: OrderSuccessPageProps) {
  const { orderId } = await params;
  let order;
  try {
    order = await fetchOrderByOrderId(orderId);
  } catch (err) {
    if (err instanceof ApiClientError && err.status === 404) notFound();
    throw err;
  }

  const isPickup = order.fulfillmentMethod === "pickup";

  return (
    <div className="luxury-container max-w-3xl py-16 sm:py-24">
      <div className="text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600"><CheckCircle2 className="h-8 w-8" strokeWidth={1.5} /></span>
        <p className="section-heading mt-6">Order received</p>
        <h1 className="display-heading mt-3 text-4xl sm:text-5xl">Your sweet order is in.</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Order <span className="font-medium text-foreground">{order.orderId}</span> has been placed successfully.
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Save your order number — you can <Link href="/track-order" className="font-medium text-primary underline underline-offset-2">track its status</Link> anytime.
        </p>
      </div>

      <div className="mt-12">
        <OrderStatusTracker status={order.orderStatus} />
      </div>

      <div className="surface-card mt-12 p-6 sm:p-8">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Order Date</span>
          <span>{formatDateTime(order.createdAt)}</span>
        </div>
        <div className="mt-2 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Fulfilment</span>
          <span>{isPickup ? "Shop Pickup" : `Home Delivery${order.deliveryArea?.name ? ` - ${order.deliveryArea.name}` : ""}`}</span>
        </div>
        <div className="mt-2 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Payment Method</span>
          <span>{order.paymentMethod}</span>
        </div>
        <div className="mt-2 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Payment Status</span>
          <span className="capitalize">{order.paymentStatus}</span>
        </div>

        <Separator className="my-6" />

        <ul className="space-y-3">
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

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>{formatBDT(order.subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">{isPickup ? "Shop Pickup" : "Delivery Charge"}</span>
            <span>{isPickup ? "Free" : formatBDT(order.deliveryCharge)}</span>
          </div>
          <div className="flex justify-between text-base font-medium">
            <span>Total</span>
            <span>{formatBDT(order.totalAmount)}</span>
          </div>
        </div>

        <Separator className="my-6" />

        <div className="text-sm">
          <p className="text-muted-foreground">{isPickup ? "Pickup Contact" : "Delivering To"}</p>
          <p className="mt-1">{order.customer.name}</p>
          <p className="text-muted-foreground">{order.customer.phone}</p>
          <p className="text-muted-foreground">{isPickup ? "Red Cherry shop" : `${order.customer.address}, ${order.deliveryArea?.name ?? order.customer.city}`}</p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg" variant="outline" className="flex-1 rounded-full">
          <Link href="/products">Continue Shopping</Link>
        </Button>
        <Button asChild size="lg" className="flex-1 gap-2 rounded-full bg-[#25D366] text-white hover:bg-[#25D366]/90">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi Red Cherry Bakery, I need help with my order ${order.orderId}`)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp Support
          </a>
        </Button>
      </div>
    </div>
  );
}
