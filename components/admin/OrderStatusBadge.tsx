import { Badge } from "@/components/ui/badge";
import { ORDER_STATUS_BADGE_VARIANT, ORDER_STATUS_LABELS } from "@/lib/orderStatus";
import type { OrderStatus, PaymentStatus } from "@/lib/types";

export { ORDER_STATUS_LABELS };

const PAYMENT_STATUS_VARIANT: Record<PaymentStatus, "warning" | "success"> = {
  pending: "warning",
  paid: "success",
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <Badge variant={ORDER_STATUS_BADGE_VARIANT[status]} className="rounded-full px-2.5">
      {ORDER_STATUS_LABELS[status]}
    </Badge>
  );
}

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return (
    <Badge variant={PAYMENT_STATUS_VARIANT[status]} className="rounded-full px-2.5 capitalize">
      {status}
    </Badge>
  );
}
