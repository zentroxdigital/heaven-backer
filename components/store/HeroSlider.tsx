import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Clock, MapPin, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const FLOATING_CARDS = [
  {
    src: "/hero-burger.jpg",
    alt: "Signature Burger",
    label: "Signature Burger",
    price: "৳250",
    badge: "Bestseller",
    sizeClass: "w-[200px] h-[200px] sm:w-[260px] sm:h-[260px] lg:w-[290px] lg:h-[290px]",
    positionClass: "left-[2%] top-2 sm:left-[6%]",
    rotate: "-4deg",
    dropDelay: "0s",
    glowColor: "bg-amber-500/30",
  },
  {
    src: "/hero-pizza.jpg",
    alt: "Artisan Pizza",
    label: "Cheesy Pizza",
    price: "৳450",
    sizeClass: "w-[160px] h-[160px] sm:w-[200px] sm:h-[200px] lg:w-[220px] lg:h-[220px]",
    positionClass: "right-[2%] top-[120px] sm:top-[150px]",
    rotate: "5deg",
    dropDelay: "0.12s",
    glowColor: "bg-orange-400/30",
  },
  {
    src: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=90&w=400&auto=format&fit=crop",
    alt: "Special Shawarma",
    label: "Special Shawarma",
    price: "৳180",
    sizeClass: "w-[150px] h-[150px] sm:w-[180px] sm:h-[180px] lg:w-[195px] lg:h-[195px]",
    positionClass: "left-[22%] bottom-2 sm:left-[26%]",
    rotate: "-3deg",
    dropDelay: "0.24s",
    glowColor: "bg-rose-400/30",
  },
];

export function HeroSlider() {
  return (
    <section className="relative overflow-hidden bg-stone-950">
      {/* Background Image visible across the full section */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Image
          src="/hero-bakery-case.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-105 object-cover object-center opacity-70 blur-[1.5px]"
        />
        {/* Even, subtle tint so the bakery case stays visible on both left and right */}
        <div className="absolute inset-0 bg-stone-950/45" />
        {/* Soft vignette around edges & behind text for readability */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_50%,rgba(12,10,9,0.78)_0%,rgba(12,10,9,0.35)_65%,rgba(12,10,9,0.6)_100%)]" />
      </div>

      <div className="site-container relative py-16 lg:py-24">
        <div className="flex flex-col items-center gap-14 lg:flex-row lg:items-center lg:justify-between">
          {/* Left Content Column with subtle backdrop backing */}
          <div className="max-w-xl rounded-3xl bg-stone-950/35 p-1 backdrop-blur-[2px] sm:bg-transparent sm:p-0 sm:backdrop-blur-none lg:w-1/2">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-stone-950/65 px-3.5 py-1.5 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span
                className="text-lg text-amber-200"
                style={{ fontFamily: "var(--font-signature)" }}
              >
                Freshly Baked & Crafted Daily
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.75)] sm:text-5xl lg:text-[3.5rem]">
              Taste the joy of{" "}
              <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-orange-400 bg-clip-text text-transparent">
                handcrafted
              </span>{" "}
              baking & treats.
            </h1>

            <p className="mt-5 max-w-lg text-base font-normal leading-relaxed text-stone-200 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] sm:text-lg">
              Artisan cakes, flaky pastries, and savory favorites — baked fresh every morning for your sweetest celebrations and everyday cravings.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                asChild
                size="lg"
                className="h-12 gap-2 rounded-full bg-amber-500 px-8 text-sm font-bold text-stone-950 shadow-lg shadow-amber-500/30 transition-all hover:bg-amber-400 hover:shadow-amber-500/45 active:scale-[0.98]"
              >
                <Link href="/products">
                  Browse Menu <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full border border-white/30 bg-stone-950/55 px-8 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-white/50 hover:bg-stone-950/75"
              >
                <Link href="/contact">Custom Order</Link>
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 rounded-2xl border border-white/15 bg-stone-950/50 p-4 backdrop-blur-md">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <div>
                  <p className="text-sm font-bold text-white sm:text-base">100% Pure</p>
                  <p className="text-xs text-stone-300">Fresh Ingredients</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <div>
                  <p className="text-sm font-bold text-white sm:text-base">Oven Fresh</p>
                  <p className="text-xs text-stone-300">Baked Every Day</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <div>
                  <p className="text-sm font-bold text-white sm:text-base">Feni City</p>
                  <p className="text-xs text-stone-300">Fast Home Delivery</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Floating Food Cards */}
          <div className="relative h-[380px] w-full sm:h-[460px] lg:h-[540px] lg:w-1/2">
            {FLOATING_CARDS.map((card) => (
              <div
                key={card.alt}
                className={`absolute ${card.positionClass}`}
                style={{ transform: `rotate(${card.rotate})` }}
              >
                <div
                  className="hero-card-anim group"
                  style={
                    {
                      "--drop-delay": card.dropDelay,
                      "--float-delay": `calc(1.3s + ${card.dropDelay})`,
                    } as CSSProperties
                  }
                >
                  <div className={`relative ${card.sizeClass}`}>
                    <div
                      aria-hidden
                      className={`pointer-events-none absolute -inset-3 -z-10 rounded-full blur-2xl transition-opacity duration-500 group-hover:opacity-100 ${card.glowColor}`}
                    />

                    {card.badge && (
                      <span className="absolute -top-2 right-3 z-20 rounded-full bg-amber-500 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-stone-950 shadow-md">
                        {card.badge}
                      </span>
                    )}

                    <div className="relative h-full w-full overflow-hidden rounded-full border-[5px] border-white/90 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)] ring-1 ring-black/10 transition-transform duration-500 group-hover:scale-105">
                      <Image
                        src={card.src}
                        alt={card.alt}
                        fill
                        sizes="(max-width: 640px) 200px, 300px"
                        className="object-cover"
                      />
                    </div>

                    {card.label && (
                      <div className="absolute -bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-stone-200/80 bg-white/95 px-4 py-1.5 text-xs font-bold text-stone-900 shadow-xl backdrop-blur-md sm:text-sm">
                        <span>{card.label}</span>
                        <span className="h-1 w-1 rounded-full bg-stone-300" />
                        <span className="font-extrabold text-amber-600">{card.price}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}