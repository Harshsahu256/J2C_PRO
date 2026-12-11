

//=======================================================
// ✅ testing for notification
//================================================================
import { sendMessage } from "../Utils/otpUtils.js";
import User from "../Models/user.model.js";
import { uploadFileToSpaces, deleteFileFromSpaces } from "../Services/s3Service.js";
import { ApiError } from "../Utils/apiError.js";
import carModel from "../Models/car.model.js";
import mongoose from "mongoose";
import Franchise from '../Models/franchise.model.js';
import Car from "../Models/car.model.js";
import Inquiry from "../Models/inquiry.model.js";
import Inspection from "../Models/inspection.model.js";
import Deal from "../Models/deal.model.js";
import Package from "../Models/package.model.js";
// ✅ sahi
import { Brand } from "../Models/brand.model.js";
import Banner from "../Models/banner.model.js";
import Lead from "../Models/lead.model.js";
import { City } from "../Models/lookupData.model.js";
import { notifyFranchise, getCarName } from "../Utils/notify.js";

export const registerAdmin = async (req, res, next) => {
  const { fullName, email, phone, password, country, state, city, pincode } = req.body;
  let imageUrl = null;

  try {
    // Required fields check
    if (!fullName || !email || !phone || !password || !pincode) {
      throw new ApiError(400, "All required fields must be filled.");
    }


    // Check if email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new ApiError(409, "Email already exists.");
    }

    // Upload admin profile image (optional)
    if (req.file) {
      imageUrl = await uploadFileToSpaces(req.file, "profile-images");
    }

    // Create Admin
    const admin = await User.create({
      fullName,
      email,
      phone,
      password,
      country,
      state,
      city,
      pincode,
      profileImage: imageUrl,
      role: "admin", // 👈 FIXED ROLE FOR ADMIN
    });

    return res.status(201).json({
      message: "Admin registration successful",
      admin,
      token: admin.getSignedJwtToken(),
    });

  } catch (err) {
    if (imageUrl) await deleteFileFromSpaces(imageUrl);
    next(err);
  }
};

// ================= LOGIN ADMIN =================
export const loginAdmin = async (req, res, next) => {
  const { email, password } = req.body;

  try {
    const admin = await User.findOne({ email }).select("+password");

    if (!admin || admin.role !== "admin") {
      return next(new ApiError(401, "Unauthorized"));
    }

    const match = await admin.comparePassword(password);
    if (!match) return next(new ApiError(401, "Invalid Password"));

    return res.status(200).json({
      message: "Admin login successful",
      admin,
      token: admin.getSignedJwtToken(),
    });

  } catch (err) {
    next(err);
  }
};

export const createSubAdmin = async (req, res, next) => {
    const { fullName, email, phone, password, permissions } = req.body;
    try {
        const subAdmin = await User.create({ fullName, email, phone, password, role: 'subadmin', permissions });
        subAdmin.password = undefined;
        res.status(201).json({ success: true, message: "Sub-admin created.", subAdmin });
    } catch (err) { next(err); }
};


// ============================================================================
//                  ADMIN: GET USERS BY ROLE
// ============================================================================
export const getUsersByRole = async (req, res, next) => {
    try {
        const { role } = req.params; // URL se aayega: /admin/users/dealer

        // Validation
        if (!['user', 'dealer', 'franchise', 'subadmin'].includes(role)) {
            throw new ApiError(400, "Invalid role specified.");
        }

        const users = await User.find({ role: role })
            .select("-password") // Password mat bhejo
            .sort({ createdAt: -1 })
            .populate({ path: "city", select: "name" }) // ✅ yaha magic hai
            .populate({ path: "state", select: "name" }) // ✅ yaha magic hai

        res.status(200).json({
            success: true,
            count: users.length,
            role: role,
            data: users
        });

    } catch (error) {
        next(error);
    }
};


// ============================================================================
//                  ADMIN: BLOCK / UNBLOCK USER
// ============================================================================
export const updateUserStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { isActive } = req.body; // true (Active) or false (Block)

        if (typeof isActive !== 'boolean') {
            throw new ApiError(400, "isActive must be a boolean (true/false).");
        }

        const user = await User.findByIdAndUpdate(
            id,
            { isActive: isActive },
            { new: true }
        ).select("fullName email role isActive");

        if (!user) throw new ApiError(404, "User not found.");

        res.status(200).json({
            success: true,
            message: `User has been ${isActive ? 'Activated' : 'Blocked'} successfully.`,
            data: user
        });

    } catch (error) {
        next(error);
    }
};





// ================= GET ALL CAR LISTINGS FOR ADMIN =================
// export const getAllCarListingsAdmin = async (req, res) => {
//   try {
//     const {
//       page = 1,
//       limit = 10,
//       status,
//       city,
//       sellerType,
//     } = req.query;

//     // ------------------------------
//     // FILTERS
//     // ------------------------------
//     const filter = {};

//     if (status && status !== "all") {
//       filter.status = status; // pending | approved | rejected | live | sold
//     }

//     if (city && city !== "all") {
//       filter.city = city;
//     }

//     if (sellerType && sellerType !== "all") {
//       filter.sellerType = sellerType; // individual | dealer | franchise
//     }

//     // ------------------------------
//     // PAGINATION
//     // ------------------------------
//     const skip = (Number(page) - 1) * Number(limit);

//     // ------------------------------
//     // DB QUERY
//     // ------------------------------
//     const [cars, totalCars] = await Promise.all([
//       carModel
//         .find(filter)
//           .populate("state", "name") // sirf name field
//     .populate("city", "name")
//        // 🔥 NEW (IMPORTANT)
//         .populate("brand", "name")
//         .populate("model", "name")
//         .sort({ createdAt: -1 })
//         .skip(skip)
//         .limit(Number(limit)),

//       carModel.countDocuments(filter),
//     ]);

//     // ------------------------------
//     // RESPONSE
//     // ------------------------------
//     return res.status(200).json({
//       success: true,
//       message: "Admin car listings fetched successfully",
//       data: cars,
//       pagination: {
//         total: totalCars,
//         page: Number(page),
//         limit: Number(limit),
//         totalPages: Math.ceil(totalCars / limit),
//       },
//     });
//   } catch (error) {
//     console.error("❌ ADMIN CAR LIST ERROR:", error.message);
//     return res.status(500).json({
//       success: false,
//       message: "Failed to fetch car listings",
//       error: error.message,
//     });
//   }
// };

export const getAllCarListingsAdmin = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      city,
      sellerType,
    } = req.query;

    // ------------------------------
    // FILTERS
    // ------------------------------
    const filter = {};

    // ✅ STATUS FILTER
    if (status && status !== "all") {
      filter.status = status;
    }

    // ✅ CITY FILTER (FIXED 🔥)
    if (city && city !== "all") {
      // Case 1: If frontend sends ObjectId
      if (mongoose.Types.ObjectId.isValid(city)) {
        filter.city = city;
      } else {
        // Case 2: If frontend sends name (Delhi, Mumbai...)
        const cityDoc = await City.findOne({
          name: { $regex: new RegExp(`^${city}$`, "i") },
        });

        if (cityDoc) {
          filter.city = cityDoc._id;
        } else {
          // No city found → return empty result (no crash)
          return res.status(200).json({
            success: true,
            message: "No cars found for this city",
            data: [],
            pagination: {
              total: 0,
              page: Number(page),
              limit: Number(limit),
              totalPages: 0,
            },
          });
        }
      }
    }

    // ✅ SELLER TYPE
    if (sellerType && sellerType !== "all") {
      filter.sellerType = sellerType;
    }

    // ------------------------------
    // PAGINATION
    // ------------------------------
    const skip = (Number(page) - 1) * Number(limit);

    // ------------------------------
    // DB QUERY
    // ------------------------------
    const [cars, totalCars] = await Promise.all([
      carModel
        .find(filter)
        .populate("state", "name")
        .populate("city", "name")
        .populate("brand", "name")
        .populate("model", "name")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),

      carModel.countDocuments(filter),
    ]);

    // ------------------------------
    // RESPONSE
    // ------------------------------
    return res.status(200).json({
      success: true,
      message: "Admin car listings fetched successfully",
      data: cars,
      pagination: {
        total: totalCars,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(totalCars / limit),
      },
    });

  } catch (error) {
    console.error("❌ ADMIN CAR LIST ERROR:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch car listings",
      error: error.message,
    });
  }
};


