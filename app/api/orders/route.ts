import { NextRequest } from "next/server";
import { connectDB, mongoose } from "@/lib/server/config/db";
import {
  getOrderModel,
  toOrder,
  IOrder,
  IOrderItem,
} from "@/lib/server/models/Order";
import {
  getProductModel,
  IProduct,
  isSizeOrderable,
  resolveFlavorSizePrice,
} from "@/lib/server/models/Product";
import { getDeliveryAreaModel } from "@/lib/server/models/DeliveryArea";
import { ApiError } from "@/lib/server/utils/ApiError";
import { generateOrderId } from "@/lib/server/utils/generateOrderId";
import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";
import { requireAdmin, getAuthUser } from "@/lib/server/utils/withAuth";
import {
  createOrderSchema,
  listOrdersQuerySchema,
} from "@/lib/server/validators/orderValidators";
import { sendAdminOrderAlert } from "@/lib/server/services/whatsapp";

// ---------------------------------------------------------------------------
// GET /api/orders  (admin — list all orders with filters)
// ---------------------------------------------------------------------------
export async function GET(request: NextRequest) {
  try {
    await requireAdmin();
    await connectDB();

    const searchParams = request.nextUrl.searchParams;
    const { orderStatus, paymentStatus, search, page, limit } =
      listOrdersQuerySchema.parse(Object.fromEntries(searchParams.entries()));

    const filter: Record<string, unknown> = {};
    if (orderStatus) filter.orderStatus = orderStatus;
    if (paymentStatus) filter.paymentStatus = paymentStatus;
    if (search) {
      const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escaped, "i");
      filter.$or = [
        { orderId: regex },
        { "customer.name": regex },
        { "customer.phone": regex },
      ];
    }

    const offset = (page - 1) * limit;
    const Order = getOrderModel();

    const [docs, total] = await Promise.all([
      Order.find(filter).sort({ createdAt: -1 }).skip(offset).limit(limit),
      Order.countDocuments(filter),
    ]);

    const orders = docs.map((doc) => toOrder(doc as any));
    return successResponse(orders, {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    return errorResponse(error);
  }
}

// ---------------------------------------------------------------------------
// POST /api/orders  (create order — optionally authenticated)
// ---------------------------------------------------------------------------
export async function POST(request: NextRequest) {
  try {
    const user = await getAuthUser();
    await connectDB();

    const body = createOrderSchema.parse(await request.json());
    const {
      customer,
      fulfillmentMethod,
      deliveryAreaId,
      items,
      paymentMethod,
      transactionId,
      notes,
    } = body;

    const session = await mongoose.startSession();
    let createdOrder: IOrder;

    try {
      await session.withTransaction(async () => {
        const orderItems: IOrderItem[] = [];
        let subtotalMinor = 0;
        let deliveryChargeMinor = 0;
        let selectedDeliveryArea: { _id: string; name: string; charge: number } | undefined;

        // ---- Delivery area lookup ----
        if (fulfillmentMethod === "delivery") {
          const areaDoc = await getDeliveryAreaModel().findOne(
            { _id: deliveryAreaId, isActive: true },
            null,
            { session }
          );
          if (!areaDoc) {
            throw ApiError.badRequest("The selected delivery area is unavailable");
          }
          selectedDeliveryArea = {
            _id: areaDoc._id.toString(),
            name: areaDoc.name,
            charge: areaDoc.charge,
          };
          deliveryChargeMinor = Math.round(selectedDeliveryArea.charge * 100);
        }

        // ---- Fetch products ----
        const requestedProductIds = Array.from(
          new Set(items.map((item) => item.productId))
        );
        const productDocs = await getProductModel().find(
          { _id: { $in: requestedProductIds } },
          null,
          { session }
        );
        const productMap = new Map<string, IProduct>(
          productDocs.map((doc) => {
            const p = doc.toJSON() as unknown as IProduct;
            return [p._id.toString(), p];
          })
        );

        // Track cumulative reservations per product
        const reservations = new Map<
          string,
          { product: IProduct; remainingStock: number; totalQty: number }
        >();

        // ---- Build order items & validate ----
        for (const item of items) {
          const productKey = item.productId;
          const product = productMap.get(productKey);
          if (!product) throw ApiError.notFound(`Product not found: ${item.productId}`);
          if (product.status !== "active") {
            throw ApiError.badRequest(`${product.title} is not currently available`);
          }

          const reservation = reservations.get(productKey) ?? {
            product,
            remainingStock: product.stock,
            totalQty: 0,
          };
          if (reservation.remainingStock < item.quantity) {
            throw ApiError.badRequest(`Insufficient stock for ${product.title}`);
          }

          let sizePrice: number | undefined;
          if (product.sizes.length > 0) {
            const matchedSize = product.sizes.find(
              (size) =>
                size.label.toLowerCase() === (item.servingSize ?? "").toLowerCase()
            );
            if (!matchedSize) {
              throw ApiError.badRequest(
                `Please select a valid size for ${product.title}`
              );
            }
            if (
              !isSizeOrderable(product.sizes, product.minimumSize, matchedSize.label)
            ) {
              throw ApiError.badRequest(
                `${product.title} requires a minimum order of ${product.minimumSize} — please choose that size or larger`
              );
            }
            if (product.flavorPriceMatrix.length > 0 && !item.flavor) {
              throw ApiError.badRequest(
                `Please select a flavor for ${product.title}`
              );
            }
            sizePrice = resolveFlavorSizePrice(
              product.sizes,
              product.flavorPriceMatrix,
              item.flavor,
              matchedSize.label
            );
          }

          const baseUnitPrice = sizePrice ?? product.discountPrice ?? product.price;
          const unitPriceMinor = Math.round(
            (baseUnitPrice + (product.designCharge ?? 0)) * 100
          );
          const unitPrice = unitPriceMinor / 100;
          subtotalMinor += unitPriceMinor * item.quantity;

          orderItems.push({
            productId: product._id,
            title: product.title,
            ...(product.productCode ? { productCode: product.productCode } : {}),
            image: product.images[0],
            quantity: item.quantity,
            ...(item.servingSize ? { servingSize: item.servingSize } : {}),
            ...(item.flavor ? { flavor: item.flavor } : {}),
            price: unitPrice,
          });

          reservation.remainingStock -= item.quantity;
          reservation.totalQty += item.quantity;
          reservations.set(productKey, reservation);
        }

        // ---- Decrement stock atomically ----
        for (const [productId, reservation] of reservations) {
          const res = await getProductModel().updateOne(
            { _id: productId, stock: { $gte: reservation.totalQty } },
            { $inc: { stock: -reservation.totalQty, salesCount: reservation.totalQty } },
            { session }
          );
          if (res.modifiedCount === 0) {
            throw ApiError.badRequest(`Insufficient stock for ${reservation.product.title}`);
          }
        }

        // Mark zero-stock products as out_of_stock
        const affectedIds = Array.from(reservations.keys());
        await getProductModel().updateMany(
          { _id: { $in: affectedIds }, stock: 0, status: { $ne: "out_of_stock" } },
          { $set: { status: "out_of_stock" } },
          { session }
        );

        // ---- Create order ----
        const subtotal = subtotalMinor / 100;
        const deliveryCharge = deliveryChargeMinor / 100;
        const totalAmount = (subtotalMinor + deliveryChargeMinor) / 100;
        const orderId = await generateOrderId();

        const [orderDoc] = await getOrderModel().create(
          [
            {
              orderId,
              user: user?._id ?? undefined,
              customer: {
                name: customer.name,
                phone: customer.phone,
                address:
                  fulfillmentMethod === "delivery"
                    ? customer.address!
                    : "Shop Pickup - Heaven Bakers",
                city:
                  fulfillmentMethod === "delivery"
                    ? selectedDeliveryArea!.name
                    : "Feni",
              },
              items: orderItems,
              statusHistory: [{ status: "pending", changedAt: new Date() }],
              subtotal,
              deliveryCharge,
              fulfillmentMethod,
              ...(selectedDeliveryArea
                ? {
                    deliveryArea: {
                      id: selectedDeliveryArea._id,
                      name: selectedDeliveryArea.name,
                    },
                  }
                : {}),
              totalAmount,
              paymentMethod,
              paymentStatus: "pending",
              orderStatus: "pending",
              ...(transactionId ? { transactionId } : {}),
              ...(notes ? { notes } : {}),
            },
          ],
          { session }
        );

        createdOrder = toOrder(orderDoc as any);
      });
    } finally {
      await session.endSession();
    }

    // Fire-and-forget WhatsApp notification
    sendAdminOrderAlert(createdOrder!).catch((err) => {
      console.error(
        `[whatsapp] Failed to notify admin for order ${createdOrder!.orderId}:`,
        err
      );
    });

    return successResponse(createdOrder!, undefined, 201);
  } catch (error) {
    return errorResponse(error);
  }
}
