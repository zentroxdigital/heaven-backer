"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSlider() {
  return (
    <section className="dark-section relative overflow-hidden">
      <div className="site-container relative z-10 grid min-h-[520px] items-center gap-8 py-16 lg:grid-cols-2 lg:gap-12 lg:py-20">
        <div className="max-w-xl">
          <span className="section-label"><ShoppingBag className="h-3.5 w-3.5" /> Freshly Baked Daily</span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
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

        <div className="relative hidden lg:block">
          <div className="relative mx-auto aspect-square max-w-md overflow-hidden rounded-2xl border-2 border-primary/20">
            <Image
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=90&w=1200&auto=format&fit=crop"
              alt="Celebration cake by Heaven Bakers"
              fill
              priority
              sizes="(min-width: 1024px) 450px, 0px"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-3 -left-4 rounded-xl border border-primary/20 bg-[#1a1a1a] px-5 py-3.5 shadow-lg">
            <p className="text-xs font-bold text-gray-400">Popular pick</p>
            <p className="mt-0.5 text-sm font-extrabold text-white">Custom Celebration Cakes</p>
          </div>
          <div className="absolute -right-3 top-8 rounded-xl border border-primary/20 bg-[#1a1a1a] px-4 py-3 shadow-lg">
            <p className="text-xl font-extrabold text-primary">4.9★</p>
            <p className="text-[10px] text-gray-400">Customer Rating</p>
          </div>
        </div>
      </div>
    </section>
  );
}
