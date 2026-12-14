export type UserRole = "super_admin" | "admin" | "customer";

export interface UserAddress {
  street?: string;
  city?: string;
  postalCode?: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatarUrl?: string;
  address?: UserAddress;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  image?: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export type ProductType = "cake" | "pastry" | "dessert" | "savory";
export type ServingSize = string;
export type ProductStatus = "active" | "draft" | "out_of_stock";

export interface ProductSize {
  label: string;
  price: number;
}

/** Optional per-(flavor, size) price override; see Product.flavorPriceMatrix. */
export interface FlavorSizePrice {
  flavor: string;
  size: string;
  price: number;
}

export interface Product {
  _id: string;
  title: string;
  slug: string;
  /** Unique inventory/order-reference code the admin sets; undefined when unset. */
  productCode?: string;
  description: string;
  price: number;
  discountPrice?: number;
  /** Flat add-on (e.g. a custom-decoration fee) applied on top of whatever
   *  the resolved unit price is, the same way discountPrice sits alongside
   *  price rather than being folded into it. */
  designCharge?: number;
  category: Category | string;
  productType: ProductType;
  servingSizes: ServingSize[];
  sizes: ProductSize[];
  /** Smallest orderable size label; sizes listed before it in `sizes` are
   *  non-selectable on the storefront. Undefined means no minimum. */
  minimumSize?: string;
  flavors: string[];
  /** When non-empty, price depends on the chosen Flavor + Weight pair together
   *  (customers must pick both before a price is shown); a missing cell for a
   *  given flavor falls back to that size's base price. */
  flavorPriceMatrix: FlavorSizePrice[];
  stock: number;
  images: string[];
  videoUrl?: string;
  isFeatured: boolean;
  /** Shown in the homepage "This Week Offer" section — at most 3 products at a time. */
  isWeeklyOffer: boolean;
  status: ProductStatus;
  salesCount: number;
  createdAt: string;
  updatedAt: string;
}

export type PaymentMethod = "COD" | "bKash" | "Nagad";
export type PaymentStatus = "pending" | "paid";
export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "ready"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";
export type FulfillmentMethod = "delivery" | "pickup";

export interface DeliveryArea {
  _id: string;
  name: string;
  charge: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface OrderCustomer {
  name: string;
  phone: string;
  address: string;
  city: string;
}

export interface OrderItem {
  productId: string | null;
  title: string;
  /** Snapshot of the product's code at order time, for inventory/order reference. */
  productCode?: string;
  image: string;
  quantity: number;
  servingSize?: string;
  flavor?: string;
  price: number;
}

export interface OrderStatusHistoryEntry {
  status: OrderStatus;
  changedAt: string;
}

export interface Order {
  _id: string;
  orderId: string;
  customer: OrderCustomer;
  items: OrderItem[];
  /** Every status change, oldest first — for admin/operational audit. */
  statusHistory: OrderStatusHistoryEntry[];
  subtotal: number;
  deliveryCharge: number;
  fulfillmentMethod: FulfillmentMethod;
  deliveryArea?: { id?: string; name: string };
  totalAmount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  transactionId?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  pagination?: Pagination;
  message?: string;
}

export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  lowStockItems: number;
  activeCustomers: number;
  recentOrders: Order[];
}

export interface SalesAnalyticsPoint {
  _id: string;
  revenue: number;
  orders: number;
}
