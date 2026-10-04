import { z } from "zod";

export const createDeliveryAreaSchema = z.object({
  name: z.string().trim().min(2).max(120),
  charge: z.coerce.number().min(0).max(1_000_000),
  isActive: z.boolean().optional().default(true),
});

export const updateDeliveryAreaSchema = createDeliveryAreaSchema.partial();
