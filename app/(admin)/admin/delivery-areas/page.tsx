"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CircleOff, MapPinned, Pencil, Plus, Power, Trash2, Truck } from "lucide-react";
import { toast } from "sonner";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { DeliveryAreaFormDialog } from "@/components/admin/DeliveryAreaFormDialog";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { deleteDeliveryArea, fetchDeliveryAreas, updateDeliveryArea } from "@/lib/api/deliveryAreas";
import type { DeliveryArea } from "@/lib/types";
import { formatBDT } from "@/lib/utils";

export default function AdminDeliveryAreasPage() {
  const queryClient = useQueryClient();
  const { data: areas = [], isLoading, isError } = useQuery({
    queryKey: ["delivery-areas", "admin"],
    queryFn: fetchDeliveryAreas,
  });
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<DeliveryArea | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DeliveryArea | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const activeCount = areas.filter((area) => area.isActive).length;

  function openCreate() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(area: DeliveryArea) {
    setEditing(area);
    setFormOpen(true);
  }

  async function toggleAvailability(area: DeliveryArea) {
    setBusyId(area._id);
    try {
      await updateDeliveryArea(area._id, { isActive: !area.isActive });
      toast.success(area.isActive ? `${area.name} paused` : `${area.name} is now available`);
      await queryClient.invalidateQueries({ queryKey: ["delivery-areas"] });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to update area");
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setBusyId(deleteTarget._id);
    try {
      await deleteDeliveryArea(deleteTarget._id);
      toast.success("Delivery area deleted");
      await queryClient.invalidateQueries({ queryKey: ["delivery-areas"] });
      setDeleteTarget(null);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to delete area");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-7">
      <AdminPageHeader
        eyebrow="Fulfilment settings"
        title="Delivery areas"
        description="Control exactly where Heaven Bakers delivers, what each area costs and which locations customers can currently select."
        action={
          <Button onClick={openCreate} className="h-11 w-full rounded-full px-5 sm:w-auto">
            <Plus className="mr-2 h-4 w-4" /> Add Area
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <SummaryCard icon={MapPinned} label="Total areas" value={areas.length.toString()} />
        <SummaryCard icon={Truck} label="Active delivery" value={activeCount.toString()} />
        <SummaryCard icon={CircleOff} label="Unavailable" value={(areas.length - activeCount).toString()} />
      </div>

      <div className="overflow-hidden rounded-[1.5rem] border border-border/70 bg-card shadow-[0_10px_35px_rgba(64,35,29,.04)]">
        <div className="border-b border-border/60 px-5 py-4">
          <p className="text-sm font-bold">Service coverage</p>
          <p className="mt-1 text-xs text-muted-foreground">Shop Pickup remains available with no delivery charge.</p>
        </div>
        <div className="overflow-x-auto px-2 pb-2 sm:px-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Area</TableHead>
                <TableHead>Charge</TableHead>
                <TableHead>Availability</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading && Array.from({ length: 3 }).map((_, index) => (
                <TableRow key={index}><TableCell colSpan={4}><Skeleton className="h-10 w-full" /></TableCell></TableRow>
              ))}
              {!isLoading && isError && (
                <TableRow><TableCell colSpan={4} className="h-36 text-center text-sm text-destructive">Unable to load delivery areas.</TableCell></TableRow>
              )}
              {!isLoading && !isError && areas.length === 0 && (
                <TableRow><TableCell colSpan={4} className="h-36 text-center text-sm text-muted-foreground">No delivery areas yet. Add the first service area.</TableCell></TableRow>
              )}
              {!isLoading && areas.map((area) => (
                <TableRow key={area._id} className="border-border/50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><MapPinned className="h-4 w-4" /></span>
                      <span className="font-bold">{area.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-semibold">{formatBDT(area.charge)}</TableCell>
                  <TableCell>
                    <span className={area.isActive ? "inline-flex rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400" : "inline-flex rounded-full bg-zinc-500/10 px-2.5 py-1 text-xs font-bold text-muted-foreground"}>
                      {area.isActive ? "Active" : "Unavailable"}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="rounded-xl" disabled={busyId === area._id} onClick={() => toggleAvailability(area)} aria-label={area.isActive ? "Pause delivery area" : "Activate delivery area"}>
                        <Power className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="rounded-xl" onClick={() => openEdit(area)} aria-label="Edit delivery area">
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="rounded-xl text-muted-foreground hover:bg-destructive/10 hover:text-destructive" onClick={() => setDeleteTarget(area)} aria-label="Delete delivery area">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      <DeliveryAreaFormDialog
        key={`${editing?._id ?? "new"}-${formOpen ? "open" : "closed"}`}
        open={formOpen}
        onOpenChange={setFormOpen}
        area={editing}
      />
      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete delivery area"
        description={`Delete “${deleteTarget?.name}”? Existing orders will keep their saved area name and charge.`}
        onConfirm={handleDelete}
        loading={busyId === deleteTarget?._id}
      />
    </div>
  );
}

function SummaryCard({ icon: Icon, label, value }: { icon: typeof MapPinned; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4 rounded-[1.35rem] border border-border/70 bg-card p-5">
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span>
      <div><p className="text-2xl font-black">{value}</p><p className="text-xs text-muted-foreground">{label}</p></div>
    </div>
  );
}
