import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const TONES = {
  gold: "bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-300",
  amber: "bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-300",
  plum: "bg-fuchsia-50 text-fuchsia-600 dark:bg-fuchsia-950/40 dark:text-fuchsia-300",
  green: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300",
} as const;

export function StatCard({
  label,
  value,
  icon: Icon,
  hint,
  tone = "gold",
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
  hint?: string;
  tone?: keyof typeof TONES;
}) {
  return (
    <div className="group rounded-[1.4rem] border border-border/70 bg-card p-5 shadow-[0_8px_30px_rgba(64,35,29,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(64,35,29,0.08)] dark:shadow-none">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-muted-foreground">{label}</p>
          <p className="mt-3 text-2xl font-black tracking-tight sm:text-[1.7rem]">{value}</p>
        </div>
        <span className={cn("flex h-11 w-11 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105", TONES[tone])}>
          <Icon className="h-5 w-5" />
        </span>
      </div>
      {hint && <p className="mt-3 text-[11px] text-muted-foreground">{hint}</p>}
    </div>
  );
}
