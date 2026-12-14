"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, Controller, useFieldArray, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { BadgeDollarSign, Images, ListTree, PackageCheck, Plus, Sparkles, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ImageUploader } from "./ImageUploader";
import { TagInput } from "./TagInput";
import { fetchCategories } from "@/lib/api/categories";
import { ApiClientError } from "@/lib/api/client";
import { createProduct, updateProduct, type ProductInput } from "@/lib/api/products";
import type { Product } from "@/lib/types";
import { formatBDT } from "@/lib/utils";

const SIZE_SUGGESTIONS = ["1 Pound", "2 Pound", "0.5 kg", "1 kg", "2 kg", "Mini", "Custom"];
const FLAVOR_SUGGESTIONS = ["Chocolate", "Vanilla", "Red Velvet", "Butterscotch", "Strawberry", "Mango"];

const sizeSchema = z.object({
  label: z.string().min(1, "Size name is required"),
  price: z.coerce.number().positive("Price must be greater than 0"),
});

const flavorPriceEntrySchema = z.object({
  flavor: z.string().min(1),
  size: z.string().min(1),
  price: z.coerce.number().positive("Price must be greater than 0"),
});

// react-hook-form leaves an empty number input as "" rather than undefined,
// which z.coerce.number() would otherwise turn into 0 and fail .positive() —
// so blank the field out to undefined first and let .optional() handle it.
const optionalPositiveNumber = (message: string) =>
  z.preprocess(
    (value) => (value === "" || value === undefined || Number.isNaN(value) ? undefined : value),
    z.coerce.number().positive(message).optional()
  );

const productSchema = z
  .object({
    title: z.string().min(2, "Title is required"),
    productCode: z.string().trim().max(40, "Keep the code under 40 characters").optional(),
    description: z.string().min(10, "Description must be at least 10 characters"),
    price: z.coerce.number().positive("Price must be greater than 0"),
    discountPrice: optionalPositiveNumber("Discount price must be greater than 0"),
    designCharge: optionalPositiveNumber("Design charge must be greater than 0"),
    category: z.string().min(1, "Select a category"),
    productType: z.enum(["cake", "pastry", "dessert", "savory"]),
    sizes: z.array(sizeSchema),
    minimumSize: z.string().optional(),
    flavors: z.array(z.string()),
    flavorPriceMatrix: z.array(flavorPriceEntrySchema).default([]),
    stock: z.coerce.number().int().min(0),
    images: z.array(z.string()).min(1, "At least one image is required"),
    videoUrl: z.string().url().optional().or(z.literal("")),
    isFeatured: z.boolean(),
    isWeeklyOffer: z.boolean(),
    status: z.enum(["active", "draft", "out_of_stock"]),
  })
  .superRefine((values, ctx) => {
    const labels = values.sizes.map((size) => size.label.trim().toLowerCase());
    if (new Set(labels).size !== labels.length) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["sizes"], message: "Size names must be unique" });
    }
  });

type ProductFormValues = z.infer<typeof productSchema>;

interface ProductFormProps {
  product?: Product;
}

