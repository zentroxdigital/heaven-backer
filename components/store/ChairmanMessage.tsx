import Image from "next/image";
import { Quote, Award } from "lucide-react";

export function ChairmanMessage() {
  return (
    <section className="relative overflow-hidden bg-[#FDF6E3] py-16 text-stone-900 sm:py-24 dark:bg-stone-950 dark:text-stone-100">
      {/* Soft Warm Cream Glow (Eye-friendly, non-glaring) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-amber-300/25 blur-3xl dark:bg-amber-400/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-yellow-200/40 blur-3xl dark:bg-amber-500/5"
      />

      <div className="site-container relative">
        <div className="mx-auto max-w-5xl rounded-3xl border border-amber-900/10 bg-[#FFFDF7]/90 p-6 shadow-sm backdrop-blur-sm sm:p-10 lg:p-12 dark:border-stone-800 dark:bg-stone-900/90">
          <div className="grid gap-8 md:grid-cols-[260px_1fr] md:items-center md:gap-12">
            {/* Portrait Column */}
            <div className="relative mx-auto w-full max-w-[260px] md:mx-0">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-amber-900/15 bg-amber-50 shadow-md dark:border-amber-500/25 dark:bg-stone-800">
                <Image
                  src="https://images.unsplash.com/photo-1738566061874-2160e9f4a064?q=80&w=600&auto=format&fit=crop"
                  alt="Md. Kamal Hossain, Founder & Chairman, Heaven Bakers"
                  fill
                  sizes="(max-width: 768px) 260px, 260px"
                  className="object-cover object-top transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Subtle Badge */}
              <div className="mt-3 flex items-center justify-center gap-1.5 rounded-full border border-amber-900/15 bg-amber-100/80 px-3 py-1.5 text-xs font-semibold text-amber-900 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-300">
                <Award className="h-3.5 w-3.5 shrink-0 text-amber-700 dark:text-amber-400" />
                <span>Founder&apos;s Note</span>
              </div>
            </div>

            {/* Message Column */}
            <div className="text-center md:text-left">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-200/60 text-amber-800 dark:bg-amber-500/10 dark:text-amber-400">
                <Quote className="h-5 w-5" />
              </div>

              <blockquote className="mt-5 text-lg font-medium leading-relaxed text-stone-800 sm:text-xl lg:text-2xl lg:leading-snug dark:text-stone-200">
                &ldquo;Every cake that leaves our kitchen carries the same promise I made on day
                one — fresh ingredients, honest recipes, and a little bit of love in every bite.
                That&apos;s the only standard we&apos;ve ever known, and it&apos;s the one
                we&apos;ll never compromise on.&rdquo;
              </blockquote>

              <div className="mt-7 flex flex-col items-center justify-between gap-4 border-t border-amber-900/10 pt-5 sm:flex-row md:justify-start dark:border-stone-800">
                <div>
                  <p className="text-base font-extrabold tracking-tight text-stone-900 sm:text-lg dark:text-white">
                    Md. Kamal Hossain
                  </p>
                  <p className="text-sm font-semibold text-amber-800 dark:text-amber-400">
                    Founder &amp; Chairman, Heaven Bakers
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}