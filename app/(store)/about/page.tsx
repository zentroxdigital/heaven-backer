import type { Metadata } from "next";
import Image from "next/image";
import { CakeSlice, Heart, Leaf, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Discover Red Cherry Bakery—freshly baked cakes, pastries and desserts made for memorable moments.",
};

const VALUES = [
  { icon: Leaf, title: "Fresh Ingredients", text: "We select dependable ingredients and prepare every item with care." },
  { icon: CakeSlice, title: "Made for You", text: "From everyday treats to custom celebration cakes, every order matters." },
  { icon: Heart, title: "Baked with Care", text: "Flavor, freshness and thoughtful presentation guide everything we make." },
  { icon: Sparkles, title: "Sweet Celebrations", text: "We help turn birthdays, weddings and small wins into lasting memories." },
];

export default function AboutPage() {
  return (
    <div>
      <section className="relative h-[62vh] min-h-[480px] w-full overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1556217477-d325251ece38?q=80&w=1920&auto=format&fit=crop" alt="Freshly baked Red Cherry Bakery treats" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-black/55" />
        <div className="luxury-container relative flex h-full flex-col items-start justify-end pb-16 text-white">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/80">Our Story</p>
          <h1 className="display-heading mt-4 max-w-3xl text-5xl sm:text-7xl">Baking warmth into every celebration.</h1>
        </div>
      </section>

      <section className="luxury-container py-20 sm:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="section-heading">Who We Are</p>
            <h2 className="display-heading mt-3 text-4xl sm:text-5xl">Freshly baked happiness, made to share.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Red Cherry Bakery brings together comforting flavors, careful craftsmanship and joyful presentation.
              Our menu includes celebration cakes, pastries, desserts and savory favorites made for both quiet treats
              and life&apos;s biggest occasions.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Every order is prepared with attention to freshness and detail. Whether you are choosing a favorite
              flavor or planning a custom cake, we want the experience to feel simple, warm and memorable.
            </p>
          </div>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-secondary">
            <Image src="https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=80&w=1000&auto=format&fit=crop" alt="A handcrafted celebration cake" fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/30">
        <div className="luxury-container py-20 sm:py-24">
          <div className="text-center"><p className="section-heading">What Matters to Us</p><h2 className="display-heading mt-3 text-4xl sm:text-5xl">The Red Cherry promise.</h2></div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, text }) => <div key={title} className="surface-card interactive-card p-7 text-center"><span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-primary"><Icon className="h-5 w-5" strokeWidth={1.5} /></span><h3 className="mt-5 font-serif text-xl font-semibold">{title}</h3><p className="mt-3 text-xs leading-6 text-muted-foreground">{text}</p></div>)}
          </div>
        </div>
      </section>
    </div>
  );
}
