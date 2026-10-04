import { api } from "./client";
import type { Category } from "@/lib/types";

export function fetchCategories() {
  return api.get<Category[]>("/categories");
}

export function fetchCategoryBySlug(slug: string) {
  return api.get<Category>(`/categories/${slug}`);
}

export interface CategoryInput {
  name: string;
  image?: string;
  description?: string;
}

export function createCategory(payload: CategoryInput) {
  return api.post<Category>("/categories", payload, { auth: true });
}

export function updateCategory(id: string, payload: Partial<CategoryInput>) {
  return api.patch<Category>(`/categories/${id}`, payload, { auth: true });
}

export function deleteCategory(id: string) {
  return api.delete<null>(`/categories/${id}`, { auth: true });
}
