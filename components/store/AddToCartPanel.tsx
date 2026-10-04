"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Minus, Plus, ShoppingBag, Zap } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCartStore } from "@/lib/store/cart-store";
import { firstOrderableSize, isSizeOrderable, resolveFlavorSizePrice } from "@/lib/productSizes";
import type { Product } from "@/lib/types";
import { formatBDT } from "@/lib/utils";

export function AddToCartPanel({ product }: { product: Product }) {
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);
  const openDrawer = useCartStore((state) => state.openDrawer);
  const hasSizes = product.sizes.length > 0;
  const matrixActive = product.flavorPriceMatrix.length > 0;
  // When price depends on the flavor + weight combination, nothing is
  // pre-selected — the customer must choose both before a price shows,
  // same as the reference "Tk.0 until chosen" behavior.
  const [servingSize, setServingSize] = useState<string | undefined>(
    matrixActive ? undefined : firstOrderableSize(product.sizes, product.minimumSize)?.label
  );
  const [flavor, setFlavor] = useState<string | undefined>(matrixActive ? undefined : product.flavors[0]);
  const [quantity, setQuantity] = useState(1);
  const unavailable = product.stock === 0 || product.status !== "active";

  const matrixPrice = hasSizes ? resolveFlavorSizePrice(product.sizes, product.flavorPriceMatrix, flavor, servingSize) : undefined;
  const baseUnitPrice = hasSizes ? matrixPrice : product.discountPrice ?? product.price;
  const priceUnresolved = hasSizes && baseUnitPrice === undefined;
  const unitPrice = baseUnitPrice === undefined ? undefined : baseUnitPrice + (product.designCharge ?? 0);
  const hasDiscount = !hasSizes && typeof product.discountPrice === "number" && product.discountPrice < product.price;

  function item() {
    return { productId: product._id, slug: product.slug, title: product.title, image: product.images[0], price: unitPrice ?? 0, stock: product.stock, servingSize, flavor, quantity };
  }

  function validate() {
    if (hasSizes && !servingSize) { toast.error("Please choose a weight"); return false; }
    if (hasSizes && servingSize && !isSizeOrderable(product.sizes, product.minimumSize, servingSize)) {
      toast.error(`Minimum order for this item is ${product.minimumSize}`);
      return false;
    }
    if (product.flavors.length && !flavor) { toast.error("Please choose a flavor"); return false; }
    if (priceUnresolved) { toast.error("Please choose a flavor and weight to see the price"); return false; }
    return true;
  }

  function addToCart() {
    if (!validate()) return;
    addItem(item());
    toast.success("Added to your bag");
    openDrawer();
  }

  function buyNow() {
    if (!validate()) return;
    addItem(item());
    router.push("/checkout");
  }

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center gap-3">
          {hasDiscount ? (
            <>
              <span className="text-2xl font-black text-primary">{formatBDT(product.discountPrice! + (product.designCharge ?? 0))}</span>
              <span className="text-lg text-muted-foreground line-through">{formatBDT(product.price + (product.designCharge ?? 0))}</span>
            </>
          ) : (
            <span className="text-2xl font-black">{formatBDT(unitPrice ?? 0)}</span>
          )}
          {product.stock === 0 && <Badge variant="destructive">Out of Stock</Badge>}
        </div>
        {!!product.designCharge && (
          <p className="mt-1 text-xs text-muted-foreground">Includes {formatBDT(product.designCharge)} design charge</p>
        )}
        {unitPrice !== undefined && quantity > 1 && (
          <p className="mt-1 text-sm font-semibold text-primary">
            Total for {quantity}: {formatBDT(unitPrice * quantity)}
          </p>
        )}
      </div>

      {product.flavors.length > 0 && (
        <div>
          <Label>Flavor:</Label>
          <Select value={flavor} onValueChange={setFlavor}>
            <SelectTrigger className="mt-2 h-11 rounded-xl">
              <SelectValue placeholder="Choose a Flavor" />
            </SelectTrigger>
            <SelectContent>
              {product.flavors.map((itemFlavor) => (
                <SelectItem key={itemFlavor} value={itemFlavor}>
                  {itemFlavor}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {hasSizes && (
        <div>
          <Label>Weight:</Label>
          <Select value={servingSize} onValueChange={setServingSize}>
            <SelectTrigger className="mt-2 h-11 rounded-xl">
              <SelectValue placeholder="Choose an Option" />
            </SelectTrigger>
            <SelectContent>
              {product.sizes.map((size) => {
                const orderable = isSizeOrderable(product.sizes, product.minimumSize, size.label);
                return (
                  <SelectItem key={size.label} value={size.label} disabled={!orderable}>
                    {matrixActive ? size.label : `${size.label} — ${formatBDT(size.price)}`}
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
          {product.minimumSize && (
            <p className="mt-2 text-xs text-muted-foreground">Minimum order: {product.minimumSize}</p>
          )}
        </div>
      )}

      <div>
        <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.18em] text-muted-foreground">Quantity</p>
        <div className="flex h-12 w-fit items-center rounded-full border border-border bg-card px-1">
          <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} disabled={quantity <= 1} className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-accent disabled:opacity-25" aria-label="Decrease quantity"><Minus className="h-4 w-4" /></button>
          <span className="w-10 text-center text-sm font-black">{quantity}</span>
          <button type="button" onClick={() => setQuantity((value) => Math.min(product.stock, value + 1))} disabled={quantity >= product.stock} className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-accent disabled:opacity-25" aria-label="Increase quantity"><Plus className="h-4 w-4" /></button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Button size="lg" variant="outline" disabled={unavailable || priceUnresolved} onClick={addToCart} className="h-[52px] rounded-full border-foreground/20 font-bold"><ShoppingBag className="mr-2 h-4 w-4" />Add to bag</Button>
        <Button size="lg" disabled={unavailable || priceUnresolved} onClick={buyNow} className="cherry-button h-[52px]"><Zap className="mr-2 h-4 w-4" />Buy now</Button>
      </div>
    </div>
  );
}
