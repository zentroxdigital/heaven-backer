import { connectDB } from "@/lib/server/config/db";
import { getOrderModel } from "@/lib/server/models/Order";
import { successResponse, errorResponse } from "@/lib/server/utils/apiResponse";
import { requireAdmin } from "@/lib/server/utils/withAuth";

export async function GET() {
  try {
    await requireAdmin();
    await connectDB();

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const result = await getOrderModel().aggregate([
      {
        $match: {
          paymentStatus: "paid",
          createdAt: { $gte: thirtyDaysAgo },
        },
      },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          revenue: { $sum: "$totalAmount" },
          orders: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    return successResponse(
      result.map((row) => ({
        _id: row._id as string,
        revenue: row.revenue as number,
        orders: row.orders as number,
      }))
    );
  } catch (error) {
    return errorResponse(error);
  }
}