export function ProductForm({ product }: ProductFormProps) {
  const router = useRouter();
  const isEditing = !!product;

  const { data: categories } = useQuery({ queryKey: ["categories"], queryFn: fetchCategories });

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      title: product?.title ?? "",
      productCode: product?.productCode ?? "",
      description: product?.description ?? "",
      price: product?.price ?? 0,
      discountPrice: product?.discountPrice && product.discountPrice > 0 ? product.discountPrice : undefined,
      designCharge: product?.designCharge && product.designCharge > 0 ? product.designCharge : undefined,
      category: typeof product?.category === "object" ? product.category._id : (product?.category as string) ?? "",
      productType: product?.productType ?? "cake",
      sizes: product?.sizes ?? [],
      minimumSize: product?.minimumSize ?? "",
      flavors: product?.flavors ?? [],
      flavorPriceMatrix: product?.flavorPriceMatrix ?? [],
      stock: product?.stock ?? 0,
      images: product?.images ?? [],
      videoUrl: product?.videoUrl ?? "",
      isFeatured: product?.isFeatured ?? false,
      isWeeklyOffer: product?.isWeeklyOffer ?? false,
      status: product?.status ?? "active",
    },
  });

  const { fields: sizeFields, append: appendSize, remove: removeSize } = useFieldArray({ control, name: "sizes" });
  const sizes = useWatch({ control, name: "sizes" });
  const flavors = useWatch({ control, name: "flavors" });
  const minimumSize = useWatch({ control, name: "minimumSize" });
  const rawFlavorPriceMatrix = useWatch({ control, name: "flavorPriceMatrix" });
  const flavorPriceMatrix = useMemo(() => rawFlavorPriceMatrix ?? [], [rawFlavorPriceMatrix]);
  const designCharge = useWatch({ control, name: "designCharge" });
  const hasSizes = sizes.length > 0;
  const hasFlavors = flavors.length > 0;
  const matrixEligible = hasSizes && hasFlavors;
  const [useFlavorPricing, setUseFlavorPricing] = useState(() => !!product?.flavorPriceMatrix?.length);

  const startingPrice = (() => {
    if (!hasSizes) return undefined;
    const prices: number[] =
      useFlavorPricing && matrixEligible
        ? sizes.flatMap((size) =>
            flavors.map((flavorName) => {
              const override = flavorPriceMatrix.find((m) => m.flavor === flavorName && m.size === size.label);
              return Number(override ? override.price : size.price) || 0;
            })
          )
        : sizes.map((size) => Number(size.price) || 0);
    const valid = prices.filter((n) => n > 0);
    return valid.length ? Math.min(...valid) : undefined;
  })();

  useEffect(() => {
    if (hasSizes && startingPrice !== undefined) {
      setValue("price", startingPrice, { shouldValidate: false });
    }
  }, [hasSizes, startingPrice, setValue]);

  useEffect(() => {
    if (hasSizes) {
      setValue("discountPrice", undefined, { shouldValidate: false });
    }
  }, [hasSizes, setValue]);

  useEffect(() => {
    if (minimumSize && !sizes.some((size) => size.label.trim().toLowerCase() === minimumSize.toLowerCase())) {
      setValue("minimumSize", "", { shouldValidate: false });
    }
  }, [sizes, minimumSize, setValue]);

  useEffect(() => {
    if (!useFlavorPricing || flavorPriceMatrix.length === 0) return;
    const validFlavors = new Set(flavors);
    const validSizes = new Set(sizes.map((size) => size.label));
    const filtered = flavorPriceMatrix.filter((entry) => validFlavors.has(entry.flavor) && validSizes.has(entry.size));
    if (filtered.length !== flavorPriceMatrix.length) {
      setValue("flavorPriceMatrix", filtered, { shouldValidate: false });
    }
  }, [flavors, sizes, flavorPriceMatrix, useFlavorPricing, setValue]);

  function getMatrixCell(flavorName: string, sizeLabel: string): string {
    const entry = flavorPriceMatrix.find((m) => m.flavor === flavorName && m.size === sizeLabel);
    return entry ? String(entry.price) : "";
  }

  function setMatrixCell(flavorName: string, sizeLabel: string, raw: string) {
    const rest = flavorPriceMatrix.filter((m) => !(m.flavor === flavorName && m.size === sizeLabel));
    const num = Number(raw);
    const next = raw.trim() !== "" && !Number.isNaN(num) && num > 0 ? [...rest, { flavor: flavorName, size: sizeLabel, price: num }] : rest;
    setValue("flavorPriceMatrix", next, { shouldValidate: false });
  }

  async function onSubmit(values: ProductFormValues) {
    const payload: ProductInput = {
      ...values,
      productCode: values.productCode || null,
      price: hasSizes && startingPrice ? startingPrice : values.price,
      discountPrice: !hasSizes && values.discountPrice && !Number.isNaN(values.discountPrice) ? values.discountPrice : undefined,
      designCharge: values.designCharge ?? null,
      minimumSize: hasSizes && values.minimumSize ? values.minimumSize : null,
      flavorPriceMatrix: useFlavorPricing && matrixEligible ? values.flavorPriceMatrix : [],
      videoUrl: values.videoUrl || undefined,
    };

    try {
      if (isEditing) {
        await updateProduct(product._id, payload);
        toast.success("Product updated");
      } else {
        await createProduct(payload);
        toast.success("Product created");
      }
      router.push("/admin/products");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof ApiClientError ? err.message : "Failed to save product");
    }
  }

  function addSize(label = "") {
    appendSize({ label, price: 0 });
  }

  function onInvalid(formErrors: typeof errors) {
    const messages = Object.values(formErrors)
      .map((error) => (error && typeof error === "object" && "message" in error ? (error.message as string) : undefined))
      .filter((message): message is string => !!message);
    toast.error(messages[0] ? `Can't save yet: ${messages[0]}` : "Please fix the highlighted fields before saving.");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit, onInvalid)} className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
      <div className="space-y-6">
        <div className="rounded-[1.5rem] border border-border/70 bg-card p-5 shadow-[0_10px_35px_rgba(0,0,0,.04)] sm:p-6">
          <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><Sparkles className="h-[18px] w-[18px]" /></span><div><h2 className="font-sans text-lg font-semibold">Basic information</h2><p className="mt-0.5 text-[11px] text-muted-foreground">Tell customers what makes this bake special.</p></div></div>
          <div className="mt-6 space-y-5">
            <div>
              <Label htmlFor="title">Title</Label>
              <Input id="title" className="mt-2 h-11 rounded-xl" placeholder="e.g. Red Velvet Celebration Cake" {...register("title")} />
              {errors.title && <p className="mt-1 text-xs text-destructive">{errors.title.message}</p>}
            </div>
            <div>
              <Label htmlFor="productCode">Product Code (optional)</Label>
              <Input id="productCode" className="mt-2 h-11 rounded-xl" placeholder="e.g. CAKE-001" {...register("productCode")} />
              <p className="mt-1 text-[11px] text-muted-foreground">For inventory &amp; order reference. Must be unique across products.</p>
              {errors.productCode && <p className="mt-1 text-xs text-destructive">{errors.productCode.message}</p>}
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" rows={6} className="mt-2 rounded-xl" placeholder="Describe the flavor, texture and perfect occasion..." {...register("description")} />
              {errors.description && <p className="mt-1 text-xs text-destructive">{errors.description.message}</p>}
            </div>
            <div>
              <Label htmlFor="videoUrl">Video URL (optional)</Label>
              <Input id="videoUrl" className="mt-2 h-11 rounded-xl" placeholder="https://..." {...register("videoUrl")} />
            </div>
          </div>
        </div>

        <div className="rounded-[1.5rem] border border-border/70 bg-card p-5 shadow-[0_10px_35px_rgba(0,0,0,.04)] sm:p-6">
          <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-fuchsia-50 text-fuchsia-600 dark:bg-fuchsia-950/40 dark:text-fuchsia-300"><Images className="h-[18px] w-[18px]" /></span><div><h2 className="font-sans text-lg font-semibold">Product gallery</h2><p className="mt-0.5 text-[11px] text-muted-foreground">Lead with a bright, clear hero image.</p></div></div>
          <div className="mt-6">
            <Controller
              control={control}
              name="images"
              render={({ field }) => <ImageUploader value={field.value} onChange={field.onChange} />}
            />
            {errors.images && <p className="mt-2 text-xs text-destructive">{errors.images.message}</p>}
          </div>
        </div>

        <div className="rounded-[1.5rem] border border-border/70 bg-card p-5 shadow-[0_10px_35px_rgba(0,0,0,.04)] sm:p-6">
          <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-300"><ListTree className="h-[18px] w-[18px]" /></span><div><h2 className="font-sans text-lg font-semibold">Bakery options</h2><p className="mt-0.5 text-[11px] text-muted-foreground">Available sizes and flavor choices.</p></div></div>
          <div className="mt-6 space-y-6">
            <div>
              <Label>Sizes &amp; Pricing</Label>
              <p className="mt-1 text-[11px] text-muted-foreground">Add a size (e.g. 1 Pound, 2 Pound) with its own selling price, listed smallest to largest — that order is used below for the minimum-order rule. Leave empty for a single-price product.</p>

              {sizeFields.length > 0 && (
                <div className="mt-3 space-y-2">
                  {sizeFields.map((field, index) => (
                    <div key={field.id} className="flex items-center gap-2">
                      <Input
                        className="h-10 flex-1 rounded-xl"
                        placeholder="Size name, e.g. 1 Pound"
                        {...register(`sizes.${index}.label` as const)}
                      />
                      <Input
                        type="number"
                        step="0.01"
                        className="h-10 w-32 rounded-xl"
                        placeholder="Price"
                        {...register(`sizes.${index}.price` as const)}
                      />
                      <button
                        type="button"
                        onClick={() => removeSize(index)}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                        aria-label="Remove size"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              {errors.sizes?.message && <p className="mt-2 text-xs text-destructive">{errors.sizes.message}</p>}
              {Array.isArray(errors.sizes) &&
                errors.sizes.map((error, index) =>
                  error ? (
                    <p key={index} className="mt-1 text-xs text-destructive">
                      {error.label?.message || error.price?.message}
                    </p>
                  ) : null
                )}

              <div className="mt-3 flex flex-wrap gap-2">
                {SIZE_SUGGESTIONS.filter((size) => !sizes.some((s) => s.label.toLowerCase() === size.toLowerCase())).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => addSize(size)}
                    className="h-8 rounded-full border border-dashed border-border bg-background px-3 text-xs font-bold text-muted-foreground transition-all hover:border-primary/40 hover:text-primary"
                  >
                    + {size}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => addSize()}
                  className="flex h-8 items-center gap-1 rounded-full border border-primary/40 bg-primary/5 px-3 text-xs font-bold text-primary transition-all hover:bg-primary/10"
                >
                  <Plus className="h-3 w-3" /> Custom size
                </button>
              </div>

              {hasSizes && startingPrice !== undefined && (
                <p className="mt-3 text-xs font-semibold text-muted-foreground">
                  Starting price shown to customers: {formatBDT(startingPrice)}
                  {!!designCharge && ` (+ ${formatBDT(designCharge)} design charge = ${formatBDT(startingPrice + designCharge)})`}
                </p>
              )}

              {hasSizes && (
                <div className="mt-4 border-t border-border/60 pt-4">
                  <Label>Minimum Order Size</Label>
                  <p className="mt-1 text-[11px] text-muted-foreground">Smaller sizes become unavailable to customers on the storefront.</p>
                  <Controller
                    control={control}
                    name="minimumSize"
                    render={({ field }) => (
                      <Select value={field.value || "__none__"} onValueChange={(v) => field.onChange(v === "__none__" ? "" : v)}>
                        <SelectTrigger className="mt-2 h-11 rounded-xl">
                          <SelectValue placeholder="No minimum" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="__none__">No minimum (all sizes orderable)</SelectItem>
                          {sizes
                            .filter((size) => size.label.trim())
                            .map((size) => (
                              <SelectItem key={size.label} value={size.label}>
                                {size.label} and larger
                              </SelectItem>
                            ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>
              )}
            </div>
            <div>
              <Label>Flavors</Label>
              <div className="mt-2">
                <Controller
                  control={control}
                  name="flavors"
                  render={({ field }) => (
                    <TagInput
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Type a flavor and press Enter"
                      suggestions={FLAVOR_SUGGESTIONS}
                    />
                  )}
                />
              </div>
            </div>

            <div className="border-t border-border/60 pt-4">
              <label className={`flex items-center gap-3 rounded-xl border border-border/70 bg-secondary/30 p-3 text-sm font-semibold ${!matrixEligible ? "cursor-not-allowed opacity-50" : ""}`}>
                <Checkbox checked={useFlavorPricing} disabled={!matrixEligible} onCheckedChange={(v) => setUseFlavorPricing(!!v)} />
                Price varies by flavor
              </label>
              {matrixEligible ? (
                <p className="mt-2 text-[11px] text-muted-foreground">
                  When on, the price for a weight can differ per flavor (e.g. Chocolate 1 KG vs Red Velvet 1 KG). Leave a cell blank to use that size&apos;s base price for that flavor.
                </p>
              ) : (
                <p className="mt-2 text-[11px] text-muted-foreground">
                  Add at least one size above and one flavor below to set a different price per flavor for each weight.
                </p>
              )}

              {matrixEligible && useFlavorPricing && (
                  <div className="mt-3 overflow-x-auto rounded-xl border border-border/70">
                    <table className="w-full min-w-[480px] border-collapse text-sm">
                      <thead>
                        <tr className="bg-secondary/40">
                          <th className="p-2 text-left text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Size \ Flavor</th>
                          {flavors.map((flavorName) => (
                            <th key={flavorName} className="p-2 text-left text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                              {flavorName}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sizes
                          .filter((size) => size.label.trim())
                          .map((size) => (
                            <tr key={size.label} className="border-t border-border/60">
                              <td className="p-2 text-xs font-bold">{size.label}</td>
                              {flavors.map((flavorName) => (
                                <td key={flavorName} className="p-2">
                                  <Input
                                    type="number"
                                    step="0.01"
                                    className="h-9 w-28 rounded-lg text-xs"
                                    placeholder={size.price ? `${size.price}` : "Price"}
                                    value={getMatrixCell(flavorName, size.label)}
                                    onChange={(e) => setMatrixCell(flavorName, size.label, e.target.value)}
                                  />
                                </td>
                              ))}
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
          </div>
        </div>
      </div>

      <div className="space-y-6 xl:sticky xl:top-6 xl:self-start">
        <div className="rounded-[1.5rem] border border-border/70 bg-card p-5 shadow-[0_10px_35px_rgba(0,0,0,.04)] sm:p-6">
          <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300"><PackageCheck className="h-[18px] w-[18px]" /></span><div><h2 className="font-sans text-lg font-semibold">Organize & publish</h2><p className="mt-0.5 text-[11px] text-muted-foreground">Placement and storefront visibility.</p></div></div>
          <div className="mt-6 space-y-5">
            <div>
              <Label>Category</Label>
              <Controller
                control={control}
                name="category"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="mt-2 h-11 rounded-xl">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories?.map((cat) => (
                        <SelectItem key={cat._id} value={cat._id}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.category && <p className="mt-1 text-xs text-destructive">{errors.category.message}</p>}
            </div>
            <div>
              <Label>Product Type</Label>
              <Controller
                control={control}
                name="productType"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="mt-2 h-11 rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cake">Cake</SelectItem>
                      <SelectItem value="pastry">Pastry</SelectItem>
                      <SelectItem value="dessert">Dessert</SelectItem>
                      <SelectItem value="savory">Savory</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
            <div>
              <Label>Status</Label>
              <Controller
                control={control}
                name="status"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="mt-2 h-11 rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="out_of_stock">Out of Stock</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
            <Controller
              control={control}
              name="isFeatured"
              render={({ field }) => (
                <label className="flex items-center gap-3 rounded-xl border border-border/70 bg-secondary/30 p-3 text-sm font-semibold">
                  <Checkbox checked={field.value} onCheckedChange={(v) => field.onChange(!!v)} />
                  Featured Product
                </label>
              )}
            />
            <Controller
              control={control}
              name="isWeeklyOffer"
              render={({ field }) => (
                <label className="flex items-center gap-3 rounded-xl border border-border/70 bg-secondary/30 p-3 text-sm font-semibold">
                  <Checkbox checked={field.value} onCheckedChange={(v) => field.onChange(!!v)} />
                  This Week Offer <span className="font-normal text-muted-foreground">(max 3 products at a time)</span>
                </label>
              )}
            />
          </div>
        </div>

        <div className="rounded-[1.5rem] border border-border/70 bg-card p-5 shadow-[0_10px_35px_rgba(0,0,0,.04)] sm:p-6">
          <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-300"><BadgeDollarSign className="h-[18px] w-[18px]" /></span><div><h2 className="font-sans text-lg font-semibold">Pricing & stock</h2><p className="mt-0.5 text-[11px] text-muted-foreground">Set value and current availability.</p></div></div>
          <div className="mt-6 space-y-5">
            {hasSizes ? (
              <div className="rounded-xl border border-dashed border-border bg-secondary/30 p-3">
                <p className="text-xs font-semibold text-muted-foreground">Price is set per size above.</p>
                <p className="mt-1 text-sm font-bold">
                  {startingPrice !== undefined
                    ? `From ${formatBDT(designCharge ? startingPrice + designCharge : startingPrice)}`
                    : "Add a price to each size"}
                </p>
              </div>
            ) : (
              <>
                <div>
                  <Label htmlFor="price">Price (BDT)</Label>
                  <Input id="price" type="number" step="0.01" className="mt-2 h-11 rounded-xl" {...register("price")} />
                  {errors.price && <p className="mt-1 text-xs text-destructive">{errors.price.message}</p>}
                </div>
                <div>
                  <Label htmlFor="discountPrice">Discount Price (optional)</Label>
                  <Input id="discountPrice" type="number" step="0.01" className="mt-2 h-11 rounded-xl" {...register("discountPrice")} />
                  {errors.discountPrice && <p className="mt-1 text-xs text-destructive">{errors.discountPrice.message}</p>}
                </div>
              </>
            )}
            <div className="hidden">
              <Label htmlFor="designCharge">Design Charge (optional)</Label>
              <Input id="designCharge" type="number" step="0.01" className="mt-2 h-11 rounded-xl" placeholder="e.g. 200" {...register("designCharge")} />
              <p className="mt-1 text-[11px] text-muted-foreground">Extra flat fee (e.g. custom decoration) added on top of the price at checkout.</p>
              {errors.designCharge && <p className="mt-1 text-xs text-destructive">{errors.designCharge.message}</p>}
            </div>
            <div>
              <Label htmlFor="stock">Stock Quantity</Label>
              <Input id="stock" type="number" className="mt-2 h-11 rounded-xl" {...register("stock")} />
              {errors.stock && <p className="mt-1 text-xs text-destructive">{errors.stock.message}</p>}
            </div>
          </div>
        </div>

        <Button type="submit" size="lg" className="h-12 w-full rounded-full shadow-[0_12px_28px_-12px_rgba(180,140,0,.5)]" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : isEditing ? "Update Product" : "Create Product"}
        </Button>
      </div>
    </form>
  );
}
