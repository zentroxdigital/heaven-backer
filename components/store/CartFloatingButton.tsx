"use client";

import { ShoppingBag } from "lucide-react";
import { useCartStore } from "@/lib/store/cart-store";

export function CartFloatingButton() {
  const totalItems = useCartStore((state) => state.totalItems());
  const openDrawer = useCartStore((state) => state.openDrawer);

  return (
    <button
      onClick={openDrawer}
      aria-label="Open bag"
      className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl"
    >
      <ShoppingBag className="h-5 w-5" strokeWidth={2} />
      {totalItems > 0 && (
        <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-foreground px-1 text-[10px] font-bold text-background">
          {totalItems > 99 ? "99+" : totalItems}
        </span>
      )}
    </button>
  );
}
