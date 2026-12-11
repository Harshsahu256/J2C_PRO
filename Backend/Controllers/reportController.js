import Deal from "../Models/deal.model.js";
import Inquiry from "../Models/inquiry.model.js";
import mongoose from "mongoose";
import Car from "../Models/car.model.js";       // Ensure path is correct




export const getFranchiseAnalytics = async (req, res) => {
  try {
    // =========================
    // 1. FRANCHISE ID (JWT se)
    // =========================
    if (!req.user?.franchiseId) {
      return res.status(401).json({
        success: false,
        message: "Franchise not authorized"
      });
    }

    const franchiseId = new mongoose.Types.ObjectId(req.user.franchiseId);
    const { range } = req.query;

    // =========================
    // 2. DATE RANGE LOGIC
    // =========================
    let startDate = new Date();
    const endDate = new Date();

    endDate.setHours(23, 59, 59, 999);

    switch (range) {
      case "Last 7 Days":
        startDate.setDate(startDate.getDate() - 7);
        break;
      case "Last 30 Days":
        startDate.setDate(startDate.getDate() - 30);
        break;
      case "Last 3 Months":
        startDate.setMonth(startDate.getMonth() - 3);
        break;
      case "Last Year":
        startDate.setFullYear(startDate.getFullYear() - 1);
        break;
      case "All Time":
        startDate = new Date(0);
        break;
      default:
        startDate.setMonth(startDate.getMonth() - 6);
    }

    startDate.setHours(0, 0, 0, 0);

    // =========================
    // 3. MONTHLY SALES + REVENUE
    // =========================
    const monthlyStats = await Car.aggregate([
      {
        $match: {
          franchise: franchiseId,
          status: "sold",
          $or: [
            { soldDate: { $gte: startDate } },
            { soldDate: null, updatedAt: { $gte: startDate } }
          ]
        }
      },
      {
        $group: {
          _id: {
            month: {
              $month: { $ifNull: ["$soldDate", "$updatedAt"] }
            },
            year: {
              $year: { $ifNull: ["$soldDate", "$updatedAt"] }
            }
          },
          sales: { $sum: 1 },
          revenue: {
            $sum: {
              $cond: [
                { $gt: ["$soldPrice", 0] },
                "$soldPrice",
                "$expectedPrice"
              ]
            }
          }
        }
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } }
    ]);

    const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

    const monthlyData = monthlyStats.map(m => ({
      month: monthNames[m._id.month - 1],
      sales: m.sales,
      revenue: m.revenue,
      totalValue: m.revenue
    }));

    // =========================
    // 4. LEAD CONVERSION
    // =========================
    const soldCount = await Car.countDocuments({
      franchise: franchiseId,
      status: "sold"
    });

    const activeLeads = await Inquiry.countDocuments({
      assignedFranchise: franchiseId,
      status: { $in: ["pending", "contacted"] }
    });

    const lostLeads = await Inquiry.countDocuments({
      assignedFranchise: franchiseId,
      status: { $in: ["cancelled", "rejected"] }
    });

    const leadConversionData = [
      { name: "Sold", value: soldCount, color: "#10b981" },
      { name: "In Progress", value: activeLeads, color: "#6366f1" },
      { name: "Lost", value: lostLeads, color: "#ef4444" }
    ];

    // =========================
    // 5. RECENT SALES TABLE
    // =========================
    const recentSalesRaw = await Car.find({
      franchise: franchiseId,
      status: "sold"
    })
      .sort({ soldDate: -1, updatedAt: -1 })
      .limit(5)
      .populate("soldTo", "fullName phone");

    const recentSales = recentSalesRaw.map(car => ({
      id: car._id,
      carName: `${car.year} ${car.make} ${car.model}`,
      regNumber: car.registrationNumber || "N/A",
      carImage: car.images?.[0] || "",
      buyerName: car.soldTo?.fullName || "Offline Buyer",
      buyerPhone: car.soldTo?.phone || "N/A",
      salePrice: car.soldPrice || car.expectedPrice,
      commission: 0,
      soldDate: car.soldDate
        ? car.soldDate.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
          })
        : "-"
    }));

    // =========================
    // 6. KPI DATA
    // =========================
    const totalRevenue = monthlyStats.reduce((sum, m) => sum + m.revenue, 0);

    const totalOpportunities = soldCount + activeLeads;
    const conversionRate =
      totalOpportunities > 0
        ? ((soldCount / totalOpportunities) * 100).toFixed(1)
        : "0.0";

    const formatPrice = (value) =>
      value >= 10000000
        ? `₹${(value / 10000000).toFixed(2)} Cr`
        : `₹${(value / 100000).toFixed(1)} L`;

    const kpiData = [
      {
        title: "Total Revenue",
        value: formatPrice(totalRevenue),
        trend: "Earnings",
        trendUp: true,
        description: "From Sold Cars",
        icon: "IndianRupee",
        color: "emerald"
      },
      {
        title: "Cars Sold",
        value: soldCount.toString(),
        trend: "Units",
        trendUp: true,
        description: "Delivered",
        icon: "Car",
        color: "indigo"
      },
      {
        title: "Active Leads",
        value: activeLeads.toString(),
        trend: "Live",
        trendUp: true,
        description: "Inquiries in Pipeline",
        icon: "Users",
        color: "blue"
      },
      {
        title: "Conversion Rate",
        value: `${conversionRate}%`,
        trend: "Avg",
        trendUp: true,
        description: "Success Rate",
        icon: "Target",
        color: "purple"
      }
    ];

    // =========================
    // 7. FINAL RESPONSE
    // =========================
    return res.status(200).json({
      success: true,
      data: {
        monthlyData,
        leadConversionData,
        kpiData,
        recentSales
      }
    });

    
  } catch (error) {
    console.error("Franchise Analytics Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};