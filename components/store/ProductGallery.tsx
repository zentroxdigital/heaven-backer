"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function ProductGallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x}% ${y}%`);
  }

  return (
    <div className="mx-auto w-full max-w-[460px] space-y-3 lg:mx-0">
      <div
        className="surface-card relative aspect-square w-full overflow-hidden p-3"
        onMouseEnter={() => setZoomed(true)}
        onMouseLeave={() => setZoomed(false)}
        onMouseMove={handleMouseMove}
      >
        <div className="relative h-full w-full overflow-hidden rounded-[1.1rem] bg-secondary">
          <Image
            src={images[active]}
            alt={title}
            fill
            priority
            sizes="(min-width: 1024px) 460px, 90vw"
            className="object-cover transition-transform duration-300"
            style={{ transformOrigin: origin, transform: zoomed ? "scale(1.5)" : "scale(1)" }}
          />
        </div>
      </div>
      {images.length > 1 && (
        <div className="grid grid-cols-5 gap-2">
          {images.map((img, i) => (
            <button
              key={img}
              onClick={() => setActive(i)}
              className={cn(
                "relative aspect-square overflow-hidden rounded-lg border-2 bg-secondary transition-all",
                active === i ? "border-primary" : "border-transparent opacity-70 hover:opacity-100"
              )}
            >
              <Image src={img} alt={`${title} ${i + 1}`} fill sizes="90px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
