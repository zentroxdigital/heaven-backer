"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ClipboardList, Search } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ORDER_STATUS_LABELS, OrderStatusBadge, PaymentStatusBadge } from "@/components/admin/OrderStatusBadge";
import { OrderDetailsDialog } from "@/components/admin/OrderDetailsDialog";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { fetchOrders, updateOrderStatus } from "@/lib/api/orders";
import { formatBDT, formatDate } from "@/lib/utils";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import { useSearchParams } from "next/navigation";
import type { Order, OrderStatus } from "@/lib/types";

const STATUS_FILTERS: Array<{ label: string; value: OrderStatus | "all" }> = [
  { label: "All Statuses", value: "all" },
  { label: ORDER_STATUS_LABELS.pending, value: "pending" },
  { label: ORDER_STATUS_LABELS.confirmed, value: "confirmed" },
  { label: ORDER_STATUS_LABELS.processing, value: "processing" },
  { label: ORDER_STATUS_LABELS.ready, value: "ready" },
  { label: ORDER_STATUS_LABELS.out_for_delivery, value: "out_for_delivery" },
  { label: ORDER_STATUS_LABELS.delivered, value: "delivered" },
  { label: ORDER_STATUS_LABELS.cancelled, value: "cancelled" },
];

export default function AdminOrdersPage() {
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "all">("all");
  const [page, setPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const debouncedSearch = useDebouncedValue(search, 400);

  const { data, isLoading } = useQuery({
    queryKey: ["admin", "orders", debouncedSearch, statusFilter, page],
    queryFn: () =>
      fetchOrders({
        search: debouncedSearch,
        orderStatus: statusFilter === "all" ? undefined : statusFilter,
        page,
        limit: 15,
      }),
  });

  async function quickUpdateStatus(order: Order, status: OrderStatus) {
    try {
      await updateOrderStatus(order._id, { orderStatus: status });
      toast.success(`Order marked as ${status}`);
      queryClient.invalidateQueries({ queryKey: ["admin", "orders"] });
    } catch {
      toast.error("Failed to update order status");
    }
  }

  return (
    <div className="space-y-7">
      <AdminPageHeader eyebrow="Fulfilment desk" title="Order management" description="Track every customer order from confirmation through delivery, with payment status at a glance." />

      <div className="flex flex-col gap-3 rounded-[1.35rem] border border-border/70 bg-card p-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by order ID, name, or phone..."
            className="h-11 rounded-xl border-0 bg-secondary/60 pl-11 shadow-none focus-visible:ring-1 focus-visible:ring-primary"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>
        <Select
          value={statusFilter}
          onValueChange={(v) => {
            setStatusFilter(v as OrderStatus | "all");
            setPage(1);
          }}
        >
          <SelectTrigger className="h-11 w-full rounded-xl sm:w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {STATUS_FILTERS.map((f) => (
              <SelectItem key={f.value} value={f.value}>
                {f.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="overflow-hidden rounded-[1.5rem] border border-border/70 bg-card shadow-[0_10px_35px_rgba(64,35,29,.04)]">
        <div className="overflow-x-auto px-2 pb-2 sm:px-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Update</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <TableRow key={i} className="border-border/50">
                  <TableCell colSpan={7}>
                    <Skeleton className="h-10 w-full" />
                  </TableCell>
                </TableRow>
              ))
            ) : data?.data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-40 text-center text-muted-foreground">
                  <ClipboardList className="mx-auto mb-3 h-7 w-7 text-primary/50" />No orders found.
                </TableCell>
              </TableRow>
            ) : (
              data?.data.map((order) => (
                <TableRow key={order._id} className="cursor-pointer border-border/50" onClick={() => setSelectedOrder(order)}>
                  <TableCell className="font-bold text-primary">{order.orderId}</TableCell>
                  <TableCell>
                    <p>{order.customer.name}</p>
                    <p className="text-xs text-muted-foreground">{order.customer.phone}</p>
                  </TableCell>
                  <TableCell>{formatDate(order.createdAt)}</TableCell>
                  <TableCell>{formatBDT(order.totalAmount)}</TableCell>
                  <TableCell>
                    <PaymentStatusBadge status={order.paymentStatus} />
                  </TableCell>
                  <TableCell>
                    <OrderStatusBadge status={order.orderStatus} />
                  </TableCell>
                  <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                    <Select value={order.orderStatus} onValueChange={(v) => quickUpdateStatus(order, v as OrderStatus)}>
                      <SelectTrigger className="ml-auto h-9 w-36 rounded-xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {STATUS_FILTERS.filter((f) => f.value !== "all").map((f) => (
                          <SelectItem key={f.value} value={f.value}>
                            {f.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        </div>
      </div>

      {data?.pagination && data.pagination.totalPages > 1 && (
        <div className="flex flex-wrap justify-center gap-2">
          {Array.from({ length: data.pagination.totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`h-9 w-9 rounded-xl border text-xs font-bold transition-colors ${page === i + 1 ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary/40"}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}

      <OrderDetailsDialog order={selectedOrder} onOpenChange={(open) => !open && setSelectedOrder(null)} />
    </div>
  );
}
