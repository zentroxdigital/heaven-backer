"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Banknote, CakeSlice, Check, IceCreamBowl, RotateCcw, SlidersHorizontal, Sparkles, Tag, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import type { Category, ProductType, ServingSize } from "@/lib/types";
import { cn } from "@/lib/utils";

const PRODUCT_TYPES: { label: string; value: ProductType }[] = [
  { label: "Cakes", value: "cake" },
  { label: "Pastries", value: "pastry" },
  { label: "Desserts", value: "dessert" },
  { label: "Savory", value: "savory" },
];

const SERVING_SIZES: ServingSize[] = ["Mini", "0.5 kg", "1 kg", "2 kg", "1 Pound", "2 Pound"];
const FLAVORS = ["Chocolate", "Vanilla", "Red Velvet", "Butterscotch", "Strawberry", "Mango"];
const PRICE_PRESETS = [
  { label: "Under ৳1k", min: "", max: "1000" },
  { label: "৳1k - ৳3k", min: "1000", max: "3000" },
  { label: "৳3k - ৳5k", min: "3000", max: "5000" },
  { label: "৳5k+", min: "5000", max: "" },
];

export function ProductFilters({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") ?? "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") ?? "");
  const totalActiveFilters = Array.from(searchParams.keys()).filter((key) => key !== "page" && key !== "sort").length;

  function navigate(params: URLSearchParams) {
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  }

  function updateParam(key: string, value: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    params.delete("page");
    navigate(params);
  }

  function toggleParam(key: string, value: string) {
    updateParam(key, searchParams.get(key) === value ? null : value);
  }

  function applyPriceRange(min = minPrice, max = maxPrice) {
    const params = new URLSearchParams(searchParams.toString());
    if (min) params.set("minPrice", min);
    else params.delete("minPrice");
    if (max) params.set("maxPrice", max);
    else params.delete("maxPrice");
    params.delete("page");
    navigate(params);
  }

  function handlePresetPrice(min: string, max: string) {
    setMinPrice(min);
    setMaxPrice(max);
    applyPriceRange(min, max);
  }

  function clearAll() {
    setMinPrice("");
    setMaxPrice("");
    router.push(pathname);
  }

  const chipClass = "gap-1 pr-1 text-[11px] bg-red-50 text-red-600 dark:bg-red-950/40";

  return (
    <aside className="surface-card w-full space-y-6 p-5">
      <div className="flex items-center justify-between pb-2">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-red-600" />
          <h3 className="text-sm font-black uppercase tracking-wider">Filters</h3>
          {totalActiveFilters > 0 && <Badge className="h-5 rounded-full bg-red-600 px-1.5 text-[10px] font-extrabold text-white">{totalActiveFilters}</Badge>}
        </div>
        {totalActiveFilters > 0 && (
          <button onClick={clearAll} className="group flex items-center gap-1 text-xs font-semibold text-zinc-500 transition-colors hover:text-red-600">
            <RotateCcw className="h-3 w-3 transition-transform group-hover:-rotate-90" /> Reset
          </button>
        )}
      </div>

      {totalActiveFilters > 0 && (
        <div className="flex flex-wrap gap-1.5 border-b border-zinc-100 pb-3 dark:border-zinc-800">
          {searchParams.get("productType") && <Badge variant="secondary" className={chipClass}>{searchParams.get("productType")}<X className="h-3 w-3 cursor-pointer" onClick={() => updateParam("productType", null)} /></Badge>}
          {searchParams.get("category") && <Badge variant="secondary" className={chipClass}>{categories.find((category) => category._id === searchParams.get("category"))?.name || "Category"}<X className="h-3 w-3 cursor-pointer" onClick={() => updateParam("category", null)} /></Badge>}
          {searchParams.get("servingSize") && <Badge variant="secondary" className={chipClass}>Serving: {searchParams.get("servingSize")}<X className="h-3 w-3 cursor-pointer" onClick={() => updateParam("servingSize", null)} /></Badge>}
          {searchParams.get("flavor") && <Badge variant="secondary" className={chipClass}>Flavor: {searchParams.get("flavor")}<X className="h-3 w-3 cursor-pointer" onClick={() => updateParam("flavor", null)} /></Badge>}
          {(searchParams.get("minPrice") || searchParams.get("maxPrice")) && <Badge variant="secondary" className={chipClass}>৳{searchParams.get("minPrice") || "0"} - ৳{searchParams.get("maxPrice") || "∞"}<X className="h-3 w-3 cursor-pointer" onClick={() => handlePresetPrice("", "")} /></Badge>}
        </div>
      )}

      <FilterSection title="Product Type" icon={<Sparkles className="h-3.5 w-3.5 text-red-500" />}>
        <div className="grid grid-cols-2 gap-2">
          {PRODUCT_TYPES.map((type) => {
            const active = searchParams.get("productType") === type.value;
            return <button key={type.value} type="button" onClick={() => toggleParam("productType", type.value)} className={cn("flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition-all", active ? "border-red-600 bg-red-600 text-white" : "border-zinc-200 hover:border-red-600/40 dark:border-zinc-800")}><span>{type.label}</span>{active && <Check className="h-3.5 w-3.5" />}</button>;
          })}
        </div>
      </FilterSection>

      {categories.length > 0 && <>
        <Separator />
        <FilterSection title="Categories" icon={<Tag className="h-3.5 w-3.5 text-red-500" />}>
          <div className="max-h-48 space-y-1.5 overflow-y-auto pr-1">
            {categories.map((category) => {
              const checked = searchParams.get("category") === category._id;
              return <label key={category._id} className={cn("flex cursor-pointer items-center gap-2.5 rounded-xl p-2 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800/60", checked && "bg-red-50 font-bold text-red-600 dark:bg-red-950/30")}><Checkbox checked={checked} onCheckedChange={() => toggleParam("category", category._id)} />{category.name}</label>;
            })}
          </div>
        </FilterSection>
      </>}

      <Separator />
      <FilterSection title="Serving Size" icon={<CakeSlice className="h-3.5 w-3.5 text-red-500" />}>
        <div className="flex flex-wrap gap-2">
          {SERVING_SIZES.map((size) => <button key={size} type="button" onClick={() => toggleParam("servingSize", size)} className={cn("h-9 rounded-xl border px-3 text-xs font-bold transition-all", searchParams.get("servingSize") === size ? "border-red-600 bg-red-600 text-white" : "border-zinc-200 hover:border-red-600/50 dark:border-zinc-800")}>{size}</button>)}
        </div>
      </FilterSection>

      <Separator />
      <FilterSection title="Flavor" icon={<IceCreamBowl className="h-3.5 w-3.5 text-red-500" />}>
        <div className="flex flex-wrap gap-2">
          {FLAVORS.map((flavor) => <button key={flavor} type="button" onClick={() => toggleParam("flavor", flavor)} className={cn("rounded-full border px-3 py-1.5 text-xs font-semibold transition-all", searchParams.get("flavor") === flavor ? "border-red-600 bg-red-50 text-red-600 ring-2 ring-red-600/30 dark:bg-red-950/40" : "border-zinc-200 hover:border-zinc-400 dark:border-zinc-800")}>{flavor}</button>)}
        </div>
      </FilterSection>

      <Separator />
      <FilterSection title="Price Range (BDT)" icon={<Banknote className="h-3.5 w-3.5 text-red-500" />}>
        <div className="grid grid-cols-2 gap-1.5">
          {PRICE_PRESETS.map((preset) => <button key={preset.label} type="button" onClick={() => handlePresetPrice(preset.min, preset.max)} className={cn("rounded-lg border px-2 py-1 text-center text-[11px] font-medium", minPrice === preset.min && maxPrice === preset.max ? "border-transparent bg-zinc-900 font-bold text-white dark:bg-white dark:text-black" : "border-zinc-200 text-muted-foreground dark:border-zinc-800")}>{preset.label}</button>)}
        </div>
        <div className="flex items-center gap-2 pt-1">
          <PriceInput value={minPrice} placeholder="Min" onChange={setMinPrice} />
          <span className="font-bold text-zinc-400">—</span>
          <PriceInput value={maxPrice} placeholder="Max" onChange={setMaxPrice} />
        </div>
        <Button size="sm" onClick={() => applyPriceRange()} className="h-9 w-full rounded-xl bg-gradient-to-r from-red-600 to-red-700 text-xs font-extrabold uppercase tracking-wider text-white">Apply Price Filter</Button>
      </FilterSection>
    </aside>
  );
}

function FilterSection({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return <div className="space-y-3"><p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">{icon}{title}</p>{children}</div>;
}

function PriceInput({ value, placeholder, onChange }: { value: string; placeholder: string; onChange: (value: string) => void }) {
  return <div className="relative flex-1"><span className="absolute left-2.5 top-2.5 text-xs font-bold text-zinc-400">৳</span><Input type="number" placeholder={placeholder} value={value} onChange={(event) => onChange(event.target.value)} className="h-9 rounded-xl pl-6 text-xs" /></div>;
}
