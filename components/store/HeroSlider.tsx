"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight, CakeSlice, Clock3, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SLIDES = [
  {
    eyebrow: "Signature celebration cakes",
    title: "Baked to make your moments unforgettable.",
    description: "Thoughtfully designed cakes, fresh flavors and beautiful finishes—made for birthdays, weddings and every little win.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=90&w=1800&auto=format&fit=crop",
    href: "/products?productType=cake",
    label: "Celebration Cakes",
    tone: "Made to order",
  },
  {
    eyebrow: "Fresh from the oven",
    title: "Slow mornings deserve something flaky.",
    description: "Golden pastries, soft centers and fresh-baked comfort prepared daily for your coffee breaks and shared tables.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=90&w=1800&auto=format&fit=crop",
    href: "/products?productType=pastry",
    label: "Daily Pastries",
    tone: "Baked daily",
  },
  {
    eyebrow: "Small treats, big joy",
    title: "Desserts made for the sweet side of life.",
    description: "Creamy, chocolatey and delightfully playful treats to gift, share or keep entirely for yourself.",
    image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?q=90&w=1800&auto=format&fit=crop",
    href: "/products?productType=dessert",
    label: "Sweet Desserts",
    tone: "Joy in every bite",
  },
];

const AUTOPLAY_MS = 6500;

export function HeroSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selected, setSelected] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    timer.current = setInterval(() => emblaApi.scrollNext(), AUTOPLAY_MS);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [emblaApi, selected]);

  return (
    <section className="relative overflow-hidden pb-6 pt-4 sm:pb-8 sm:pt-6 lg:pb-10">
      <div className="soft-grid pointer-events-none absolute inset-x-0 top-0 h-[80%] opacity-25" />
      <div className="luxury-container relative">
        <div className="overflow-hidden rounded-[1.75rem] border border-border/70 bg-[#f5e8df] shadow-[0_16px_50px_-32px_rgba(74,28,25,.4)] dark:bg-[#241512] lg:rounded-[2rem]" ref={emblaRef}>
          <div className="flex">
            {SLIDES.map((slide, index) => (
              <article key={slide.label} className="grid min-w-0 flex-[0_0_100%] lg:grid-cols-[0.92fr_1.08fr]">
                <div className="relative flex min-h-[360px] flex-col justify-center px-6 py-10 sm:px-9 lg:min-h-[440px] lg:px-12 xl:px-14">
                  <div className={cn("max-w-xl", index === selected && "animate-reveal-up")}>
                    <p className="section-heading flex items-center gap-2"><Sparkles className="h-3.5 w-3.5" />{slide.eyebrow}</p>
                    <h1 className="display-heading mt-4 text-[clamp(2rem,3.6vw,3.25rem)] text-[#111111] dark:text-[#f5f0e0]">{slide.title}</h1>
                    <p className="mt-5 max-w-lg text-sm leading-7 text-[#6f5550] dark:text-[#cbb8b1]">{slide.description}</p>
                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                      <Button asChild size="lg" className="brand-button h-[48px] gap-2 px-6"><Link href={slide.href}>Explore the menu <ArrowUpRight className="h-4 w-4" /></Link></Button>
                      <Button asChild size="lg" variant="outline" className="h-[48px] rounded-full border-[#bfa8a0]/60 bg-white/35 px-6 font-bold backdrop-blur hover:bg-white/70 dark:bg-white/5 dark:hover:bg-white/10"><Link href="/contact">Plan a custom cake</Link></Button>
                    </div>
                    <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-[11px] font-bold uppercase tracking-[0.13em] text-[#7b625d] dark:text-[#bda9a3]">
                      <span className="flex items-center gap-2"><Clock3 className="h-4 w-4 text-primary" /> Prepared fresh</span>
                      <span className="flex items-center gap-2"><Star className="h-4 w-4 fill-primary text-primary" /> Made with care</span>
                    </div>
                  </div>
                </div>

                <div className="relative min-h-[300px] overflow-hidden lg:m-2.5 lg:ml-0 lg:min-h-0 lg:rounded-[1.5rem]">
                  <Image src={slide.image} alt={slide.label} fill priority={index === 0} sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/40 via-transparent to-white/5" />
                  <div className="glass-panel absolute left-4 top-4 rounded-2xl px-3.5 py-2.5 sm:left-6 sm:top-6">
                    <p className="text-[9px] font-black uppercase tracking-[0.2em] text-primary">Heaven Bakers favorite</p>
                    <p className="mt-1 font-serif text-base font-semibold text-[#111111] dark:text-white">{slide.tone}</p>
                  </div>
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white sm:bottom-6 sm:left-6 sm:right-6">
                    <div><p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/70">Discover</p><p className="mt-1 font-serif text-xl font-semibold sm:text-2xl">{slide.label}</p></div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/15 backdrop-blur"><CakeSlice className="h-4 w-4" /></span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between px-2">
          <div className="flex gap-2">
            {SLIDES.map((slide, index) => <button key={slide.label} onClick={() => emblaApi?.scrollTo(index)} className={cn("h-2 rounded-full transition-all duration-500", selected === index ? "w-10 bg-primary" : "w-2 bg-primary/20 hover:bg-primary/45")} aria-label={`Show ${slide.label}`} />)}
          </div>
          <div className="flex gap-2">
            <button onClick={scrollPrev} className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card transition-all hover:border-primary hover:bg-primary hover:text-white" aria-label="Previous slide"><ArrowLeft className="h-4 w-4" /></button>
            <button onClick={scrollNext} className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card transition-all hover:border-primary hover:bg-primary hover:text-white" aria-label="Next slide"><ArrowRight className="h-4 w-4" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
