"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart-store";
import type { Product } from "@/lib/types";
import { cn, formatBDT } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const hasSizes = product.sizes.length > 0;
  const matrixActive = product.flavorPriceMatrix.length > 0;
  const discounted = !hasSizes && typeof product.discountPrice === "number" && product.discountPrice < product.price;
  const soldOut = product.stock === 0 || product.status !== "active";
  const discount = discounted ? Math.round(((product.price - product.discountPrice!) / product.price) * 100) : 0;
  const secondImage = product.images[1];
  const defaultSize = product.sizes[0];

  function addToBag() {
    if (soldOut) return;
    const basePrice = defaultSize?.price ?? product.discountPrice ?? product.price;
    addItem({ productId: product._id, slug: product.slug, title: product.title, image: product.images[0], price: basePrice + (product.designCharge ?? 0), stock: product.stock, servingSize: defaultSize?.label, flavor: product.flavors[0], quantity });
    setAdded(true);
    toast.success(`${product.title} added to your bag`, { description: [defaultSize?.label, product.flavors[0]].filter(Boolean).join(" • ") || `Quantity: ${quantity}` });
    setTimeout(() => { setAdded(false); setQuantity(1); }, 1400);
  }

  return (
    <article className="surface-card interactive-card group flex min-w-0 flex-col overflow-hidden rounded-[10px] p-2.5">
      <div className="relative aspect-[1/1] overflow-hidden rounded-[10px] bg-secondary">
        <Link href={`/product/${product.slug}`} className="absolute inset-0">
          <Image src={product.images[0]} alt={product.title} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw" className={cn("object-cover transition-all duration-500 group-hover:scale-[1.04]", secondImage && "group-hover:opacity-0", soldOut && "grayscale")} />
          {secondImage && <Image src={secondImage} alt={`${product.title} second view`} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw" className="object-cover opacity-0 transition-all duration-500 group-hover:scale-[1.04] group-hover:opacity-100" />}
        </Link>
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {discounted && <Badge className="rounded-lg bg-primary px-2.5 py-1 text-[9px] font-black text-white">SAVE {discount}%</Badge>}
          {!soldOut && product.stock <= 5 && <Badge className="rounded-lg border border-white/50 bg-white/85 px-2.5 py-1 text-[9px] font-black text-foreground backdrop-blur">ONLY {product.stock} LEFT</Badge>}
        </div>
        <Link href={`/product/${product.slug}`} aria-label={`View ${product.title}`} className="absolute right-3 top-3 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full bg-white/90 text-foreground opacity-0 shadow-md backdrop-blur transition-all group-hover:translate-y-0 group-hover:opacity-100"><ArrowUpRight className="h-4 w-4" /></Link>
        {soldOut && <div className="absolute inset-0 flex items-center justify-center bg-[#111111]/55 backdrop-blur-[2px]"><span className="rounded-lg border border-white/25 bg-black/20 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-white">Currently unavailable</span></div>}
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0"><p className="text-[8px] font-extrabold uppercase tracking-[0.16em] text-primary">{product.productType}</p><Link href={`/product/${product.slug}`}><h3 className="mt-0.5 truncate text-base font-semibold leading-tight transition-colors group-hover:text-primary">{product.title}</h3></Link></div>
          <div className="shrink-0 text-right">
            {discounted ? (
              <><p className="text-sm font-bold text-primary">{formatBDT(product.discountPrice! + (product.designCharge ?? 0))}</p><p className="text-[10px] text-muted-foreground line-through">{formatBDT(product.price + (product.designCharge ?? 0))}</p></>
            ) : (
              <p className="text-sm font-bold">{hasSizes && product.sizes.length > 1 ? `From ${formatBDT(product.price + (product.designCharge ?? 0))}` : formatBDT(product.price + (product.designCharge ?? 0))}</p>
            )}
          </div>
        </div>
        {(product.servingSizes.length > 0 || product.flavors.length > 0) && <p className="mt-1 truncate text-[10px] text-muted-foreground">{[product.servingSizes.slice(0, 2).join(", "), product.flavors.slice(0, 2).join(", ")].filter(Boolean).join(" • ")}</p>}

        <div className="mt-auto pt-2.5 flex gap-1.5">
          {matrixActive ? (
            <Button asChild disabled={soldOut} className="h-9 flex-1 rounded-lg border-primary border-2 bg-white text-foreground text-xs font-extrabold hover:bg-primary hover:text-white">
              <Link href={`/product/${product.slug}`}>{soldOut ? "Unavailable" : "Buy Now"}</Link>
            </Button>
          ) : (
            <>
              {!soldOut && <div className="hidden h-9 items-center rounded-lg border border-border bg-background px-1 sm:flex"><button onClick={() => setQuantity((value) => Math.max(1, value - 1))} disabled={quantity <= 1} className="flex h-7 w-6 items-center justify-center rounded-full disabled:opacity-25" aria-label="Decrease quantity"><Minus className="h-3 w-3" /></button><span className="w-5 text-center text-xs font-bold">{quantity}</span><button onClick={() => setQuantity((value) => Math.min(product.stock, value + 1))} disabled={quantity >= product.stock} className="flex h-7 w-6 items-center justify-center rounded-full disabled:opacity-25" aria-label="Increase quantity"><Plus className="h-3 w-3" /></button></div>}
              <Button onClick={addToBag} disabled={soldOut} className={cn("h-9 flex-1 rounded-lg text-xs font-extrabold", added ? "bg-emerald-600 hover:bg-emerald-600" : "bg-primary text-white hover:bg-primary/90")}>
                {added ? <><Check className="mr-1.5 h-4 w-4" />Added</> : <><ShoppingBag className="mr-1.5 h-4 w-4" />{soldOut ? "Unavailable" : "Add to bag"}</>}
              </Button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
