"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  type FaqCategory,
  type FaqItem,
} from "@/lib/data/faq";

export function FaqSection() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | FaqCategory>("All");
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const filteredFaqs: FaqItem[] =
    selectedCategory === "All"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCategory);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="bg-stone-50 py-14 text-stone-900 sm:py-20 dark:bg-stone-950 dark:text-stone-100">
      <div className="site-container mx-auto max-w-4xl">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
          {FAQ_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  const firstMatch =
                    category === "All"
                      ? FAQ_ITEMS[0]
                      : FAQ_ITEMS.find((item) => item.category === category);
                  setOpenId(firstMatch?.id ?? null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-all sm:text-sm ${
                  isActive
                    ? "bg-amber-500 text-stone-950 shadow-sm"
                    : "border border-stone-200 bg-white text-stone-700 hover:border-amber-400/60 hover:text-stone-950 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Accordion List */}
        <div className="mt-8 space-y-3.5">
          {filteredFaqs.map((item, index) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? "border-amber-500/50 bg-[#FFFDF7] shadow-sm dark:border-amber-500/40 dark:bg-stone-900"
                    : "border-stone-200/90 bg-white hover:border-amber-400/50 dark:border-stone-800 dark:bg-stone-900/70"
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleToggle(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 font-mono text-xs font-bold text-amber-700 dark:text-amber-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <span className="mb-1 inline-block rounded-full bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                        {item.category}
                      </span>
                      <h2 className="text-base font-bold leading-snug text-stone-900 sm:text-lg dark:text-white">
                        {item.question}
                      </h2>
                    </div>
                  </div>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-transform duration-200 ${
                      isOpen
                        ? "rotate-180 border-amber-500 bg-amber-500 text-stone-950"
                        : "border-stone-200 bg-stone-50 text-stone-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-stone-200/70 px-5 pb-5 pt-3.5 pl-12 text-sm leading-relaxed text-stone-600 sm:px-6 sm:pb-6 sm:pl-14 sm:text-base dark:border-stone-800 dark:text-stone-300">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Help Box */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-3xl border border-amber-900/10 bg-[#FDF6E3] p-6 text-center sm:flex-row sm:p-8 sm:text-left dark:border-stone-800 dark:bg-stone-900/90">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-800 dark:text-amber-400">
              <HelpCircle className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-stone-900 sm:text-lg dark:text-white">
                Still have a question?
              </h3>
              <p className="mt-0.5 text-sm text-stone-600 dark:text-stone-400">
                Reach out to our team for custom cake details, bulk orders, or branch support.
              </p>
            </div>
          </div>

          <Button
            asChild
            className="shrink-0 gap-2 rounded-full bg-amber-500 px-6 text-sm font-bold text-stone-950 hover:bg-amber-400"
          >
            <Link href="/contact">
              <MessageCircle className="h-4 w-4" /> Contact Us
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}