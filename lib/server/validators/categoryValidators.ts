import { z } from "zod";

export const createCategorySchema = z.object({
  name: z.string().min(2).max(80),
  image: z.string().url().optional(),
  description: z.string().max(500).optional(),
});

export const updateCategorySchema = createCategorySchema.partial();
