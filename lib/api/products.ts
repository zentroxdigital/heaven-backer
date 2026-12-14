import { api, apiFetchPaginated } from "./client";
import type { FlavorSizePrice, Product, ProductSize, ProductType, ServingSize } from "@/lib/types";

export interface ProductFilters {
  search?: string;
  category?: string;
  productType?: ProductType;
  servingSize?: ServingSize;
  flavor?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: "price_asc" | "price_desc" | "newest" | "best_seller";
  page?: number;
  limit?: number;
  isFeatured?: boolean;
  isWeeklyOffer?: boolean;
}

function buildQuery(filters: object): string {
  const params = new URLSearchParams();
  Object.entries(filters as Record<string, unknown>).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

export function fetchProducts(filters: ProductFilters = {}) {
  return apiFetchPaginated<Product[]>(`/products${buildQuery(filters)}`);
}

export function fetchProductBySlug(slug: string) {
  return api.get<Product>(`/products/${slug}`);
}

export function fetchProductById(id: string) {
  return api.get<Product>(`/products/id/${id}`, { auth: true });
}

export function fetchRelatedProducts(slug: string) {
  return api.get<Product[]>(`/products/${slug}/related`);
}

export function fetchAdminProducts(filters: { search?: string; page?: number; limit?: number } = {}) {
  return apiFetchPaginated<Product[]>(`/products/admin${buildQuery(filters)}`, { auth: true });
}

export interface ProductInput {
  title: string;
  productCode?: string | null;
  description: string;
  price: number;
  discountPrice?: number;
  designCharge?: number | null;
  category: string;
  productType: ProductType;
  sizes: ProductSize[];
  minimumSize?: string | null;
  flavors: string[];
  flavorPriceMatrix: FlavorSizePrice[];
  stock: number;
  images: string[];
  videoUrl?: string;
  isFeatured: boolean;
  isWeeklyOffer: boolean;
  status: "active" | "draft" | "out_of_stock";
}

export function createProduct(payload: ProductInput) {
  return api.post<Product>("/products", payload, { auth: true });
}

export function updateProduct(id: string, payload: Partial<ProductInput>) {
  return api.patch<Product>(`/products/${id}`, payload, { auth: true });
}

export function deleteProduct(id: string) {
  return api.delete<null>(`/products/${id}`, { auth: true });
}
