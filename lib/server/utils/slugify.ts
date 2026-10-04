import { randomUUID } from "crypto";

export function slugify(input: string): string {
  const slug = input
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}\s-]/gu, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  return slug || randomUUID().slice(0, 8);
}
