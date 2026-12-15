import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

const SERVICES = [
  {
    id: "01",
    tag: "Celebrations",
    img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=600&auto=format&fit=crop",
    title: "Signature Cakes",
    text: "Birthday, wedding & celebration cakes baked to order with rich layers and balanced sweetness.",
    href: "/products?productType=cake",
    cta: "Explore Cakes",
  },
  {
    id: "02",
    tag: "Morning Batch",
    img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop",
    title: "Artisan Pastries",
    text: "Flaky croissants, butter cookies, and oven-fresh pastries crafted every single morning.",
    href: "/products?productType=pastry",
    cta: "Explore Pastries",
  },
  {
    id: "03",
    tag: "Tailor-Made",
    img: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=600&auto=format&fit=crop",
    title: "Custom Orders",
    text: "Share your theme, flavor, and size — we craft bespoke treats tailored to your event.",
    href: "/contact",
    cta: "Order Custom",
  },
  {
    id: "04",
    tag: "Feni City",
    img: "https://images.unsplash.com/photo-1572195577046-2f25894c06fc?q=80&w=600&auto=format&fit=crop",
    title: "Fast Home Delivery",
    text: "Carefully packed same-day doorstep delivery across Feni City so everything arrives fresh.",
    href: "/contact",
    cta: "Check Delivery",
  },
];

export function ServicesGrid() {
  return (
    <section className="relative overflow-hidden bg-stone-50 py-16 text-stone-900 sm:py-24 dark:bg-stone-950 dark:text-stone-100">
      {/* Subtle Ambient Background Accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-400/15 blur-3xl"
      />

      <div className="site-container relative">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-stone-200 pb-8 md:flex-row md:items-end dark:border-stone-800">
          <div>
            <span style={{fontFamily: "var(--font-signature)"}} className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold  tracking-widest text-amber-700 dark:text-amber-300">
              <Sparkles className="h-3.5 w-3.5" /> What We Offer
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Crafted for{" "}
              <span className="text-amber-600 dark:text-amber-400">every craving</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-400">
            From daily morning bakes to custom celebration boxes and quick city delivery — everything is made fresh with care.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <Link
              key={service.id}
              href={service.href}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-stone-200/90 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-400/60 hover:shadow-xl dark:border-stone-800 dark:bg-stone-900/90 dark:hover:border-amber-500/50"
            >
              <div>
                {/* Top Meta Bar */}
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-xs font-bold tracking-wider text-stone-400 transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                    {service.id}
                  </span>
                  <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-semibold text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                    {service.tag}
                  </span>
                </div>

                {/* Image Frame */}
                <div className="relative h-44 w-full overflow-hidden rounded-xl bg-stone-100 dark:bg-stone-800">
                  <Image
                    src={service.img}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Text Content */}
                <h3 className="mt-5 text-lg font-bold tracking-tight text-stone-900 transition-colors group-hover:text-amber-700 dark:text-white dark:group-hover:text-amber-400">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  {service.text}
                </p>
              </div>

              {/* Bottom Action Row */}
              <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-3.5 text-xs font-bold uppercase tracking-wider text-stone-800 transition-colors group-hover:text-amber-600 dark:border-stone-800/80 dark:text-stone-200 dark:group-hover:text-amber-400">
                <span>{service.cta}</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-stone-100 transition-all duration-300 group-hover:bg-amber-500 group-hover:text-stone-950 dark:bg-stone-800">
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}