// ================= GET SINGLE CAR LISTING FOR ADMIN =================
export const getSingleCarListingAdmin = async (req, res) => {
  try {
    // 1️⃣ ObjectId validation
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid Car ID" });
    }

    // 2️⃣ Admin role check
    if (req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    // 3️⃣ Find car with populated fields, lean() returns plain JS object
    const car = await carModel.findById(req.params.id)
      .populate("listedBy", "fullName phone email")
      .populate("franchise", "fullName phone")
       // 🔥 NEW POPULATES
      .populate("state", "name")
      .populate("city", "name")
      .populate("brand", "name")
      .populate("model", "name")
      .populate("inspectionHistory")
      .populate("currentinspection")
      .lean();

    if (!car) {
      return res.status(404).json({ success: false, message: "Car listing not found" });
    }

    // 4️⃣ Ensure all optional fields exist to avoid undefined on front-end
    car.listedBy = car.listedBy || null;
    car.franchise = car.franchise || null;
    car.currentinspection = car.currentinspection || null;
    car.inspectionHistory = car.inspectionHistory || [];

    // 5️⃣ Return consistent response
    res.json({ success: true, data: car });
  } catch (err) {
    console.error("Error in getSingleCarListingAdmin:", err);
    res.status(500).json({ success: false, message: "Something went wrong. Please try again." });
  }
};

// ================= UPDATE CAR STATUS BY ADMIN =================
// export const updateCarStatusAdmin = async (req, res) => {
//   try {
//     const { status, rejectionReason } = req.body;

//     // ObjectId validation
//     if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
//       return res.status(400).json({ success: false, message: "Invalid Car ID" });
//     }

//     // Admin check
//     if (req.user.role !== "admin") {
//       return res.status(403).json({ success: false, message: "Unauthorized" });
//     }

//     // Find car
//     const car = await carModel.findById(req.params.id);
//     if (!car) return res.status(404).json({ success: false, message: "Car not found" });

//     // Update status
//  // Update status
// if (status === "approved") {
//   car.status = "approved";
//   car.approvedBy = req.user.id;
//   car.approvalDate = new Date();
// } 
// else if (status === "live") {
//   car.status = "live";
//   car.liveDate = new Date(); // optional but useful
// } 
// else if (status === "rejected") {
//   car.status = "rejected";
//   car.rejectedBy = req.user.id;
//   car.rejectionReason = rejectionReason ? rejectionReason.trim() : "No reason provided";
//   car.rejectionDate = new Date();
// } 
// else {
//   return res.status(400).json({ success: false, message: "Invalid status" });
// }

//     await car.save();

//     // 🔔 Franchise notification: admin ne listing ka status badla
//     if (car.franchise) {
//       const adminCarName = await getCarName(car);
//       const statusText = { approved: "approve kar di", live: "live kar di", rejected: "reject kar di" }[status];
//       await notifyFranchise({
//         franchiseId: car.franchise,
//         title: "Listing Update",
//         message:
//           status === "rejected"
//             ? `Admin ne ${adminCarName} ki listing reject kar di. Reason: ${car.rejectionReason}`
//             : `Admin ne ${adminCarName} ki listing ${statusText}`,
//         type: "listing",
//         link: car.isFranchiseListing ? "/franchise/my-listings" : "/franchise/listings",
//       });
//     }

//     res.json({ success: true, message: `Car ${status} successfully` });

//   } catch (err) {
//     console.error("Error in updateCarStatusAdmin:", err);
//     res.status(500).json({ success: false, message: "Something went wrong. Please try again." });
//   }
// };
//with OTP Whatsapp
// ================= UPDATE CAR STATUS BY ADMIN =================
export const updateCarStatusAdmin = async (req, res) => {
  try {
    const { status, rejectionReason } = req.body;

    // ObjectId validation
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid Car ID" });
    }

    // Admin check
    if (req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    // Find car
    const car = await carModel.findById(req.params.id);
    if (!car) return res.status(404).json({ success: false, message: "Car not found" });

    // Update status
    if (status === "approved") {
      car.status = "approved";
      car.approvedBy = req.user.id;
      car.approvalDate = new Date();
    }
    else if (status === "live") {
      car.status = "live";
      car.liveDate = new Date(); // optional but useful
    }
    else if (status === "rejected") {
      car.status = "rejected";
      car.rejectedBy = req.user.id;
      car.rejectionReason = rejectionReason ? rejectionReason.trim() : "No reason provided";
      car.rejectionDate = new Date();
    }
    else {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }

    await car.save();

    // 🔔 Franchise notification: admin ne listing ka status badla
    if (car.franchise) {
      const adminCarName = await getCarName(car);
      const statusText = { approved: "approve kar di", live: "live kar di", rejected: "reject kar di" }[status];
      await notifyFranchise({
        franchiseId: car.franchise,
        title: "Listing Update",
        message:
          status === "rejected"
            ? `Admin ne ${adminCarName} ki listing reject kar di. Reason: ${car.rejectionReason}`
            : `Admin ne ${adminCarName} ki listing ${statusText}`,
        type: "listing",
        link: car.isFranchiseListing ? "/franchise/my-listings" : "/franchise/listings",
      });
    }



    // WHATSAPP: Notify the seller with the "car_live" template (only when status is "live")
    if (status === "live") {
      try {
        if (car.sellerMobile) {
          const liveName = await getCarName(car);
          sendMessage(
            car.sellerMobile,
            "car_live",
            {
              field_1: car.sellerName || "Customer", // {{1}} Seller name
              field_2: liveName,                     // {{2}} Car name
            },
            car.listedBy ? String(car.listedBy) : null
          ).catch((e) => console.error("car_live WhatsApp error:", e.message));
        } else {
          console.warn("car_live: seller phone number not found");
        }
      } catch (e) {
        console.error("car_live WhatsApp preparation error:", e.message);
      }
    }


 //   jab aproerd ho jaay car 
     // WHATSAPP: Notify the seller with the "car_approved" template (only when status is "approved")
    // {{1}} approve ho gayi hai. Jaldi live hogi.
    if (status === "approved") {
      try {
        if (car.sellerMobile) {
          const approvedName = await getCarName(car);
          sendMessage(
            car.sellerMobile,
            "car_approved",
            {
              field_1: approvedName, // {{1}} Car name
            },
            car.listedBy ? String(car.listedBy) : null
          ).catch((e) => console.error("car_approved WhatsApp error:", e.message));
        } else {
          console.warn("car_approved: seller phone number not found");
        }
      } catch (e) {
        console.error("car_approved WhatsApp preparation error:", e.message);
      }
    }

    res.json({ success: true, message: `Car ${status} successfully` });

  } catch (err) {
    console.error("Error in updateCarStatusAdmin:", err);
    res.status(500).json({ success: false, message: "Something went wrong. Please try again." });
  }
};


