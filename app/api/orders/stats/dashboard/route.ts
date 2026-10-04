import { connectDB } from "@/lib/server/config/db";
import { getOrderModel, toOrder } from "@/lib/server/models/Order";
import { getProductModel } from "@/lib/server/models/Product";
import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";
import { requireAdmin } from "@/lib/server/utils/withAuth";

export async function GET() {
  try {
    await requireAdmin();
    await connectDB();

    const Order = getOrderModel();
    const Product = getProductModel();

    const [revenueAgg, totalOrders, lowStockItems, customerPhones, recentDocs] =
      await Promise.all([
        Order.aggregate([
          { $match: { paymentStatus: "paid" } },
          { $group: { _id: null, total: { $sum: "$totalAmount" } } },
        ]),
        Order.countDocuments(),
        Product.countDocuments({ stock: { $lte: 5 }, status: { $ne: "draft" } }),
        Order.distinct("customer.phone"),
        Order.find().sort({ createdAt: -1 }).limit(8),
      ]);

    return successResponse({
      totalRevenue: revenueAgg[0]?.total ?? 0,
      totalOrders,
      lowStockItems,
      activeCustomers: customerPhones.length,
      recentOrders: recentDocs.map((doc) => toOrder(doc as any)),
    });
  } catch (error) {
    return errorResponse(error);
  }
}
