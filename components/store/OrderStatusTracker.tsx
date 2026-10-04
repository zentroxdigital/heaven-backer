import { ORDER_STATUS_LABELS, ORDER_STATUS_STEPS } from "@/lib/orderStatus";
import type { OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

export function OrderStatusTracker({ status }: { status: OrderStatus }) {
  if (status === "cancelled") {
    return (
      <div className="rounded-2xl border border-destructive/30 bg-destructive/5 px-5 py-4 text-center text-sm font-semibold text-destructive">
        This order has been cancelled.
      </div>
    );
  }

  const currentStepIndex = ORDER_STATUS_STEPS.indexOf(status);

  return (
    <div className="flex items-center justify-between">
      {ORDER_STATUS_STEPS.map((step, i) => (
        <div key={step} className="flex flex-1 items-center">
          <div className="flex flex-col items-center">
            <div
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full border text-xs",
                i <= currentStepIndex ? "border-primary bg-primary text-white" : "border-border bg-card text-muted-foreground"
              )}
            >
              {i + 1}
            </div>
            <span className="mt-2 text-center text-[9px] uppercase tracking-wider text-muted-foreground sm:text-[10px]">
              {ORDER_STATUS_LABELS[step]}
            </span>
          </div>
          {i < ORDER_STATUS_STEPS.length - 1 && (
            <div className={cn("mx-1.5 h-px flex-1 sm:mx-2", i < currentStepIndex ? "bg-primary" : "bg-border")} />
          )}
        </div>
      ))}
    </div>
  );
}