// ================= OVERRIDE FRANCHISE DECISION BY ADMIN =================
export const overrideFranchiseDecision = async (req, res) => {
  try {
    // 1️⃣ Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid Car ID" });
    }

    // 2️⃣ Admin role check
    if (req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    // 3️⃣ Find car
    const car = await carModel.findById(req.params.id);
    if (!car) return res.status(404).json({ success: false, message: "Car not found" });

    // 4️⃣ Override status
    car.status = "live";
    car.liveBy = req.user.id;
    car.liveDate = new Date();

    await car.save();

    // 5️⃣ Success response
    // 🔔 Franchise notification: admin ne franchise ka decision override kiya
    if (car.franchise) {
      const ovCarName = await getCarName(car);
      await notifyFranchise({
        franchiseId: car.franchise,
        title: "Listing Update",
        message: `Admin ne ${ovCarName} ki listing live kar di (aapka decision override hua)`,
        type: "listing",
        link: car.isFranchiseListing ? "/franchise/my-listings" : "/franchise/listings",
      });
    }

    res.json({
      success: true,
      message: "Franchise decision overridden & listing is LIVE"
    });
  } catch (err) {
    console.error("Error in overrideFranchiseDecision:", err);
    res.status(500).json({ success: false, message: "Something went wrong. Please try again." });
  }
};


// ================= DELETE CAR LISTING BY ADMIN =================
export const deleteCarListingAdmin = async (req, res) => {
  try {
    // 1. Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid Car ID" });
    }

    // 2. Check Admin Role
    if (req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    // 3. Find Car
    const car = await carModel.findById(req.params.id);
    if (!car) return res.status(404).json({ success: false, message: "Car not found" });

    // 4. Delete Car
    const delCarName = await getCarName(car);
    const delFranchiseId = car.franchise;
    const delIsOwn = car.isFranchiseListing;
    await car.deleteOne(); // instance se delete

    // 🔔 Franchise notification: admin ne listing delete ki
    await notifyFranchise({
      franchiseId: delFranchiseId,
      title: "Listing Removed",
      message: `Admin ne ${delCarName} ki listing hata di`,
      type: "listing",
      link: delIsOwn ? "/franchise/my-listings" : "/franchise/listings",
    });

    // 5. Return Success
    res.json({ success: true, message: "Car listing deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Something went wrong. Please try again." });
  }
};


