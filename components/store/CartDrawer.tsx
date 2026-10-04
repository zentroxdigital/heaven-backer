"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/lib/store/cart-store";
import { formatBDT } from "@/lib/utils";

export function CartDrawer() {
  const { items, isDrawerOpen, closeDrawer, updateQuantity, removeItem, subtotal } = useCartStore();

  return (
    <Sheet open={isDrawerOpen} onOpenChange={(open) => !open && closeDrawer()}>
      <SheetContent side="right" className="w-full border-l-border bg-background p-5 sm:max-w-md sm:p-6">
        <SheetHeader className="border-b border-border pb-5">
          <SheetTitle className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-primary"><ShoppingBag className="h-4 w-4" /></span> Your bakery bag ({items.length})
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto py-4">
          {items.length === 0 ? (
            <div className="mt-16 text-center"><span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent text-primary"><ShoppingBag className="h-6 w-6" /></span><p className="mt-5 font-serif text-2xl font-semibold">Nothing sweet here yet.</p><p className="mt-2 text-sm text-muted-foreground">Add a bakery favorite to get started.</p><Button asChild className="cherry-button mt-6" onClick={closeDrawer}><Link href="/products">Explore the menu</Link></Button></div>
          ) : (
            <ul className="space-y-6">
              {items.map((item) => (
                <li key={`${item.productId}-${item.servingSize}-${item.flavor}`} className="flex gap-4">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-secondary">
                    <Image src={item.image} alt={item.title} fill className="object-cover" sizes="80px" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <p className="text-sm font-medium">{item.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {[item.servingSize, item.flavor].filter(Boolean).join(" / ")}
                      </p>
                      <p className="mt-1 text-sm">{formatBDT(item.price)}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-border px-1">
                        <button
                          className="flex h-7 w-7 items-center justify-center disabled:opacity-40"
                          onClick={() => updateQuantity(item.productId, item.servingSize, item.flavor, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-xs">{item.quantity}</span>
                        <button
                          className="flex h-7 w-7 items-center justify-center disabled:opacity-40"
                          onClick={() => updateQuantity(item.productId, item.servingSize, item.flavor, item.quantity + 1)}
                          disabled={item.quantity >= item.stock}
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        className="text-muted-foreground hover:text-foreground"
                        onClick={() => removeItem(item.productId, item.servingSize, item.flavor)}
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <SheetFooter className="rounded-2xl border border-border bg-card p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="uppercase tracking-wider text-muted-foreground">Subtotal</span>
              <span className="font-medium">{formatBDT(subtotal())}</span>
            </div>
            <Separator />
            <Button asChild size="lg" className="cherry-button w-full" onClick={closeDrawer}>
              <Link href="/cart">View Bag &amp; Checkout</Link>
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
