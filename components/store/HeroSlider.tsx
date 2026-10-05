"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowRight, ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const HERO_IMAGES = [
  { src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=90&w=1200&auto=format&fit=crop", alt: "Celebration cake" },
  { src: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=90&w=1200&auto=format&fit=crop", alt: "Fresh pastries" },
  { src: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?q=90&w=1200&auto=format&fit=crop", alt: "Sweet desserts" },
  { src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=90&w=1200&auto=format&fit=crop", alt: "Artisan bread" },
  { src: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=90&w=1200&auto=format&fit=crop", alt: "Wedding cake" },
];

export function HeroSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 30 });
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setActiveIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    const interval = setInterval(() => emblaApi.scrollNext(), 4000);
    return () => { clearInterval(interval); emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  return (
    <section className="dark-section relative overflow-hidden">
      {/* Text content */}
      <div className="site-container relative z-10 py-16 lg:min-h-[540px] lg:py-24">
        <div className="flex min-h-[inherit] items-center">
          <div className="max-w-xl lg:w-1/2 lg:pr-12">
            <span className="section-label"><ShoppingBag className="h-3.5 w-3.5" /> Freshly Baked Daily</span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              Taste the joy of <span className="text-primary">handcrafted</span> baking.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-gray-400 sm:text-lg">
              Cakes, pastries, desserts and savory treats — made fresh every day for your sweetest moments and everyday cravings.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="brand-button h-12 gap-2 px-8 text-sm">
                <Link href="/products">Browse Menu <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-lg border-white/20 bg-white/5 px-8 text-sm font-bold text-white hover:bg-white/10">
                <Link href="/contact">Custom Order</Link>
              </Button>
            </div>
            <div className="mt-8 flex gap-8 border-t border-white/10 pt-6">
              <div><p className="text-2xl font-extrabold text-primary">100%</p><p className="mt-1 text-xs text-gray-500">Fresh Ingredients</p></div>
              <div><p className="text-2xl font-extrabold text-primary">Daily</p><p className="mt-1 text-xs text-gray-500">Baked Fresh</p></div>
              <div><p className="text-2xl font-extrabold text-primary">Feni</p><p className="mt-1 text-xs text-gray-500">Home Delivery</p></div>
            </div>
          </div>
        </div>
      </div>

      {/* Image slider — mobile: normal flow below text, desktop: absolute right half */}
      <div className="relative aspect-[16/9] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 lg:aspect-auto">
        <div className="h-full overflow-hidden" ref={emblaRef}>
          <div className="flex h-full">
            {HERO_IMAGES.map((img, i) => (
              <div key={i} className="relative min-w-0 flex-[0_0_100%] h-full">
                <Image src={img.src} alt={img.alt} fill priority={i === 0} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Navigation pill */}
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-black/60 px-4 py-2 shadow-xl backdrop-blur-md lg:bottom-8">
          <button onClick={scrollPrev} className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-gray-400 transition-colors hover:border-primary hover:text-primary" aria-label="Previous"><ChevronLeft className="h-3.5 w-3.5" /></button>
          <div className="flex gap-1.5">
            {HERO_IMAGES.map((_, i) => (
              <button key={i} onClick={() => emblaApi?.scrollTo(i)} className={cn("h-1.5 rounded-full transition-all duration-300", i === activeIndex ? "w-6 bg-primary" : "w-1.5 bg-white/25 hover:bg-white/40")} aria-label={`Slide ${i + 1}`} />
            ))}
          </div>
          <button onClick={scrollNext} className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-gray-400 transition-colors hover:border-primary hover:text-primary" aria-label="Next"><ChevronRight className="h-3.5 w-3.5" /></button>
        </div>

        {/* Rating badge */}
        <div className="absolute left-4 top-4 rounded-xl border border-primary/20 bg-black/60 px-4 py-3 shadow-lg backdrop-blur-sm lg:left-6 lg:top-8">
          <p className="text-xl font-extrabold text-primary">4.9★</p>
          <p className="text-[10px] text-gray-400">Customer Rating</p>
        </div>
      </div>
    </section>
  );
}
