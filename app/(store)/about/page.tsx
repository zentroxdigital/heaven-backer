import type { Metadata } from "next";
import { CakeSlice, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Discover Heaven Bakers—freshly baked cakes, pastries and desserts made for memorable moments.",
};

import {
  Target,
  Eye,
  Award,
  Wallet,
  LayoutGrid,
  HeartHandshake,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PILLARS, type AboutData } from "@/lib/data/about_data";
// const PILLARS = [
//   {
//     number: "01",
//     title: "Quality First",
//     description:
//       "We prioritize product quality, taste, and consistency to ensure a satisfying experience for our customers.",
//     icon: Award,
//   },
//   {
//     number: "02",
//     title: "Affordable Excellence",
//     description:
//       "We believe quality food should be accessible. Our commitment is to offer delicious products at prices that provide excellent value.",
//     icon: Wallet,
//   },
//   {
//     number: "03",
//     title: "Variety of Choices",
//     description:
//       "We strive to offer a diverse selection of products to meet different tastes, preferences, and occasions.",
//     icon: LayoutGrid,
//   },
//   {
//     number: "04",
//     title: "Customer Satisfaction",
//     description:
//       "Our customers are at the center of everything we do. We value their expectations, feedback, and trust.",
//     icon: HeartHandshake,
//   },
//   {
//     number: "05",
//     title: "Commitment to Excellence",
//     description:
//       "We continuously strive to improve our products, services, and overall customer experience.",
//     icon: TrendingUp,
//   },
// ];



