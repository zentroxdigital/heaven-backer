"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import {
  Sparkles,
  Flame, 
  ArrowUp10, 
  Package, 
  ArrowDownAzIcon
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const SORT_OPTIONS = [
  { 
    value: "newest", 
    label: "New Arrivals", 
    icon: Sparkles 
  },
  { 
    value: "price_asc", 
    label: "Price: Low to High", 
    icon: ArrowUp10 
  },
  { 
    value: "price_desc", 
    label: "Price: High to Low", 
    icon: ArrowDownAzIcon 
  },
  { 
    value: "best_seller", 
    label: "Best Sellers", 
    icon: Flame 
  },
];

export function ProductSortBar({ total }: { total: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const sort = searchParams.get("sort") ?? "newest";

  function handleSortChange(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", value);
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="surface-card flex flex-col items-start justify-between gap-4 p-3.5 px-4 sm:flex-row sm:items-center">
      
      {/* Product Total Counter */}
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary/15 bg-accent text-primary">
          <Package className="h-4 w-4" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Showing:
          </span>
          <Badge variant="outline" className="gap-1.5 rounded-lg border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-0.5 text-xs font-extrabold text-foreground">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            {total} {total === 1 ? "Product" : "Products"}
          </Badge>
        </div>
      </div>

      {/* Modern Interactive Dropdown */}
      <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground hidden sm:inline-block">
          Sort By:
        </label>
        
        <Select value={sort} onValueChange={handleSortChange}>
          <SelectTrigger className="h-10 w-full rounded-xl border-border bg-background text-xs font-semibold transition-all hover:border-primary/50 focus:ring-1 focus:ring-primary sm:w-56">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>

          <SelectContent className="rounded-xl border-zinc-200 dark:border-zinc-800 bg-background/95 dark:bg-zinc-900/95 backdrop-blur-md shadow-2xl p-1">
            {SORT_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const isSelected = opt.value === sort;

              return (
                <SelectItem
                  key={opt.value}
                  value={opt.value}
                  className={`rounded-lg text-xs font-medium cursor-pointer my-0.5 transition-colors focus:bg-red-50 dark:focus:bg-red-950/40 focus:text-red-600 dark:focus:text-red-400 ${
                    isSelected ? "bg-red-50/80 dark:bg-red-950/50 text-red-600 dark:text-red-400 font-bold" : ""
                  }`}
                >
                  <div className="flex items-center gap-2.5 py-0.5">
                    <Icon className={`h-3.5 w-3.5 ${isSelected ? "text-red-600 dark:text-red-400" : "text-zinc-400"}`} />
                    <span>{opt.label}</span>
                  </div>
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
      </div>

    </div>
  );
}
