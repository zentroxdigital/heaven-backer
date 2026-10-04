import { api, apiFetchPaginated } from "./client";
import type { FulfillmentMethod, Order, OrderStatus, PaymentMethod, PaymentStatus, DashboardStats, SalesAnalyticsPoint } from "@/lib/types";

export interface CreateOrderInput {
  customer: {
    name: string;
    phone: string;
    address?: string;
    city?: string;
  };
  fulfillmentMethod: FulfillmentMethod;
  deliveryAreaId?: string;
  items: Array<{
    productId: string;
    quantity: number;
    servingSize?: string;
    flavor?: string;
  }>;
  paymentMethod: PaymentMethod;
  transactionId?: string;
  notes?: string;
}

export function createOrder(payload: CreateOrderInput) {
  return api.post<Order>("/orders", payload);
}

export function fetchOrderByOrderId(orderId: string) {
  return api.get<Order>(`/orders/${orderId}`);
}

export function trackOrder(orderId: string, phone: string) {
  const params = new URLSearchParams({ orderId, phone });
  return api.get<Order>(`/orders/track?${params.toString()}`);
}

export function fetchMyOrders(filters: { page?: number; limit?: number } = {}) {
  return apiFetchPaginated<Order[]>(`/orders/mine${buildQuery(filters)}`, { auth: true });
}

export interface OrderFilters {
  orderStatus?: OrderStatus;
  paymentStatus?: PaymentStatus;
  search?: string;
  page?: number;
  limit?: number;
}

function buildQuery(filters: object): string {
  const params = new URLSearchParams();
  Object.entries(filters as Record<string, unknown>).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

export function fetchOrders(filters: OrderFilters = {}) {
  return apiFetchPaginated<Order[]>(`/orders${buildQuery(filters)}`, { auth: true });
}

export function updateOrderStatus(id: string, payload: { orderStatus?: OrderStatus; paymentStatus?: PaymentStatus }) {
  return api.patch<Order>(`/orders/${id}/status`, payload, { auth: true });
}

export function fetchDashboardStats() {
  return api.get<DashboardStats>("/orders/stats/dashboard", { auth: true });
}

export function fetchSalesAnalytics() {
  return api.get<SalesAnalyticsPoint[]>("/orders/stats/sales", { auth: true });
}