// ================================================================
//  getAdminDashboard  —  Advanced / Premium Version
// ================================================================
export const getAdminDashboard = async (req, res) => {
  try {
    const now        = new Date();
    const year       = now.getFullYear();
    const month      = now.getMonth() + 1;
    const lastMonth  = month === 1 ? 12 : month - 1;
    const lastYear   = month === 1 ? year - 1 : year;

    const startOfMonth     = new Date(year, month - 1, 1);
    const startOfLastMonth = new Date(lastYear, lastMonth - 1, 1);
    const endOfLastMonth   = new Date(year, month - 1, 1);

    const sevenDaysAgo = new Date(now);
    sevenDaysAgo.setDate(now.getDate() - 6);

    const trend = (current, previous) => {
      if (previous === 0) return { value: current > 0 ? "+100%" : "0%", up: current >= 0 };
      const pct = Math.round(((current - previous) / previous) * 100);
      return { value: `${pct >= 0 ? "+" : ""}${pct}%`, up: pct >= 0 };
    };

    // ── 1. BASIC COUNTS ─────────────────────────────────────────
    const [
      totalUsers, totalDealers, activeDealers,
      totalFranchises, activeFranchises, totalCars,
      totalInspectors, totalBrands, totalBanners,
      totalLeads, activePackages,
    ] = await Promise.all([
      User.countDocuments({ role: "user" }),
      User.countDocuments({ role: "dealer" }),
      User.countDocuments({ role: "dealer", isActive: true }),
Franchise.countDocuments(),
Franchise.countDocuments({ status: "active", isSuspended: { $ne: true }, isBlacklisted: { $ne: true } }),
      carModel.countDocuments(),
      User.countDocuments({ role: "inspection" }),
      Brand.countDocuments(),
      Banner.countDocuments(),
      Lead.countDocuments(),
      Package.countDocuments({ isActive: true }),
    ]);

    // ── 2. USER TREND (month-over-month) ────────────────────────
    const [curMonthUsers, lstMonthUsers] = await Promise.all([
      User.countDocuments({ role: "user", createdAt: { $gte: startOfMonth } }),
      User.countDocuments({ role: "user", createdAt: { $gte: startOfLastMonth, $lt: endOfLastMonth } }),
    ]);
    const userTrend = trend(curMonthUsers, lstMonthUsers);

    // ── 3. REVENUE ──────────────────────────────────────────────
    const [revenueAllTime, curMonthRevAgg, lstMonthRevAgg, revenueMonthlyAgg] =
      await Promise.all([
        carModel.aggregate([
          { $match: { status: "sold", soldPrice: { $gt: 0 } } },
          { $group: { _id: null, total: { $sum: "$soldPrice" } } },
        ]),
        carModel.aggregate([
          { $match: { status: "sold", soldPrice: { $gt: 0 }, soldDate: { $gte: startOfMonth } } },
          { $group: { _id: null, total: { $sum: "$soldPrice" } } },
        ]),
        carModel.aggregate([
          { $match: { status: "sold", soldPrice: { $gt: 0 }, soldDate: { $gte: startOfLastMonth, $lt: endOfLastMonth } } },
          { $group: { _id: null, total: { $sum: "$soldPrice" } } },
        ]),
        carModel.aggregate([
          { $match: { status: "sold", soldPrice: { $gt: 0 }, soldDate: { $gte: new Date(year, 0, 1) } } },
          { $group: { _id: { $month: "$soldDate" }, revenue: { $sum: "$soldPrice" }, sold: { $sum: 1 } } },
        ]),
      ]);

    const totalRevenue = revenueAllTime[0]?.total || 0;
    const curMonthRev  = curMonthRevAgg[0]?.total || 0;
    const lstMonthRev  = lstMonthRevAgg[0]?.total || 0;
    const revenueTrend = trend(curMonthRev, lstMonthRev);

    const monthlyRevenue = Array.from({ length: 12 }, (_, i) => ({
      month: new Date(0, i).toLocaleString("en", { month: "short" }),
      revenue: 0, sold: 0,
    }));
    revenueMonthlyAgg.forEach(({ _id, revenue, sold }) => {
      monthlyRevenue[_id - 1].revenue = revenue;
      monthlyRevenue[_id - 1].sold    = sold;
    });

    // ── 4. MONTHLY USERS CHART ──────────────────────────────────
    const usersByMonthAgg = await User.aggregate([
      { $match: { role: "user", createdAt: { $gte: new Date(year, 0, 1) } } },
      { $group: { _id: { $month: "$createdAt" }, count: { $sum: 1 } } },
    ]);
    const monthlyUsers = Array.from({ length: 12 }, (_, i) => ({
      month: new Date(0, i).toLocaleString("en", { month: "short" }), count: 0,
    }));
    usersByMonthAgg.forEach(({ _id, count }) => { monthlyUsers[_id - 1].count = count; });

    // ── 5. WEEKLY REGISTRATIONS (last 7 days) ───────────────────
    const weeklyAgg = await User.aggregate([
      { $match: { createdAt: { $gte: sevenDaysAgo } } },
      { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);
    const weeklyUsers = Array.from({ length: 7 }, (_, i) => {
      const d   = new Date(sevenDaysAgo);
      d.setDate(sevenDaysAgo.getDate() + i);
      const key = d.toISOString().split("T")[0];
      return {
        date:  d.toLocaleDateString("en", { weekday: "short", day: "numeric" }),
        count: weeklyAgg.find(w => w._id === key)?.count || 0,
      };
    });

    // ── 6. CAR STATUS BREAKDOWN ─────────────────────────────────
    const carStatusAgg = await carModel.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);
    const csMap = {};
    carStatusAgg.forEach(s => (csMap[s._id] = s.count));
    const carBreakdown = {
      total: totalCars,
      live:      csMap["live"] || 0,
      sold:      csMap["sold"] || 0,
      pending:   csMap["pending_verification"] || csMap["pending"] || 0,
      approved:  csMap["approved"] || 0,
      rejected:  csMap["rejected"] || 0,
    };

    // ── 6B. INVENTORY VALUE (LIVE + SOLD, ALL OVER APPLICATION) ──
const inventoryAgg = await carModel.aggregate([
  { $match: { status: { $in: ["live", "sold"] } } },
  {
    $group: {
      _id: "$status",
      count: { $sum: 1 },
      listingValue: { $sum: { $ifNull: ["$expectedPrice", 0] } },
      soldValue: { $sum: { $ifNull: ["$soldPrice", 0] } },
    },
  },
]);

const liveRow = inventoryAgg.find(r => r._id === "live");
const soldRow = inventoryAgg.find(r => r._id === "sold");

const inventory = {
  live: {
    count: liveRow?.count || 0,
    value: liveRow?.listingValue || 0,   // live cars ki expectedPrice ka sum
  },
  sold: {
    count: soldRow?.count || 0,
    value: soldRow?.soldValue || 0,      // sold cars ki soldPrice ka sum
  },
};

    // ── 7. SELLER TYPE BREAKDOWN ────────────────────────────────
    const sellerAgg = await carModel.aggregate([
      { $group: { _id: "$sellerType", count: { $sum: 1 } } },
    ]);
    const sellerBreakdown = {};
    sellerAgg.forEach(s => (sellerBreakdown[s._id || "unknown"] = s.count));




    // ── 8. PENDING APPROVALS ────────────────────────────────────
    const [pendingCars, pendingDealers, pendingFranchises] = await Promise.all([
      carModel.countDocuments({ status: "pending_verification" }),
      User.countDocuments({ role: "dealer",    isActive: false }),
      User.countDocuments({ role: "franchise", isActive: false }),
    ]);

    // ── 9. PACKAGES ─────────────────────────────────────────────
    const pkgValueAgg = await Package.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: null, total: { $sum: "$price" } } },
    ]);

    // ── 10. TOP 5 FRANCHISES ────────────────────────────────────
    const topFranchisesAgg = await carModel.aggregate([
      { $match: { franchise: { $exists: true, $ne: null } } },
      {
        $group: {
          _id:          "$franchise",
          listingCount: { $sum: 1 },
          soldCount:    { $sum: { $cond: [{ $eq: ["$status", "sold"] }, 1, 0] } },
          revenue:      { $sum: { $cond: [{ $eq: ["$status", "sold"] }, "$soldPrice", 0] } },
        },
      },
      { $sort: { listingCount: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: "franchises",   // adjust to your actual collection name
          localField: "_id",
          foreignField: "_id",
          as: "info",
        },
      },
      { $unwind: { path: "$info", preserveNullAndEmptyArrays: true } },
      {
        $project: {
          franchiseName: "$info.franchiseName",
          listingCount:  1,
          soldCount:     1,
          revenue:       1,
        },
      },
    ]);

    // ── 11. GEO DISTRIBUTION ────────────────────────────────────
    const geoAgg = await carModel.aggregate([
      { $match: { city: { $exists: true, $ne: null } } },
      { $group: { _id: "$city", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 8 },
      {
        $lookup: {
          from: "cities",
          localField: "_id",
          foreignField: "_id",
          as: "cityInfo",
        },
      },
      { $unwind: { path: "$cityInfo", preserveNullAndEmptyArrays: true } },
      { $project: { city: "$cityInfo.name", count: 1 } },
    ]);

    // ── 12. RECENT DATA ─────────────────────────────────────────
    const [recentCars, recentUsers] = await Promise.all([
      carModel
        .find()
        .sort({ createdAt: -1 })
        .limit(8)
        .populate("brand", "name")
        .populate("model", "name")
        .populate("city",  "name")
        .select("brand model status createdAt city expectedPrice soldPrice sellerType year kmDriven fuelType"),
      User
        .find()
        .sort({ createdAt: -1 })
        .limit(8)
        .select("fullName role createdAt email phone"),
    ]);

    // ── 13. LEADS SUMMARY ───────────────────────────────────────
    const leadsStatusAgg = await Lead.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);
    const leadsBreakdown = {};
    leadsStatusAgg.forEach(l => (leadsBreakdown[l._id || "unknown"] = l.count));

    // ================================================================
    //  FINAL RESPONSE
    // ================================================================
    return res.status(200).json({
      success: true,

      stats: {
        totalUsers: {
          value:   totalUsers,
          current: curMonthUsers,
          last:    lstMonthUsers,
          trend:   userTrend.value,
          trendUp: userTrend.up,
        },
        activeDealers: {
          value:   activeDealers,
          total:   totalDealers,
          trend:   "+0%",
          trendUp: true,
        },
        activeFranchises: {
          value:   activeFranchises,
          total:   totalFranchises,
          trend:   "+0%",
          trendUp: true,
        },
        totalCars: {
          value:     totalCars,
          breakdown: carBreakdown,
          trend:     "+0%",
          trendUp:   true,
        },
        totalRevenue: {
          value:        totalRevenue,
          currentMonth: curMonthRev,
          lastMonth:    lstMonthRev,
          trend:        revenueTrend.value,
          trendUp:      revenueTrend.up,
        },
        inspectors:  { value: totalInspectors },
        brands:      { value: totalBrands },
        banners:     { value: totalBanners },
        packages: {
          active:         activePackages,
          portfolioValue: pkgValueAgg[0]?.total || 0,
        },
        leads: {
          total:     totalLeads,
          breakdown: leadsBreakdown,
        },
        sellerBreakdown,
                inventory,   
      },

      charts: {
        monthlyUsers,
        monthlyRevenue,
        weeklyUsers,
        carStatusPie: Object.entries(carBreakdown)
          .filter(([k]) => k !== "total")
          .map(([status, count]) => ({ status, count })),
        geoDistribution: geoAgg,
      },

      pending: {
        cars:       pendingCars,
        dealers:    pendingDealers,
        franchises: pendingFranchises,
        total:      pendingCars + pendingDealers + pendingFranchises,
      },

      topFranchises: topFranchisesAgg,

      recent: {
        cars:  recentCars,
        users: recentUsers,
      },
    });

  } catch (error) {
    console.error("❌ Admin Dashboard Error:", error);
    return res.status(500).json({
      success: false,
      message: "Admin dashboard data fetch failed",
      error:   process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};




// Ek helper function price ko format karne ke liye
const formatPrice = (value) => {
    if (!value || value === 0) return "₹0";
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
    return `₹${(value / 100000).toFixed(1)} L`;
};

// Controllers/adminController.js



// export const getSingleFranchiseDashboard = async (req, res) => {
//     try {
//         const { franchiseId } = req.params;

//         if (!mongoose.Types.ObjectId.isValid(franchiseId)) {
//             return res.status(400).json({ success: false, message: "Invalid Franchise ID" });
//         }

//         const objectId = new mongoose.Types.ObjectId(franchiseId);

//         // 🔍 Franchise fetch (for managedCities)
//         const franchise = await Franchise.findById(objectId).select("managedCities franchiseName fullName email phone");

//         if (!franchise) {
//             return res.status(404).json({ success: false, message: "Franchise not found" });
//         }

//         // =========================================================
//         // 🚀 PARALLEL DATA FETCH
//         // =========================================================
//         const [
//             allCarsForFranchise,
//             totalDealersCount,
//             monthlyRevenueData,
//             dealerPerformance,
//             franchiseInspectors
//         ] = await Promise.all([
//             Car.find({ franchise: objectId }).select('status soldPrice listedBy make model year fuelType kmDriven registrationNumber expectedPrice'),

//             User.countDocuments({ franchiseId: objectId, role: 'dealer' }),

//             Car.aggregate([
//                 { $match: { franchise: objectId, status: "sold", soldDate: { $ne: null } } },
//                 {
//                     $group: {
//                         _id: { month: { $month: "$soldDate" }, year: { $year: "$soldDate" } },
//                         revenue: { $sum: "$soldPrice" }
//                     }
//                 },
//                 { $sort: { "_id.year": 1, "_id.month": 1 } }
//             ]),

//             User.aggregate([
//                 { $match: { role: "dealer", franchiseId: objectId } },
//                 {
//                     $lookup: {
//                         from: "cars",
//                         let: { dealerId: "$_id" },
//                         pipeline: [
//                             {
//                                 $match: {
//                                     $expr: {
//                                         $and: [
//                                             { $eq: ["$listedBy", "$$dealerId"] },
//                                             { $eq: ["$status", "sold"] }
//                                         ]
//                                     }
//                                 }
//                             },
//                             { $count: "soldCount" }
//                         ],
//                         as: "salesData"
//                     }
//                 },
//                 {
//                     $project: {
//                         _id: 1,
//                         fullName: 1,
//                         email: 1,
//                         phone: 1,
//                         createdAt: 1,
//                         carsSold: { $ifNull: [{ $arrayElemAt: ["$salesData.soldCount", 0] }, 0] }
//                     }
//                 },
//                 { $sort: { carsSold: -1 } }
//             ]),

//             User.find({ franchiseId: objectId, role: 'inspection' }).select('fullName email phone createdAt')
//         ]);

//         // =========================================================
//         // 🔥 ✅ INQUIRIES (FULL DATA WITH CAR + BUYER)
//         // =========================================================
//         const allInquiriesForFranchise = await Inquiry.find({
//             $or: [
//                 { assignedFranchise: objectId },
//                 {
//                     car: {
//                         $in: await Car.find({
//                             pincode: { $in: franchise.managedCities }
//                         }).distinct("_id")
//                     }
//                 }
//             ]
//         })
//         .populate({
//             path: "car",
//             select: "make model registrationNumber expectedPrice city pincode images status",
//             populate: {
//                 path: "city",
//                 select: "name state",
//                 populate: {
//                     path: "state",
//                     select: "name"
//                 }
//             }
//         })
//         .populate("buyer", "fullName phone email")
//         .sort({ createdAt: -1 });

//         // =========================================================
//         // 📊 CALCULATIONS
//         // =========================================================
//         const soldCars = allCarsForFranchise.filter(c => c.status === "sold");
//         const totalRevenue = soldCars.reduce((sum, c) => sum + (c.soldPrice || 0), 0);
//         const carsSold = soldCars.length;
//         const liveListings = allCarsForFranchise.filter(c => c.status === "live").length;
//         const avgSalePrice = carsSold > 0 ? totalRevenue / carsSold : 0;

//         const conversionRate = allInquiriesForFranchise.length > 0
//             ? (carsSold / allInquiriesForFranchise.length) * 100
//             : 0;

//         const listingBreakdown = allCarsForFranchise.reduce((acc, car) => {
//             const status = car.status || 'unknown';
//             acc[status] = (acc[status] || 0) + 1;
//             return acc;
//         }, {});

//         const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

//         const formattedMonthlyRevenue = monthlyRevenueData.map(item => ({
//             month: `${monthNames[item._id.month - 1]} '${String(item._id.year).slice(2)}`,
//             revenue: item.revenue
//         }));

//         // =========================================================
//         // ✅ FINAL RESPONSE
//         // =========================================================
//         const dashboardData = {
//             franchiseInfo: {
//                 franchiseName: franchise.franchiseName,
//                 fullName: franchise.fullName,
//                 email: franchise.email,
//                 phone: franchise.phone
//             },

//             kpiCards: {
//                 totalRevenue: Math.round(totalRevenue),
//                 carsSold,
//                 liveListings,
//                 totalDealers: totalDealersCount,
//                 totalInspectors: franchiseInspectors.length,
//                 totalInquiries: allInquiriesForFranchise.length,
//                 conversionRate: parseFloat(conversionRate.toFixed(2)),
//                 avgSalePrice: Math.round(avgSalePrice)
//             },

//             listingBreakdown: {
//                 pending: listingBreakdown['pending_verification'] || 0,
//                 approved: listingBreakdown['approved'] || 0,
//                 live: listingBreakdown['live'] || 0,
//                 sold: listingBreakdown['sold'] || 0,
//                 rejected: listingBreakdown['rejected'] || 0,
//                 total: allCarsForFranchise.length
//             },

//             detailedReports: {
//                 monthlyRevenue: formattedMonthlyRevenue,
//                 recentListings: allCarsForFranchise
//                     .filter(c => c.status !== 'sold' && c.status !== 'rejected')
//                     .slice(0, 5),
//                 dealerPerformance,
//                 inspectors: franchiseInspectors,

//                 // 🔥 👇 YE SABSE IMPORTANT ADD HAI
//                 inquiries: allInquiriesForFranchise
//             }
//         };

//         res.status(200).json({
//             success: true,
//             data: dashboardData
//         });

//     } catch (error) {
//         console.error("Admin: Error fetching franchise dashboard:", error);
//         res.status(500).json({
//             success: false,
//             message: "Server error",
//             error: error.message
//         });
//     }
// };

export const getSingleFranchiseDashboard = async (req, res) => {
    try {
        const { franchiseId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(franchiseId)) {
            return res.status(400).json({ success: false, message: "Invalid Franchise ID" });
        }

        const objectId = new mongoose.Types.ObjectId(franchiseId);

        // 🔍 Franchise fetch
        const franchise = await Franchise.findById(objectId)
            .select("managedCities franchiseName fullName email phone");

        if (!franchise) {
            return res.status(404).json({ success: false, message: "Franchise not found" });
        }

        // =========================================================
        // 🚀 PARALLEL DATA FETCH
        // =========================================================
        const [
            allCarsForFranchise,
            totalDealersCount,
            monthlyRevenueData,
            dealerPerformance,
            franchiseInspectors,
            areaListingValue        
        ] = await Promise.all([

            // ✅ 🔥 SAME LOGIC AS getFranchiseListings
            carModel.find({ franchise: objectId })
                .populate("state", "name")
                .populate("city", "name")
                   .populate("model", "name")   // ✅ ADD THIS LINE
                   .populate("brand", "name")   // ✅ ADD THIS LINE
               .select("brand model year expectedPrice kmDriven status createdAt soldPrice registrationNumber")
                .sort({ createdAt: -1 }),

            User.countDocuments({ franchiseId: objectId, role: 'dealer' }),

            Car.aggregate([
                { $match: { franchise: objectId, status: "sold", soldDate: { $ne: null } } },
                {
                    $group: {
                        _id: { month: { $month: "$soldDate" }, year: { $year: "$soldDate" } },
                        revenue: { $sum: "$soldPrice" }
                    }
                },
                { $sort: { "_id.year": 1, "_id.month": 1 } }
            ]),

            User.aggregate([
                { $match: { role: "dealer", franchiseId: objectId } },
                {
                    $lookup: {
                        from: "cars",
                        let: { dealerId: "$_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ["$listedBy", "$$dealerId"] },
                                            { $eq: ["$status", "sold"] }
                                        ]
                                    }
                                }
                            },
                            { $count: "soldCount" }
                        ],
                        as: "salesData"
                    }
                },
                {
                    $project: {
                        _id: 1,
                        fullName: 1,
                        email: 1,
                        phone: 1,
                        createdAt: 1,
                        carsSold: { $ifNull: [{ $arrayElemAt: ["$salesData.soldCount", 0] }, 0] }
                    }
                },
                { $sort: { carsSold: -1 } }
            ]),

            User.find({ franchiseId: objectId, role: 'inspection' })
                .select('fullName email phone createdAt'),


  // 👈 NEW: Franchise ke area ki saari cars ki total value
            Car.aggregate([
                {
                    $match: {
                        city: { $in: franchise.managedCities.map(id => new mongoose.Types.ObjectId(id)) },
                        status: { $in: ["live", "approved"] }
                    }
                },
                {
                    $group: {
                        _id: null,
                        totalValue: { $sum: "$expectedPrice" },
                        totalListings: { $sum: 1 }
                    }
                }
            ])
        ]);


        // =========================================================
        // 🔥 INQUIRIES
        // =========================================================
        const allInquiriesForFranchise = await Inquiry.find({
            $or: [
                { assignedFranchise: objectId },
                {
                   car: { $in: await Car.find({ city: { $in: franchise.managedCities } }).distinct("_id") }
                }
            ]
        })
      .populate({
    path: "car",
    select: "brand model registrationNumber expectedPrice city pincode images status",
    populate: [
        {
            path: "city",
            select: "name state",
            populate: {
                path: "state",
                select: "name"
            }
        },
        {
            path: "model",
            select: "name"
        },
        {
            path: "brand",
            select: "name"
        }
    ]
})
        .populate("buyer", "fullName phone email")
        .sort({ createdAt: -1 });

        // =========================================================
        // 📊 CALCULATIONS
        // =========================================================
        const soldCars = allCarsForFranchise.filter(c => c.status === "sold");
        const totalRevenue = soldCars.reduce((sum, c) => sum + (c.soldPrice || 0), 0);
        const carsSold = soldCars.length;
        const liveListings = allCarsForFranchise.filter(c => c.status === "live").length;
        const avgSalePrice = carsSold > 0 ? totalRevenue / carsSold : 0;

