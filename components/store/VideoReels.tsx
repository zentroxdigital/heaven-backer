"use client";

import Link from "next/link";
import { Play } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { formatBDT } from "@/lib/utils";
import { fetchProducts } from "@/lib/api/products";

export function VideoReels() {
  const { data } = useQuery({
    queryKey: ["products", "video-reels"],
    queryFn: () => fetchProducts({ limit: 20 }),
  });

  const reels = (data?.data ?? []).filter((p) => p.videoUrl).slice(0, 6);

  if (reels.length === 0) return null;

  return (
    <section className="luxury-container py-14 sm:py-20">
      <div className="mb-8">
        <p className="section-heading">Behind the bakes</p>
        <h2 className="display-heading mt-2.5 text-3xl sm:text-4xl">See the sweetness come together.</h2>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {reels.map((product) => (
          <Link
            key={product._id}
            href={`/product/${product.slug}`}
            className="group relative aspect-[9/16] w-48 shrink-0 overflow-hidden rounded-[1.5rem] bg-secondary sm:w-56"
          >
            <video
              src={product.videoUrl}
              muted
              loop
              playsInline
              autoPlay
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-lg">
              <Play className="h-3.5 w-3.5 fill-black text-black" />
            </div>
            <div className="absolute bottom-3 left-3 right-3 text-white">
              <p className="truncate text-sm font-medium">{product.title}</p>
              <p className="text-xs">{formatBDT(product.discountPrice ?? product.price)}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
