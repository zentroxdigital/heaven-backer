import Image from "next/image";
import Link from "next/link";

const FEATURES = [
  {
    icon: "/icon-cake.webp",
    title: "Products",
    lines: ["Cakes, pastries, desserts", "& savory treats."],
    href: "/products",
  },
  {
    icon: "/icon-custom.webp",
    title: "Custom Orders",
    lines: ["Tell us the occasion,", "we'll bake it."],
    href: "/contact",
  },
  {
    icon: "/icon-recipes.webp",
    title: "Recipes & Tips",
    lines: ["Baking stories", "from our kitchen."],
    href: "/blog",
  },
];

export function FeatureLinksStrip() {
  return (
    <div className="relative z-20 site-container -mt-16 sm:-mt-20">
      <div className="rounded-[28px] border border-white/40 bg-white/25 p-2 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.35)] backdrop-blur-sm">
        <div className="grid grid-cols-1 gap-8 rounded-[22px] bg-white p-8 sm:grid-cols-3 sm:p-10">
          {FEATURES.map((feature) => (
            <Link key={feature.title} href={feature.href} className="group flex flex-col items-center text-center sm:flex-row sm:items-center sm:text-left sm:gap-5">
              <div className="relative h-[100px] w-[100px] shrink-0 transition-transform group-hover:scale-105">
                <Image src={feature.icon} alt={feature.title} fill sizes="100px" className="object-contain" />
              </div>
              <div className="mt-2 min-w-0 sm:mt-0">
                <h3
                  className="text-[38px] leading-tight text-foreground transition-colors group-hover:text-primary"
                  style={{ fontFamily: "var(--font-signature)", fontWeight: 700, WebkitTextStroke: "0.6px currentColor" }}
                >
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {feature.lines[0]}
                  <br />
                  {feature.lines[1]}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