export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      {/* 1. Hero Header */}
      <section className="relative border-b border-stone-200/80 bg-white py-16 sm:py-24 dark:border-stone-800/80 dark:bg-stone-900/50">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-amber-400/15 blur-3xl"
        />

        <div className="site-container relative mx-auto max-w-4xl text-center">
          <span style={{fontFamily: "var(--font-signature)"}} className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold  tracking-widest text-amber-700 dark:text-amber-300">
            <Sparkles className="h-3.5 w-3.5" /> About Heaven Bakers
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[3.25rem]">
            Quality, Taste &amp;{" "}
            <span className="bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500 bg-clip-text text-transparent dark:from-amber-300 dark:via-amber-400 dark:to-orange-400">
              Happiness
            </span>{" "}
            in Every Bite.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-300">
            Making Every Moment More Delicious — crafted with care for everyday cravings and
            special celebrations.
          </p>
        </div>
      </section>

      {/* 2. Who We Are & Our Products */}
      <section className="site-container py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-5 lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
              Who We Are
            </p>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              A modern bakery &amp; food brand built around joy and togetherness
            </h2>
            <p className="text-base leading-relaxed text-stone-600 dark:text-stone-300">
              Heaven Bakers is a modern bakery and food brand dedicated to bringing quality,
              delicious taste, and affordability together in every product we offer.
            </p>
            <p className="text-base leading-relaxed text-stone-600 dark:text-stone-300">
              With a commitment to delivering enjoyable food experiences, Heaven Bakers strives to
              establish a distinctive presence in Bangladesh&apos;s bakery and food industry through
              product quality, variety, and customer satisfaction.
            </p>
            <p className="text-base leading-relaxed text-stone-600 dark:text-stone-300">
              We believe that great food is more than just something we eat. It brings people
              together, creates memorable moments, and adds joy to everyday life. This belief
              inspires us to focus on quality, taste, and customer experience in everything we do.
            </p>
          </div>

          {/* Side Card: Our Products */}
          <div className="rounded-3xl border border-amber-500/20 bg-[#FFFDF7] p-6 shadow-sm sm:p-8 lg:col-span-5 dark:border-stone-800 dark:bg-stone-900/90">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-700 dark:text-amber-400">
              <CakeSlice className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-xl font-extrabold tracking-tight">Our Products</h3>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-300">
              At Heaven Bakers, we believe that every customer deserves choices that match their
              taste and preferences.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-300">
              We are committed to offering a diverse range of bakery and food products designed to
              make everyday moments and special occasions more enjoyable.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-300">
              From everyday treats to products for special celebrations, our focus remains on
              delivering delightful experiences through taste and quality.
            </p>
            <div className="mt-6">
              <Button
                asChild
                className="gap-2 rounded-full bg-amber-500 px-6 text-sm font-bold text-stone-950 hover:bg-amber-400"
              >
                <Link href="/products">
                  Explore Menu <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission & Vision */}
      <section className="border-y border-stone-200/80 bg-[#FDF6E3]/70 py-16 sm:py-20 dark:border-stone-800 dark:bg-stone-900/40">
        <div className="site-container grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-amber-900/10 bg-white p-7 shadow-sm sm:p-9 dark:border-stone-800 dark:bg-stone-900">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-700 dark:text-amber-400">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="mt-5 text-2xl font-extrabold tracking-tight">Our Mission</h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-300">
              Our mission is to make quality bakery and food products accessible to everyone. We aim
              to deliver delicious products at affordable prices while maintaining consistent quality
              and building lasting relationships with our customers.
            </p>
          </div>

          <div className="rounded-3xl border border-amber-900/10 bg-white p-7 shadow-sm sm:p-9 dark:border-stone-800 dark:bg-stone-900">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-700 dark:text-amber-400">
              <Eye className="h-5 w-5" />
            </div>
            <h2 className="mt-5 text-2xl font-extrabold tracking-tight">Our Vision</h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-300">
              Our vision is to become one of Bangladesh&apos;s most trusted, recognized, and
              customer-preferred bakery and food brands.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-300">
              We aspire to build a brand where quality, innovation, service excellence, and customer
              satisfaction remain at the heart of everything we do.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Heaven Bakers (5 Pillars) */}
      <section className="site-container py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
            Why Choose Heaven Bakers?
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Five reasons customers come back for more
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((pillar:AboutData) => {
            const IconComponent = pillar.icon;
            return (
              <div
                key={pillar.number}
                className="group rounded-2xl border border-stone-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/60 hover:shadow-md dark:border-stone-800 dark:bg-stone-900/90"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-700 transition-colors group-hover:bg-amber-500 group-hover:text-stone-950 dark:text-amber-400">
                   <span className="h-5 w-5">
                      {IconComponent}
                   </span>
                    
                  </span>
                  <span className="font-mono text-xs font-bold text-stone-400 group-hover:text-amber-600 dark:group-hover:text-amber-400">
                    {pillar.number}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold tracking-tight">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Our Commitment & Be a Part of Our Journey */}
      <section className="site-container pb-16 sm:pb-24">
        <div className="rounded-3xl border border-stone-800 bg-stone-950 px-6 py-12 text-white shadow-xl sm:px-12 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <span style={{fontFamily: "var(--font-signature)"}} className="inline-block rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold  tracking-widest text-amber-300">
                Our Commitment
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Every customer matters — today and for the long run
              </h2>
              <p className="text-sm leading-relaxed text-stone-300 sm:text-base">
                At Heaven Bakers, every customer matters. We are committed to maintaining quality,
                providing attentive service, and creating positive experiences with every
                interaction.
              </p>
              <p className="text-sm leading-relaxed text-stone-300 sm:text-base">
                We believe the true success of a brand goes beyond the products it offers. It is
                built on customer trust, satisfaction, and meaningful long-term relationships.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:p-8 lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Be a Part of Our Journey
              </p>
              <h3 className="mt-2 text-xl font-extrabold tracking-tight text-white">
                Every beautiful moment deserves something delicious.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-300">
                Join Heaven Bakers and experience the perfect blend of taste, quality, and
                happiness.
              </p>
              <p className="mt-3 text-xs font-semibold italic text-amber-200/90">
                Heaven Bakers — Making Every Moment More Delicious.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  asChild
                  className="rounded-full bg-amber-500 px-6 text-sm font-bold text-stone-950 hover:bg-amber-400"
                >
                  <Link href="/branches">Find an Outlet</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="rounded-full border-white/25 bg-transparent px-6 text-sm font-semibold text-white hover:bg-white/10"
                >
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
