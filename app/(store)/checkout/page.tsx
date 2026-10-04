"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, Controller, useWatch } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MapPin, Store, Truck } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCartStore } from "@/lib/store/cart-store";
import { createOrder } from "@/lib/api/orders";
import { ApiClientError } from "@/lib/api/client";
import { fetchActiveDeliveryAreas } from "@/lib/api/deliveryAreas";
import { formatBDT } from "@/lib/utils";

const checkoutSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(6, "Valid phone number required"),
  fulfillmentMethod: z.enum(["delivery", "pickup"]),
  deliveryAreaId: z.string().optional(),
  address: z.string().optional(),
  paymentMethod: z.enum(["COD", "bKash", "Nagad"]),
  transactionId: z.string().optional(),
  notes: z.string().optional(),
}).superRefine((values, ctx) => {
  if (values.fulfillmentMethod !== "delivery") return;
  if (!values.deliveryAreaId) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["deliveryAreaId"], message: "Select a delivery area" });
  }
  if (!values.address || values.address.trim().length < 5) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["address"], message: "Full delivery address is required" });
  }
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCartStore();
  const [submitting, setSubmitting] = useState(false);
  const { data: deliveryAreas = [], isLoading: areasLoading, isError: areasError } = useQuery({
    queryKey: ["delivery-areas", "active"],
    queryFn: fetchActiveDeliveryAreas,
  });

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { paymentMethod: "COD", fulfillmentMethod: "delivery", deliveryAreaId: "", address: "" },
  });

  const fulfillmentMethod = useWatch({ control, name: "fulfillmentMethod" });
  const deliveryAreaId = useWatch({ control, name: "deliveryAreaId" });
  const paymentMethod = useWatch({ control, name: "paymentMethod" });
  const selectedDeliveryArea = useMemo(
    () => deliveryAreas.find((area) => area._id === deliveryAreaId),
    [deliveryAreaId, deliveryAreas]
  );
  const deliveryCharge = fulfillmentMethod === "delivery" ? selectedDeliveryArea?.charge ?? 0 : 0;
  const total = subtotal() + deliveryCharge;

  useEffect(() => {
    if (fulfillmentMethod === "delivery" && !deliveryAreaId && deliveryAreas[0]) {
      setValue("deliveryAreaId", deliveryAreas[0]._id, { shouldValidate: true });
    }
  }, [deliveryAreaId, deliveryAreas, fulfillmentMethod, setValue]);

  async function onSubmit(values: CheckoutForm) {
    if (items.length === 0) {
      toast.error("Your bag is empty");
      return;
    }

    setSubmitting(true);
    try {
      const order = await createOrder({
        customer: {
          name: values.name,
          phone: values.phone,
          ...(values.fulfillmentMethod === "delivery" ? { address: values.address } : {}),
        },
        fulfillmentMethod: values.fulfillmentMethod,
        ...(values.fulfillmentMethod === "delivery" ? { deliveryAreaId: values.deliveryAreaId } : {}),
        items: items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          servingSize: item.servingSize,
          flavor: item.flavor,
        })),
        paymentMethod: values.paymentMethod,
        transactionId: values.transactionId,
        notes: values.notes,
      });

      clearCart();
      router.push(`/order-success/${order.orderId}`);
    } catch (err) {
      const message = err instanceof ApiClientError ? err.message : "Failed to place order. Please try again.";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="luxury-container py-12 sm:py-16">
      <p className="section-heading">Secure checkout</p><h1 className="display-heading mt-3 text-4xl sm:text-6xl">Let&apos;s deliver some joy.</h1>
      <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">Choose home delivery or collect from the shop, then add the details needed for your order.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_400px] lg:gap-12">
        <div className="space-y-8">
          <section className="surface-card p-6 sm:p-8">
            <p className="section-heading">Step 01</p><h2 className="mt-2 font-serif text-2xl font-semibold">How would you like your order?</h2>
            <Controller
              control={control}
              name="fulfillmentMethod"
              render={({ field }) => (
                <RadioGroup value={field.value} onValueChange={field.onChange} className="mt-5 grid gap-3 sm:grid-cols-2">
                  <label className="flex cursor-pointer gap-4 rounded-2xl border border-border bg-background p-4 transition-all has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/[0.04]">
                    <RadioGroupItem value="delivery" className="mt-1" />
                    <span className="flex gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Truck className="h-5 w-5" /></span>
                      <span><span className="block text-sm font-bold">Home Delivery</span><span className="mt-1 block text-xs leading-5 text-muted-foreground">Delivered to an available service area.</span></span>
                    </span>
                  </label>
                  <label className="flex cursor-pointer gap-4 rounded-2xl border border-border bg-background p-4 transition-all has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/[0.04]">
                    <RadioGroupItem value="pickup" className="mt-1" />
                    <span className="flex gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600"><Store className="h-5 w-5" /></span>
                      <span><span className="block text-sm font-bold">Shop Pickup</span><span className="mt-1 block text-xs leading-5 text-muted-foreground">Collect from Heaven Bakers with no delivery fee.</span></span>
                    </span>
                  </label>
                </RadioGroup>
              )}
            />

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" className="mt-1.5" {...register("name")} />
                {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" className="mt-1.5" placeholder="01XXXXXXXXX" {...register("phone")} />
                {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p>}
              </div>
              {fulfillmentMethod === "delivery" ? (
                <>
                  <div>
                    <Label htmlFor="delivery-area">Delivery Area</Label>
                    <Controller
                      control={control}
                      name="deliveryAreaId"
                      render={({ field }) => (
                        <Select value={field.value} onValueChange={field.onChange} disabled={areasLoading || deliveryAreas.length === 0}>
                          <SelectTrigger id="delivery-area" className="mt-1.5">
                            <SelectValue placeholder={areasLoading ? "Loading areas..." : "Select delivery area"} />
                          </SelectTrigger>
                          <SelectContent>
                            {deliveryAreas.map((area) => (
                              <SelectItem key={area._id} value={area._id}>{area.name} - {formatBDT(area.charge)}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                    {errors.deliveryAreaId && <p className="mt-1 text-xs text-destructive">{errors.deliveryAreaId.message}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="address">Full Delivery Address</Label>
                    <Textarea id="address" className="mt-1.5" placeholder="House, road, area and nearby landmark" {...register("address")} />
                    {errors.address && <p className="mt-1 text-xs text-destructive">{errors.address.message}</p>}
                  </div>
                  {(areasError || (!areasLoading && deliveryAreas.length === 0)) && (
                    <div className="sm:col-span-2 rounded-2xl border border-amber-300/60 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
                      Home delivery is not available right now. Please select Shop Pickup.
                    </div>
                  )}
                </>
              ) : (
                <div className="sm:col-span-2 flex gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/25 dark:text-emerald-200">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0" />
                  <div><p className="text-sm font-bold">Pickup from Heaven Bakers</p><p className="mt-1 text-xs leading-5 opacity-75">We will confirm when your order is ready. Delivery charge is free for shop pickup.</p></div>
                </div>
              )}
              <div className="sm:col-span-2">
                <Label htmlFor="notes">Order Notes (optional)</Label>
                <Textarea id="notes" className="mt-1.5" {...register("notes")} />
              </div>
            </div>
          </section>

          <section className="surface-card p-6 sm:p-8">
            <p className="section-heading">Step 02</p><h2 className="mt-2 font-serif text-2xl font-semibold">Payment method</h2>
            <Controller
              control={control}
              name="paymentMethod"
              render={({ field }) => (
                <RadioGroup value={field.value} onValueChange={field.onChange} className="mt-4 space-y-3">
                  {[
                    { value: "COD", label: "Cash on Delivery" },
                    { value: "bKash", label: "bKash" },
                    { value: "Nagad", label: "Nagad" },
                  ].map((opt) => (
                    <label
                      key={opt.value}
                      className="flex cursor-pointer items-center gap-3 rounded-2xl border border-border bg-background p-4 transition-colors has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-accent"
                    >
                      <RadioGroupItem value={opt.value} />
                      <span className="text-sm">{opt.label}</span>
                    </label>
                  ))}
                </RadioGroup>
              )}
            />
            {paymentMethod !== "COD" && (
              <div className="mt-4">
                <Label htmlFor="transactionId">Transaction ID</Label>
                <Input
                  id="transactionId"
                  className="mt-1.5"
                  placeholder={`Enter your ${paymentMethod} transaction ID`}
                  {...register("transactionId")}
                />
              </div>
            )}
          </section>
        </div>

        <div className="surface-card h-fit p-6 lg:sticky lg:top-32">
          <p className="section-heading">Review</p><h2 className="mt-2 font-serif text-2xl font-semibold">Order summary</h2>
          <ul className="mt-4 space-y-3">
            {items.map((item) => (
              <li key={`${item.productId}-${item.servingSize}-${item.flavor}`} className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {item.title} {[item.servingSize, item.flavor].filter(Boolean).join(" / ")} × {item.quantity}
                </span>
                <span>{formatBDT(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>

          <Separator className="my-6" />

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatBDT(subtotal())}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{fulfillmentMethod === "pickup" ? "Shop Pickup" : `Delivery${selectedDeliveryArea ? ` (${selectedDeliveryArea.name})` : ""}`}</span>
              <span>{fulfillmentMethod === "pickup" ? "Free" : formatBDT(deliveryCharge)}</span>
            </div>
            <Separator className="my-2" />
            <div className="flex justify-between text-base font-medium">
              <span>Total</span>
              <span>{formatBDT(total)}</span>
            </div>
          </div>

          <Button type="submit" size="lg" className="brand-button mt-6 w-full" disabled={submitting || items.length === 0 || (fulfillmentMethod === "delivery" && !selectedDeliveryArea)}>
            {submitting ? "Placing Order..." : "Place Order"}
          </Button>
        </div>
      </form>
    </div>
  );
}