const areaTotalValue = areaListingValue[0]?.totalValue || 0;
const areaTotalListings = areaListingValue[0]?.totalListings || 0;

        const conversionRate = allInquiriesForFranchise.length > 0
            ? (carsSold / allInquiriesForFranchise.length) * 100
            : 0;

        const listingBreakdown = allCarsForFranchise.reduce((acc, car) => {
            const status = car.status || 'unknown';
            acc[status] = (acc[status] || 0) + 1;
            return acc;
        }, {});

        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

        const formattedMonthlyRevenue = monthlyRevenueData.map(item => ({
            month: `${monthNames[item._id.month - 1]} '${String(item._id.year).slice(2)}`,
            revenue: item.revenue
        }));

        // =========================================================
        // ✅ FINAL RESPONSE
        // =========================================================
        const dashboardData = {
            franchiseInfo: {
                franchiseName: franchise.franchiseName,
                fullName: franchise.fullName,
                email: franchise.email,
                phone: franchise.phone
            },

            kpiCards: {
                totalRevenue: Math.round(totalRevenue),
                carsSold,
                liveListings,
                totalDealers: totalDealersCount,
                totalInspectors: franchiseInspectors.length,
                totalInquiries: allInquiriesForFranchise.length,
                conversionRate: parseFloat(conversionRate.toFixed(2)),
                avgSalePrice: Math.round(avgSalePrice),

                areaTotalListingValue: Math.round(areaTotalValue),   // 👈 naya
                areaTotalListings                                    
            },

            listingBreakdown: {
                pending: listingBreakdown['pending_verification'] || 0,
                approved: listingBreakdown['approved'] || 0,
                live: listingBreakdown['live'] || 0,
                sold: listingBreakdown['sold'] || 0,
                rejected: listingBreakdown['rejected'] || 0,
                total: allCarsForFranchise.length
            },

            detailedReports: {
                monthlyRevenue: formattedMonthlyRevenue,

                // ✅ FIXED LISTINGS (NO WRONG FILTER)
                recentListings: allCarsForFranchise.slice(0, 5),

                // 🔥 FULL LIST (same as listing API)
                allListings: allCarsForFranchise,

                dealerPerformance,
                inspectors: franchiseInspectors,
                inquiries: allInquiriesForFranchise
            }
        };

        res.status(200).json({
            success: true,
            data: dashboardData
        });

    } catch (error) {
        console.error("Admin: Error fetching franchise dashboard:", error);
        res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
};



