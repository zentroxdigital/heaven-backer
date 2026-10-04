import { z } from "zod";

export const createOrderSchema = z.object({
  customer: z.object({
    name: z.string().min(2),
    phone: z.string().min(6),
    address: z.string().min(5).optional(),
    city: z.string().min(2).optional(),
  }),
  fulfillmentMethod: z.enum(["delivery", "pickup"]).default("delivery"),
  deliveryAreaId: z.string().uuid().optional(),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        quantity: z.coerce.number().int().min(1),
        servingSize: z.string().optional(),
        flavor: z.string().optional(),
      })
    )
    .min(1, "Cart cannot be empty"),
  paymentMethod: z.enum(["COD", "bKash", "Nagad"]),
  transactionId: z.string().optional(),
  notes: z.string().max(500).optional(),
}).superRefine((order, ctx) => {
  if (order.fulfillmentMethod !== "delivery") return;

  if (!order.deliveryAreaId) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["deliveryAreaId"],
      message: "Delivery area is required",
    });
  }
  if (!order.customer.address) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["customer", "address"],
      message: "Delivery address is required",
    });
  }
});

const orderStatusEnum = z.enum([
  "pending",
  "confirmed",
  "processing",
  "ready",
  "out_for_delivery",
  "delivered",
  "cancelled",
]);

export const updateOrderStatusSchema = z.object({
  orderStatus: orderStatusEnum.optional(),
  paymentStatus: z.enum(["pending", "paid"]).optional(),
});

export const listOrdersQuerySchema = z.object({
  orderStatus: orderStatusEnum.optional(),
  paymentStatus: z.enum(["pending", "paid"]).optional(),
  search: z.string().optional(),
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
});

export const trackOrderQuerySchema = z.object({
  orderId: z.string().min(1, "Order number is required"),
  phone: z.string().min(6, "Phone number is required"),
});

export const myOrdersQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
});
