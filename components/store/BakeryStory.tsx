import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Cake, Clock, Heart, MapPin } from "lucide-react";

const HIGHLIGHTS = [
  { icon: Clock, title: "Baked Fresh", desc: "Every single day" },
  { icon: Heart, title: "Made with Love", desc: "From our family" },
  { icon: Cake, title: "Custom Orders", desc: "For your moment" },
  { icon: MapPin, title: "Proudly Local", desc: "Serving Feni" },
];

export function BakeryStory() {
  return (
    <section className="relative overflow-hidden bg-[#faf5ef] py-20 sm:py-28 dark:bg-white/[0.03]">
      <div className="site-container">
        {/* Top: centered heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
            Our Story
          </span>
          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Where every bite tells a <span className="text-primary">story</span>
          </h2>
        </div>

        {/* Middle: 3-column — image | text | image */}
        <div className="mt-14 grid items-center gap-8 lg:grid-cols-[1fr_1.2fr_1fr] lg:gap-10">
          {/* Left image */}
          <div className="relative hidden aspect-[3/4] overflow-hidden rounded-3xl lg:block">
            <Image
              src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=85&w=800&auto=format&fit=crop"
              alt="Baker preparing fresh bread"
              fill
              sizes="(min-width: 1024px) 30vw, 0px"
              className="object-cover"
            />
          </div>

          {/* Center text */}
          <div className="text-center">
            <p className="text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9">
              Heaven Bakers started with a simple belief — the best things in life are
              baked from scratch. Every morning we fire up our ovens, mix honest ingredients
              and create treats that bring families together.
            </p>
            <p className="mt-5 text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9">
              From birthday cakes to fresh pastries, each order carries the warmth of our kitchen
              straight to your table.
            </p>

            {/* Quote */}
            <div className="mx-auto mt-8 max-w-md rounded-2xl border border-primary/20 bg-white p-6 shadow-sm dark:bg-card">
              <Heart className="mx-auto h-5 w-5 fill-primary text-primary" />
              <p className="mt-3 text-sm font-semibold italic leading-relaxed text-foreground">
                "The best recipes begin with a reason to bring people together."
              </p>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                The Heaven Bakers Belief
              </p>
            </div>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 hover:brightness-110"
            >
              Read Our Full Story
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Right image */}
          <div className="relative hidden aspect-[3/4] overflow-hidden rounded-3xl lg:block">
            <Image
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=85&w=800&auto=format&fit=crop"
              alt="Freshly decorated cakes"
              fill
              sizes="(min-width: 1024px) 30vw, 0px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Mobile images — horizontal scroll */}
        <div className="mt-10 flex gap-4 overflow-x-auto pb-2 lg:hidden">
          <div className="relative aspect-[4/3] w-[70%] shrink-0 overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=85&w=800&auto=format&fit=crop"
              alt="Baker preparing fresh bread"
              fill
              sizes="70vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/3] w-[70%] shrink-0 overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=85&w=800&auto=format&fit=crop"
              alt="Freshly decorated cakes"
              fill
              sizes="70vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Bottom highlights */}
        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <p className="mt-3 text-sm font-bold text-foreground">{title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
