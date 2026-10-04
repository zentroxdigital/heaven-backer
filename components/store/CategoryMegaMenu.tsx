"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  ArrowUpRight,
  CakeSlice,
  Cookie,
  IceCreamBowl,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { fetchCategories } from "@/lib/api/categories";
import { NavigationMenuLink } from "@/components/ui/navigation-menu";
import { Skeleton } from "@/components/ui/skeleton";

const BAKERY_TYPES = [
  {
    label: "Celebration Cakes",
    description: "Made for birthdays, milestones & more",
    productType: "cake",
    icon: CakeSlice,
    accent: "bg-[#fbe7e4] text-[#bd1e2d] dark:bg-red-950/70 dark:text-red-300",
  },
  {
    label: "Fresh Pastries",
    description: "Flaky, golden and baked every day",
    productType: "pastry",
    icon: Cookie,
    accent: "bg-[#f7ead6] text-[#9a6029] dark:bg-amber-950/60 dark:text-amber-300",
  },
  {
    label: "Sweet Desserts",
    description: "Small delights for your sweetest moments",
    productType: "dessert",
    icon: IceCreamBowl,
    accent: "bg-[#f4e5ef] text-[#9b3c75] dark:bg-fuchsia-950/50 dark:text-fuchsia-300",
  },
  {
    label: "Savory Bakes",
    description: "Warm, comforting bites for any time",
    productType: "savory",
    icon: UtensilsCrossed,
    accent: "bg-[#e9eee3] text-[#587044] dark:bg-emerald-950/50 dark:text-emerald-300",
  },
] as const;

export function CategoryMegaMenu() {
  const { data: categories, isLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });

  return (
    <div className="w-[min(92vw,860px)] overflow-hidden rounded-[1.75rem] bg-[#fffaf4] p-2 text-foreground shadow-[0_24px_70px_rgba(65,36,31,0.18)] dark:bg-[#211714] dark:shadow-[0_28px_80px_rgba(0,0,0,0.55)]">
      <div className="grid gap-2 md:grid-cols-[245px_1fr]">
        <NavigationMenuLink asChild>
          <Link
            href="/products"
            className="group relative flex min-h-[305px] flex-col justify-between overflow-hidden rounded-[1.35rem] bg-[#8f1521] p-6 text-white dark:bg-gradient-to-br dark:from-[#8f1521] dark:to-[#4b0c13]"
          >
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/15" />
            <div className="pointer-events-none absolute -bottom-20 -left-12 h-48 w-48 rounded-full bg-white/[0.06]" />
            <div className="relative">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 ring-1 ring-inset ring-white/20">
                <Sparkles className="h-4 w-4" />
              </span>
              <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.24em] text-white/65">
                The Heaven Bakers Menu
              </p>
              <h3 className="mt-3 font-serif text-[2rem] font-semibold leading-[1.05]">
                Choose your kind of joy.
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/70">
                From celebration cakes to everyday cravings, find the bake made for your moment.
              </p>
            </div>
            <span className="relative inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em]">
              Explore everything
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Link>
        </NavigationMenuLink>

        <div className="rounded-[1.35rem] bg-white p-5 dark:bg-card sm:p-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
                Browse by bakery type
              </p>
              <h3 className="mt-1 font-serif text-xl font-semibold">What are you craving?</h3>
            </div>
            <span className="hidden text-xs text-muted-foreground sm:block">4 delicious ways to start</span>
          </div>

          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {BAKERY_TYPES.map((item) => {
              const Icon = item.icon;

              return (
                <NavigationMenuLink asChild key={item.productType}>
                  <Link
                    href={`/products?productType=${item.productType}`}
                    className="group flex items-center gap-3 rounded-2xl border border-[#eee4da] bg-[#fffdf9] p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/25 hover:bg-white hover:shadow-[0_10px_24px_rgba(78,42,35,0.08)] dark:border-white/10 dark:bg-[#18100e] dark:hover:border-primary/40 dark:hover:bg-[#241715] dark:hover:shadow-[0_12px_30px_rgba(0,0,0,0.35)]"
                  >
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.accent}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold">{item.label}</span>
                      <span className="mt-0.5 block text-[11px] leading-4 text-muted-foreground">
                        {item.description}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                  </Link>
                </NavigationMenuLink>
              );
            })}
          </div>

          {(isLoading || (categories && categories.length > 0)) && (
            <div className="mt-5 border-t border-[#eee4da] pt-4 dark:border-white/10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                  Collections
                </span>
                {isLoading
                  ? Array.from({ length: 3 }).map((_, index) => (
                      <Skeleton key={index} className="h-8 w-24 rounded-full" />
                    ))
                  : categories?.map((category) => (
                      <NavigationMenuLink asChild key={category._id}>
                        <Link
                          href={`/products?category=${category._id}`}
                          className="rounded-full border border-[#eaded3] px-3 py-1.5 text-xs font-semibold transition-colors hover:border-primary/30 hover:bg-primary/5 hover:text-primary dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-primary/50 dark:hover:bg-primary/10"
                        >
                          {category.name}
                        </Link>
                      </NavigationMenuLink>
                    ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
