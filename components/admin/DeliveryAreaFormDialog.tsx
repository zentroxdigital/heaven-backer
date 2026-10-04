"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createDeliveryArea, updateDeliveryArea } from "@/lib/api/deliveryAreas";
import type { DeliveryArea } from "@/lib/types";

interface DeliveryAreaFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  area: DeliveryArea | null;
}

export function DeliveryAreaFormDialog({ open, onOpenChange, area }: DeliveryAreaFormDialogProps) {
  const queryClient = useQueryClient();
  const [name, setName] = useState(area?.name ?? "");
  const [charge, setCharge] = useState(area?.charge?.toString() ?? "0");
  const [isActive, setIsActive] = useState(area?.isActive ?? true);
  const [saving, setSaving] = useState(false);
  const isEditing = !!area;

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const numericCharge = Number(charge);
    if (!Number.isFinite(numericCharge) || numericCharge < 0) {
      toast.error("Enter a valid delivery charge");
      return;
    }

    setSaving(true);
    try {
      const payload = { name: name.trim(), charge: numericCharge, isActive };
      if (area) {
        await updateDeliveryArea(area._id, payload);
        toast.success("Delivery area updated");
      } else {
        await createDeliveryArea(payload);
        toast.success("Delivery area added");
      }
      await queryClient.invalidateQueries({ queryKey: ["delivery-areas"] });
      onOpenChange(false);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to save delivery area");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg rounded-[1.6rem] border-border/70 p-6 sm:p-7">
        <DialogHeader>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-primary">Delivery settings</p>
          <DialogTitle className="font-serif text-2xl">{isEditing ? "Edit delivery area" : "Add delivery area"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <Label htmlFor="delivery-area-name">Area name</Label>
            <Input
              id="delivery-area-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-2"
              placeholder="e.g. Feni Sadar"
              minLength={2}
              maxLength={120}
              required
            />
          </div>
          <div>
            <Label htmlFor="delivery-area-charge">Delivery charge (BDT)</Label>
            <Input
              id="delivery-area-charge"
              type="number"
              min="0"
              step="1"
              value={charge}
              onChange={(event) => setCharge(event.target.value)}
              className="mt-2"
              required
            />
          </div>
          <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-border bg-secondary/25 p-4">
            <span>
              <span className="block text-sm font-bold">Available for delivery</span>
              <span className="mt-1 block text-xs text-muted-foreground">Customers can select this area at checkout.</span>
            </span>
            <input
              type="checkbox"
              checked={isActive}
              onChange={(event) => setIsActive(event.target.checked)}
              className="h-5 w-5 accent-primary"
            />
          </label>

          <DialogFooter>
            <Button type="button" variant="outline" className="rounded-full" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" className="rounded-full px-5" disabled={saving}>
              {saving ? "Saving..." : isEditing ? "Save changes" : "Add area"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
