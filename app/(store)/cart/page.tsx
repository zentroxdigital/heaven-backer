"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/lib/store/cart-store";
import { formatBDT } from "@/lib/utils";

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal } = useCartStore();
  if (items.length === 0) {
    return (
      <div className="luxury-container py-20 sm:py-28"><div className="surface-card mx-auto flex max-w-2xl flex-col items-center justify-center px-6 py-20 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-primary"><ShoppingBag className="h-7 w-7" strokeWidth={1.5} /></span>
        <h1 className="display-heading mt-7 text-4xl">Your bag is waiting for something sweet.</h1>
        <p className="mt-3 text-sm text-muted-foreground">Explore today&apos;s bakery menu and add a favorite.</p>
        <Button asChild size="lg" className="cherry-button mt-8">
          <Link href="/products">Continue Shopping</Link>
        </Button>
      </div></div>
    );
  }

  return (
    <div className="luxury-container py-12 sm:py-16">
      <p className="section-heading">Almost yours</p><h1 className="display-heading mt-3 text-4xl sm:text-6xl">Your bakery bag.</h1>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_360px]">
        <div className="surface-card overflow-hidden px-5 sm:px-7">
          <div className="hidden border-b border-border pb-3 text-xs uppercase tracking-wider text-muted-foreground sm:grid sm:grid-cols-[80px_1fr_120px_100px_32px] sm:gap-4">
            <span>Item</span>
            <span>Details</span>
            <span>Quantity</span>
            <span>Total</span>
            <span />
          </div>

          <ul className="divide-y divide-border">
            {items.map((item) => (
              <li
                key={`${item.productId}-${item.servingSize}-${item.flavor}`}
                className="grid grid-cols-[88px_1fr] gap-4 py-6 sm:grid-cols-[88px_1fr_120px_100px_32px] sm:items-center"
              >
                <Link href={`/product/${item.slug}`} className="relative h-24 w-[88px] overflow-hidden rounded-xl bg-secondary">
                  <Image src={item.image} alt={item.title} fill className="object-cover" sizes="80px" />
                </Link>

                <div>
                  <Link href={`/product/${item.slug}`} className="text-sm font-medium hover:underline">
                    {item.title}
                  </Link>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {[item.servingSize, item.flavor].filter(Boolean).join(" / ")}
                  </p>
                  <p className="mt-1 text-sm sm:hidden">{formatBDT(item.price)}</p>
                </div>

                <div className="mt-3 flex w-fit items-center rounded-full border border-border bg-card px-1 sm:mt-0">
                  <button
                    className="flex h-9 w-9 items-center justify-center disabled:opacity-40"
                    onClick={() => updateQuantity(item.productId, item.servingSize, item.flavor, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-8 text-center text-xs">{item.quantity}</span>
                  <button
                    className="flex h-9 w-9 items-center justify-center disabled:opacity-40"
                    onClick={() => updateQuantity(item.productId, item.servingSize, item.flavor, item.quantity + 1)}
                    disabled={item.quantity >= item.stock}
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>

                <p className="hidden text-sm sm:block">{formatBDT(item.price * item.quantity)}</p>

                <button
                  className="mt-3 text-muted-foreground hover:text-foreground sm:mt-0"
                  onClick={() => removeItem(item.productId, item.servingSize, item.flavor)}
                  aria-label="Remove item"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="surface-card h-fit p-6 lg:sticky lg:top-32">
          <p className="section-heading">Your total</p><h2 className="mt-2 font-serif text-2xl font-semibold">Order Summary</h2>

          <Separator className="my-6" />

          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span>{formatBDT(subtotal())}</span>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Delivery charge calculated at checkout.</p>

          <Button asChild size="lg" className="cherry-button mt-6 w-full">
            <Link href="/checkout">Proceed to Checkout</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
