import Link from "next/link";
import { ArrowRight, PartyPopper } from "lucide-react";

export function CTABand() {
  return (
    <section className="relative overflow-hidden bg-stone-950 py-16 text-center text-white sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl"
      />
      <div className="site-container relative">
        <span style={{fontFamily: "var(--font-signature)"}} className="mx-auto inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-bold tracking-widest text-primary">
          <PartyPopper className="h-3.5 w-3.5" /> Celebrating Something?
        </span>
        <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
          Order your celebration cake, <span className="text-primary">today</span>.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-stone-300 sm:text-base">
          Birthdays, weddings, anniversaries or just because — tell us the occasion and
          we'll bake something unforgettable, fresh and ready on time.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/products"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-8 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/30 transition-all hover:brightness-110 active:scale-[0.98]"
          >
            Browse Menu <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/30 bg-white/5 px-8 text-sm font-semibold text-white backdrop-blur transition-all hover:border-white/50 hover:bg-white/10"
          >
            Custom Order
          </Link>
        </div>
      </div>
    </section>
  );
}
