import mongoose, { Schema, Document, Model } from "mongoose";
import { connectDB } from "../config/db";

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

export interface IOrderCustomer {
  name: string;
  phone: string;
  address: string;
  city: string;
}

export interface IOrderItem {
  productId: string | null;
  title: string;
  productCode?: string;
  image: string;
  quantity: number;
  servingSize?: string;
  flavor?: string;
  price: number;
}

export interface IOrderStatusHistoryEntry {
  status: OrderStatus;
  changedAt: Date;
}

export interface IOrder {
  _id: string;
  orderId: string;
  user?: string;
  customer: IOrderCustomer;
  items: IOrderItem[];
  statusHistory: IOrderStatusHistoryEntry[];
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
  createdAt: Date;
  updatedAt: Date;
}

const orderCustomerSchema = new Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
  },
  { _id: false }
);

const orderItemSchema = new Schema(
  {
    productId: { type: Schema.Types.ObjectId, ref: "Product", default: null },
    title: { type: String, required: true },
    productCode: String,
    image: { type: String, required: true },
    quantity: { type: Number, required: true },
    servingSize: String,
    flavor: String,
    price: { type: Number, required: true },
  },
  { _id: false }
);

const statusHistorySchema = new Schema(
  {
    status: {
      type: String,
      enum: ["pending", "confirmed", "processing", "ready", "out_for_delivery", "delivered", "cancelled"],
      required: true,
    },
    changedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const deliveryAreaEmbedSchema = new Schema(
  {
    id: { type: Schema.Types.ObjectId, ref: "DeliveryArea" },
    name: { type: String, required: true },
  },
  { _id: false }
);

interface OrderDocument extends Document {
  orderId: string;
  user?: mongoose.Types.ObjectId;
  customer: IOrderCustomer;
  items: IOrderItem[];
  statusHistory: IOrderStatusHistoryEntry[];
  subtotal: number;
  deliveryCharge: number;
  fulfillmentMethod: FulfillmentMethod;
  deliveryArea?: { id?: mongoose.Types.ObjectId; name: string };
  totalAmount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  transactionId?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const orderSchema = new Schema<OrderDocument>(
  {
    orderId: { type: String, required: true, unique: true },
    user: { type: Schema.Types.ObjectId, ref: "User" },
    customer: { type: orderCustomerSchema, required: true },
    items: [orderItemSchema],
    statusHistory: [statusHistorySchema],
    subtotal: { type: Number, required: true },
    deliveryCharge: { type: Number, default: 0 },
    fulfillmentMethod: { type: String, enum: ["delivery", "pickup"], required: true },
    deliveryArea: deliveryAreaEmbedSchema,
    totalAmount: { type: Number, required: true },
    paymentMethod: { type: String, enum: ["COD", "bKash", "Nagad"], required: true },
    paymentStatus: { type: String, enum: ["pending", "paid"], default: "pending" },
    orderStatus: {
      type: String,
      enum: ["pending", "confirmed", "processing", "ready", "out_for_delivery", "delivered", "cancelled"],
      default: "pending",
    },
    transactionId: String,
    notes: String,
  },
  { timestamps: true }
);

orderSchema.set("toJSON", {
  transform: (_doc: any, ret: any) => {
    ret._id = ret._id.toString();
    if (ret.user) ret.user = ret.user.toString();
    if (ret.items) {
      for (const item of ret.items) {
        if (item.productId) item.productId = item.productId.toString();
      }
    }
    if (ret.deliveryArea?.id) ret.deliveryArea.id = ret.deliveryArea.id.toString();
    delete ret.__v;
    return ret;
  },
});

function getModel(): Model<OrderDocument> {
  return mongoose.models.Order || mongoose.model<OrderDocument>("Order", orderSchema);
}

export function getOrderModel(): Model<OrderDocument> {
  return getModel();
}

export function toOrder(doc: OrderDocument): IOrder {
  return doc.toJSON() as unknown as IOrder;
}