// ================= GET ADMIN REPORTS WITH FILTERS =================

// adminReportsController.js
// Route: GET /api/admin/reports
// Query: dateFrom, dateTo, franchiseId, cityId, status, groupBy

// ─────────────────────────────────────────────────────────
// ✅ FIX: monthNames defined at MODULE level (was missing before)
// ─────────────────────────────────────────────────────────
const MONTH_NAMES = [
  "Jan","Feb","Mar","Apr","May","Jun",
  "Jul","Aug","Sep","Oct","Nov","Dec"
];

// ── Date helpers ──────────────────────────────────────────
const startOfDay = (d) => {
  const date = new Date(d);
  date.setHours(0, 0, 0, 0);
  return date;
};
const endOfDay = (d) => {
  const date = new Date(d);
  date.setHours(23, 59, 59, 999);
  return date;
};

// ─────────────────────────────────────────────────────────
// ✅ MongoDB $arrayElemAt helper for month name in aggregation
// Uses the MONTH_NAMES array inline in pipeline (avoids JS variable in $project)
// ─────────────────────────────────────────────────────────

const monthLabelExpr = (monthField) => ({
  $arrayElemAt: [
    [
      "", "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ],
    monthField
  ]
});
// ─────────────────────────────────────────────────────────
// MAIN CONTROLLER
// ─────────────────────────────────────────────────────────
export const getAdminReports = async (req, res) => {
  try {
    const {
      dateFrom,
      dateTo,
      franchiseId,
      cityId,
      status,
      groupBy = "month",  // "day" | "month"
    } = req.query;

    // ── Build date filter ────────────────────────────────
    const dateFilter = {};
    if (dateFrom) dateFilter.$gte = startOfDay(dateFrom);
    if (dateTo)   dateFilter.$lte = endOfDay(dateTo);
    const hasDateFilter = Object.keys(dateFilter).length > 0;

    // ── Base car filter ──────────────────────────────────
    const carFilter = {};
    if (hasDateFilter)                       carFilter.createdAt = { ...dateFilter };
    if (franchiseId && mongoose.Types.ObjectId.isValid(franchiseId))
                                             carFilter.franchise  = new mongoose.Types.ObjectId(franchiseId);
    if (cityId      && mongoose.Types.ObjectId.isValid(cityId))
                                             carFilter.city       = new mongoose.Types.ObjectId(cityId);
    if (status && status !== "all")          carFilter.status     = status;

    // ── Sold car filter ──────────────────────────────────
    const soldFilter = {
      ...carFilter,
      status:    "sold",
      soldPrice: { $ne: null },
    };
    // For revenue trend use soldDate range, not createdAt
    if (hasDateFilter) {
      delete soldFilter.createdAt;
      soldFilter.soldDate = { ...dateFilter };
    }

    // ── User / inquiry date filter ────────────────────────
    const userDateFilter    = hasDateFilter ? { createdAt: { ...dateFilter } } : {};
    const inquiryDateFilter = hasDateFilter ? { createdAt: { ...dateFilter } } : {};

    // ── Revenue trend group stage ────────────────────────
    const revenueTrendGroupId = groupBy === "day"
      ? { day: { $dayOfMonth: "$soldDate" }, month: { $month: "$soldDate" }, year: { $year: "$soldDate" } }
      : { month: { $month: "$soldDate" }, year: { $year: "$soldDate" } };

    const revenueTrendLabel = groupBy === "day"
      ? {
          $concat: [
            { $toString: "$_id.day" }, " ",
            monthLabelExpr("$_id.month"),
          ],
        }
      : {
          $concat: [
            monthLabelExpr("$_id.month"),
            " '",
            { $substr: [{ $toString: "$_id.year" }, 2, 2] },
          ],
        };

    // ── Listings trend label ─────────────────────────────
    const listingsTrendLabel = {
      $concat: [
        monthLabelExpr("$_id.month"),
        " '",
        { $substr: [{ $toString: "$_id.year" }, 2, 2] },
      ],
    };

    // ============================================================
    // 🚀 PARALLEL FETCH — all queries at once
    // ============================================================
    const [
      totalCars,
      totalUsers,
      totalDealers,
      totalFranchises,
      totalInquiries,
      totalPackages,

      statusBreakdown,
      revenueAgg,
      revenueTrend,
      userGrowthTrend,
      listingsTrend,

      topFranchisesByRevenue,
      topFranchisesByListings,

      inquiryBreakdown,
      inquiryTrend,

      recentCars,
      recentUsers,
      recentInquiries,

      fuelBreakdown,
      transmissionBreakdown,
      brandBreakdown,

      activeFranchises,
      pendingCars,
      pendingDealers,
      pendingFranchises,
    ] = await Promise.all([

      // ── KPI counts ─────────────────────────────────────
      Car.countDocuments(carFilter),
      User.countDocuments({ role: "user",   ...userDateFilter }),
      User.countDocuments({ role: "dealer", ...userDateFilter }),
      Franchise.countDocuments(hasDateFilter ? { createdAt: { ...dateFilter } } : {}),
      Inquiry.countDocuments(inquiryDateFilter),
      Package.countDocuments({ isActive: true }),

      // ── Car status breakdown ────────────────────────────
      Car.aggregate([
        { $match: carFilter },
        { $group: { _id: "$status", count: { $sum: 1 } } },
      ]),

      // ── Revenue totals ──────────────────────────────────
      Car.aggregate([
        { $match: soldFilter },
        {
          $group: {
            _id: null,
            total:    { $sum: "$soldPrice" },
            avgPrice: { $avg: "$soldPrice" },
            count:    { $sum: 1 },
          },
        },
      ]),

      // ── Revenue trend ───────────────────────────────────
      Car.aggregate([
        { $match: soldFilter },
        {
          $group: {
            _id:     revenueTrendGroupId,
            revenue: { $sum: "$soldPrice" },
            count:   { $sum: 1 },
          },
        },
        { $sort: { "_id.year": 1, "_id.month": 1, "_id.day": 1 } },
        {
          $project: {
            label:   revenueTrendLabel,
            revenue: 1,
            count:   1,
          },
        },
      ]),

      // ── User growth trend ───────────────────────────────
      User.aggregate([
        { $match: { role: { $in: ["user", "dealer"] }, ...userDateFilter } },
        {
          $group: {
            _id: {
              month: { $month: "$createdAt" },
              year:  { $year:  "$createdAt" },
              role:  "$role",
            },
            count: { $sum: 1 },
          },
        },
        { $sort: { "_id.year": 1, "_id.month": 1 } },
        {
          $project: {
            label: listingsTrendLabel,
            count: 1,
            role:  "$_id.role",
          },
        },
      ]),

      // ── Listings trend ──────────────────────────────────
      Car.aggregate([
        { $match: carFilter },
        {
          $group: {
            _id: {
              month: { $month: "$createdAt" },
              year:  { $year:  "$createdAt" },
            },
            count: { $sum: 1 },
          },
        },
        { $sort: { "_id.year": 1, "_id.month": 1 } },
        {
          $project: {
            label: listingsTrendLabel,
            count: 1,
          },
        },
      ]),

      // ── Top 10 franchises by revenue ────────────────────
      Car.aggregate([
        { $match: { status: "sold", soldPrice: { $ne: null } } },
        {
          $group: {
            _id:          "$franchise",
            totalRevenue: { $sum: "$soldPrice" },
            carsSold:     { $sum: 1 },
          },
        },
        { $sort: { totalRevenue: -1 } },
        { $limit: 10 },
        {
          $lookup: {
            from:         "franchises",
            localField:   "_id",
            foreignField: "_id",
            as:           "franchiseInfo",
          },
        },
        { $unwind: { path: "$franchiseInfo", preserveNullAndEmptyArrays: true } },
        {
          $project: {
            franchiseName: {
              $ifNull: ["$franchiseInfo.franchiseName", "Direct / Unknown"],
            },
            totalRevenue: 1,
            carsSold:     1,
          },
        },
      ]),

      // ── Top 10 franchises by listings ───────────────────
      Car.aggregate([
        { $match: carFilter },
        {
          $group: {
            _id:           "$franchise",
            totalListings: { $sum: 1 },
          },
        },
        { $sort: { totalListings: -1 } },
        { $limit: 10 },
        {
          $lookup: {
            from:         "franchises",
            localField:   "_id",
            foreignField: "_id",
            as:           "franchiseInfo",
          },
        },
        { $unwind: { path: "$franchiseInfo", preserveNullAndEmptyArrays: true } },
        {
          $project: {
            franchiseName: {
              $ifNull: ["$franchiseInfo.franchiseName", "Direct / Unknown"],
            },
            totalListings: 1,
          },
        },
      ]),

      // ── Inquiry status breakdown ─────────────────────────
      Inquiry.aggregate([
        { $match: inquiryDateFilter },
        { $group: { _id: "$status", count: { $sum: 1 } } },
      ]),

      // ── Inquiry trend ────────────────────────────────────
      Inquiry.aggregate([
        { $match: inquiryDateFilter },
        {
          $group: {
            _id: {
              month: { $month: "$createdAt" },
              year:  { $year:  "$createdAt" },
            },
            count: { $sum: 1 },
          },
        },
        { $sort: { "_id.year": 1, "_id.month": 1 } },
        {
          $project: {
            label: listingsTrendLabel,
            count: 1,
          },
        },
      ]),

      // ── Recent cars ──────────────────────────────────────
      Car.find(carFilter)
        .sort({ createdAt: -1 })
        .limit(8)
        .populate("brand",     "name")
        .populate("model",     "name")
        .populate("city",      "name")
        .populate("franchise", "franchiseName fullName")
        .select("brand model year status expectedPrice soldPrice createdAt city franchise sellerName"),

      // ── Recent users ─────────────────────────────────────
      User.find({ role: { $in: ["user", "dealer"] }, ...userDateFilter })
        .sort({ createdAt: -1 })
        .limit(6)
        .select("fullName email phone role createdAt isActive"),

      // ── Recent inquiries ─────────────────────────────────
      Inquiry.find(inquiryDateFilter)
        .sort({ createdAt: -1 })
        .limit(6)
        .populate({
          path:     "car",
          select:   "brand model expectedPrice",
          populate: [
            { path: "brand", select: "name" },
            { path: "model", select: "name" },
          ],
        })
        .populate("buyer", "fullName phone")
        .select("buyerName buyerPhone status createdAt car buyer"),

      // ── Fuel type breakdown ──────────────────────────────
      Car.aggregate([
        { $match: carFilter },
        {
          $group: {
            _id:   "$fuelType",
            count: { $sum: 1 },
          },
        },
        { $sort: { count: -1 } },
      ]),

      // ── Transmission breakdown ───────────────────────────
      Car.aggregate([
        { $match: carFilter },
        {
          $group: {
            _id:   "$transmission",
            count: { $sum: 1 },
          },
        },
        { $sort: { count: -1 } },
      ]),

      // ── Brand popularity ─────────────────────────────────
      // ✅ Car schema uses brand as ObjectId ref "Brand"
      Car.aggregate([
        { $match: carFilter },
        {
          $group: {
            _id:   "$brand",
            count: { $sum: 1 },
          },
        },
        { $sort: { count: -1 } },
        { $limit: 8 },
        {
          $lookup: {
            from:         "brands",        // MongoDB collection name (lowercase plural)
            localField:   "_id",
            foreignField: "_id",
            as:           "brandInfo",
          },
        },
        { $unwind: { path: "$brandInfo", preserveNullAndEmptyArrays: true } },
        {
          $project: {
            name:  { $ifNull: ["$brandInfo.name", "Unknown"] },
            count: 1,
          },
        },
      ]),

      // ── Active / pending franchises ──────────────────────
      // ✅ Franchise model uses status field ("active"/"inactive")
      Franchise.countDocuments({ status: "active" }),
      Car.countDocuments({ status: "pending_verification" }),
      // ✅ User model: isActive field for dealers
      User.countDocuments({ role: "dealer", isActive: false }),
      // ✅ Franchise model: status "inactive"
      Franchise.countDocuments({ status: "inactive" }),
    ]);

    // ============================================================
    // 📊 POST-PROCESSING
    // ============================================================
    const revenueData   = revenueAgg[0] || { total: 0, avgPrice: 0, count: 0 };
    const totalRevenue  = revenueData.total  || 0;
    const avgSalePrice  = revenueData.avgPrice || 0;
    const totalCarsSold = revenueData.count  || 0;

    // Status map
    const statusMap = statusBreakdown.reduce((acc, s) => {
      if (s._id) acc[s._id] = s.count;
      return acc;
    }, {});

    // Inquiry map
    const inquiryMap = inquiryBreakdown.reduce((acc, i) => {
      if (i._id) acc[i._id] = i.count;
      return acc;
    }, {});

    // Conversion rate
    const conversionRate = totalInquiries > 0
      ? parseFloat(((totalCarsSold / totalInquiries) * 100).toFixed(2))
      : 0;

    // ============================================================
    // ✅ RESPONSE
    // ============================================================
    return res.status(200).json({
      success: true,
      appliedFilters: { dateFrom, dateTo, franchiseId, cityId, status, groupBy },

      kpi: {
        totalRevenue:    Math.round(totalRevenue),
        avgSalePrice:    Math.round(avgSalePrice),
        totalCarsSold,
        totalCars,
        totalUsers,
        totalDealers,
        totalFranchises,
        activeFranchises,
        totalInquiries,
        conversionRate,
        totalPackages,
        pendingApprovals: {
          cars:       pendingCars,
          dealers:    pendingDealers,
          franchises: pendingFranchises,
          total:      pendingCars + pendingDealers + pendingFranchises,
        },
      },

      listingBreakdown: {
        pending_verification: statusMap["pending_verification"] || 0,
        approved:             statusMap["approved"]             || 0,
        live:                 statusMap["live"]                 || 0,
        sold:                 statusMap["sold"]                 || 0,
        rejected:             statusMap["rejected"]             || 0,
        total:                totalCars,
      },

      inquiryBreakdown: {
        pending:   inquiryMap["pending"]   || 0,
        contacted: inquiryMap["contacted"] || 0,
        closed:    inquiryMap["closed"]    || 0,
        converted: inquiryMap["converted"] || 0,
        total:     totalInquiries,
      },

      charts: {
        revenueTrend,         // [{label, revenue, count}]
        listingsTrend,        // [{label, count}]
        inquiryTrend,         // [{label, count}]
        userGrowthTrend,      // [{label, count, role}]
        fuelBreakdown:        fuelBreakdown.map(f => ({ name: f._id || "Unknown", value: f.count })),
        transmissionBreakdown:transmissionBreakdown.map(t => ({ name: t._id || "Unknown", value: t.count })),
        brandBreakdown:       brandBreakdown.map(b => ({ name: b.name, value: b.count })),
        topFranchisesByRevenue,
        topFranchisesByListings,
      },

      recent: {
        cars:      recentCars,
        users:     recentUsers,
        inquiries: recentInquiries,
      },
    });

  } catch (error) {
    console.error("Admin Reports Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to generate admin reports",
      error: error.message,
    });
  }
};


