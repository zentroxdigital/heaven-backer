import type { FlavorSizePrice, ProductSize } from "@/lib/types";

/**
 * Index of the minimum orderable size within `sizes` (admins list sizes
 * smallest-to-largest in the product form). Returns -1 when there is no
 * minimum set or it no longer matches any size — meaning nothing is
 * restricted.
 */
export function minimumSizeIndex(sizes: ProductSize[], minimumSize: string | undefined): number {
  if (!minimumSize) return -1;
  return sizes.findIndex((size) => size.label.toLowerCase() === minimumSize.toLowerCase());
}

export function isSizeOrderable(sizes: ProductSize[], minimumSize: string | undefined, label: string): boolean {
  const minIndex = minimumSizeIndex(sizes, minimumSize);
  if (minIndex === -1) return true;
  const sizeIndex = sizes.findIndex((size) => size.label.toLowerCase() === label.toLowerCase());
  return sizeIndex === -1 ? false : sizeIndex >= minIndex;
}

/** First size a customer is actually allowed to order (respects the minimum). */
export function firstOrderableSize(sizes: ProductSize[], minimumSize: string | undefined): ProductSize | undefined {
  const minIndex = minimumSizeIndex(sizes, minimumSize);
  return minIndex === -1 ? sizes[0] : sizes[minIndex];
}

/**
 * Resolves the unit price for a chosen flavor/size pair:
 * - No flavor-price matrix on the product: behaves exactly as before
 *   (the size's own price, or undefined until a size is chosen).
 * - Matrix present: both flavor and size must be chosen before a price can
 *   be shown at all (undefined otherwise); a chosen pair uses its matrix
 *   override when one exists, else falls back to the size's base price.
 */
export function resolveFlavorSizePrice(
  sizes: ProductSize[],
  flavorPriceMatrix: FlavorSizePrice[],
  flavor: string | undefined,
  sizeLabel: string | undefined
): number | undefined {
  const matchedSize = sizeLabel
    ? sizes.find((size) => size.label.toLowerCase() === sizeLabel.toLowerCase())
    : undefined;

  if (flavorPriceMatrix.length === 0) {
    return matchedSize?.price;
  }
  if (!flavor || !matchedSize) return undefined;

  const override = flavorPriceMatrix.find(
    (entry) => entry.flavor.toLowerCase() === flavor.toLowerCase() && entry.size.toLowerCase() === matchedSize.label.toLowerCase()
  );
  return override ? override.price : matchedSize.price;
}
