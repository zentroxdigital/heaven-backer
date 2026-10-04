import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart, Leaf } from "lucide-react";

export function BakeryStory() {
  return (
    <>
      <section className="py-16 sm:py-20">
        <div className="site-container grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
          <div className="relative min-h-[360px] sm:min-h-[440px]">
            <div className="absolute inset-x-8 inset-y-0 overflow-hidden rounded-xl sm:right-0">
              <Image src="https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=90&w=1400&auto=format&fit=crop" alt="A handcrafted Heaven Bakers cake" fill sizes="(min-width: 1024px) 52vw, 100vw" className="object-cover" />
            </div>
            <div className="rounded-xl border border-border bg-card shadow-sm absolute bottom-5 left-0 max-w-[230px] p-4 sm:bottom-7 sm:max-w-xs sm:p-5">
              <Heart className="h-4 w-4 fill-primary text-primary" />
              <p className="mt-2.5 text-base font-semibold leading-snug text-foreground">"The best recipes begin with a reason to bring people together."</p>
              <p className="mt-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-primary">The Heaven Bakers belief</p>
            </div>
          </div>

          <div>
            <p className="section-label flex items-center gap-2"><Leaf className="h-3.5 w-3.5" />Our bakery story</p>
            <h2 className="section-title mt-3 text-3xl sm:text-4xl lg:text-[2.75rem]">Baking warmth into the everyday.</h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">Heaven Bakers is built around the simple joy of sharing something freshly made. From quiet afternoon treats to once-in-a-lifetime celebrations, we bring care, flavor and a little beauty to every order.</p>
            <div className="mt-7 grid grid-cols-2 gap-3">
              {[{ value: "Fresh", label: "Prepared with care" }, { value: "Custom", label: "Made for your moment" }, { value: "Local", label: "Proudly serving Feni" }, { value: "Joyful", label: "Beautifully presented" }].map((stat) => <div key={stat.value} className="rounded-xl border border-border/70 bg-card p-4"><p className="text-xl font-semibold text-primary">{stat.value}</p><p className="mt-1 text-xs text-muted-foreground">{stat.label}</p></div>)}
            </div>
            <Link href="/about" className="mt-7 inline-flex items-center gap-2 rounded-lg border border-foreground/15 px-6 py-3 text-sm font-bold transition-all hover:border-primary hover:bg-primary hover:text-white">Read our story <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