export const adminMarkCarAsSold = async (req, res, next) => {
  try {
    const {
      carId, soldPrice, soldTo, buyerName, buyerContact,
      buyerIdProofType, paymentMethod, paymentReference, remarks,
    } = req.body;

    if (!carId || !soldPrice || !buyerName || !buyerContact || !buyerIdProofType || !paymentMethod) {
      return res.status(400).json({ success: false, message: "carId, soldPrice, buyerName, buyerContact, buyerIdProofType, and paymentMethod are required" });
    }
    if (!mongoose.Types.ObjectId.isValid(carId)) {
      return res.status(400).json({ success: false, message: "Invalid car ID" });
    }
    if (Number(soldPrice) <= 0) {
      return res.status(400).json({ success: false, message: "soldPrice must be greater than 0" });
    }

    const VALID_ID_PROOFS = ["Aadhaar", "Driving Licence", "Passport", "Voter ID", "PAN Card"];
    if (!VALID_ID_PROOFS.includes(buyerIdProofType)) {
      return res.status(400).json({ success: false, message: `buyerIdProofType must be one of: ${VALID_ID_PROOFS.join(", ")}` });
    }

    const VALID_PAYMENT_METHODS = ["Cash", "Finance/Loan", "Walk-in Deal", "Bank Transfer", "UPI", "Cheque", "DD (Demand Draft)"];
    if (!VALID_PAYMENT_METHODS.includes(paymentMethod)) {
      return res.status(400).json({ success: false, message: `paymentMethod must be one of: ${VALID_PAYMENT_METHODS.join(", ")}` });
    }

    if (!/^[6-9]\d{9}$/.test(buyerContact)) {
      return res.status(400).json({ success: false, message: "Invalid buyer contact number" });
    }

    const car = await carModel.findById(carId);
    if (!car) return res.status(404).json({ success: false, message: "Car not found" });
    if (car.status !== "live") {
      return res.status(400).json({ success: false, message: `Only LIVE cars can be marked as sold. Current status: ${car.status}` });
    }

    if (soldTo) {
      const buyerExists = await User.exists({ _id: soldTo });
      if (!buyerExists) return res.status(404).json({ success: false, message: "Buyer user not found" });
    }

    let buyerIdProofImageUrl = null;
    if (req.file) {
      buyerIdProofImageUrl = await uploadFileToSpaces(req.file, "buyer-id-proofs");
    }

    const soldAt = new Date();
    car.status    = "sold";
    car.soldPrice = Number(soldPrice);
    car.soldTo    = soldTo || null;
    car.soldBy    = req.user.userId || req.user._id;
    car.soldDate  = soldAt;
    car.buyerDetails = {
      name: buyerName,
      contact: buyerContact,
      idProofType: buyerIdProofType,
      idProofImage: buyerIdProofImageUrl,
    };
    car.paymentDetails = { method: paymentMethod, reference: paymentReference || null };
    if (remarks) car.soldRemarks = remarks;

    await car.save();

    // WhatsApp (franchise jaisa hi)
    try {
      const [brandDoc, modelDoc] = await Promise.all([
        Brand.findById(car.brand).select("name").lean(),
        CarModel.findById(car.model).select("name").lean(),
      ]);
      const soldCarName = [car.year, brandDoc?.name, modelDoc?.name, car.variant].filter(Boolean).join(" ") || "Car";
      const priceText = String(Number(soldPrice));

      sendMessage(buyerContact, "deal_closed_buyer", {
        field_1: String(buyerName).replace(/\s+/g, " ").trim(),
        field_2: soldCarName,
        field_3: priceText,
      }, soldTo ? String(soldTo) : null)
        .catch((e) => console.error("deal_closed_buyer WhatsApp error:", e.message));

      if (car.sellerMobile) {
        sendMessage(car.sellerMobile, "deal_closed_seller", {
          field_1: soldCarName,
          field_2: priceText,
        }, car.listedBy ? String(car.listedBy) : null)
          .catch((e) => console.error("deal_closed_seller WhatsApp error:", e.message));
      }
    } catch (e) {
      console.error("deal_closed WhatsApp preparation error:", e.message);
    }

    return res.status(200).json({
      success: true,
      message: "Car successfully marked as SOLD 🎉",
      data: {
        carId: car._id,
        soldPrice: Number(soldPrice),
        soldDate: soldAt,
        buyer: { name: buyerName, contact: buyerContact, idProofType: buyerIdProofType, idProofImage: buyerIdProofImageUrl },
        paymentMethod,
        soldBy: car.soldBy,
      },
    });
  } catch (err) {
    next(err);
  }
};