


// import User from "../Models/user.model.js";
// import WalletTransaction from "../Models/walletTransaction.model.js";
// import Lead from "../Models/lead.model.js";
// import { uploadFileToSpaces, deleteFileFromSpaces } from "../Services/s3Service.js";
// import { ApiError } from "../Utils/apiError.js";
// import mongoose from "mongoose";
// import Razorpay from "razorpay";
// import crypto from "crypto";
// import Referral from "../Models/Referral.js";
// import Franchise from "../Models/franchise.model.js";
// import Coupon from "../Models/coupon.model.js"; 

// // Notification model — agar nahi hai toh neeche schema bhi diya hai
// // import Notification from "../Models/notification.model.js";

// // ============================================================
// // Razorpay Instance
// // ============================================================
// const razorpayInstance = new Razorpay({
//   key_id: process.env.RAZORPAY_KEY_ID,
//   key_secret: process.env.RAZORPAY_SECRET,
// });

// // ============================================================
// // 1. AUTH — LOGIN
// // ============================================================
// export const loginDealer = async (req, res, next) => {
//   try {
//     const { email, password } = req.body;

//     if (!email || !password) {
//       throw new ApiError(400, "Email and password are required");
//     }

//     const dealer = await User.findOne({ email }).select("+password");

//     if (!dealer || dealer.role !== "dealer") {
//       throw new ApiError(401, "Invalid credentials");
//     }

//     if (!dealer.isActive) {
//       throw new ApiError(403, "Your account has been blocked. Contact support.");
//     }

//     const match = await dealer.comparePassword(password);
//     if (!match) throw new ApiError(401, "Invalid credentials");

//     const token = dealer.getSignedJwtToken({
//       franchiseId: dealer.franchiseId,
//       dealerId: dealer._id,
//     });

//     const dealerData = dealer.toObject();
//     delete dealerData.password;

//     return res.status(200).json({
//       success: true,
//       message: "Login successful",
//       token,
//       dealer: dealerData,
//     });
//   } catch (err) {
//     next(err);
//   }
// };

// // ============================================================
// // 2. PROFILE — GET
// // ============================================================
// export const getDealerProfile = async (req, res, next) => {
//   try {
//     const dealer = await User.findById(req.user.id)
//       .select("-password")
//       .populate("city", "name")
//       .populate("state", "name")
//       .populate("country", "name")
//       .populate("franchiseId", "name");

//     if (!dealer) throw new ApiError(404, "Dealer not found");

//     return res.status(200).json({
//       success: true,
//       data: dealer,
//     });
//   } catch (err) {
//     next(err);
//   }
// };

// // ============================================================
// // 3. PROFILE — UPDATE
// // ============================================================
// // export const updateDealerProfile = async (req, res, next) => {
// //   try {
// //     const allowedFields = ["fullName", "phone", "pincode"];
// //     const updateData = {};

// //     allowedFields.forEach((field) => {
// //       if (req.body[field] !== undefined && req.body[field] !== "") {
// //         updateData[field] = req.body[field];
// //       }
// //     });

// //     const dealer = await User.findByIdAndUpdate(req.user.id, updateData, {
// //       new: true,
// //       runValidators: true,
// //     }).select("-password");

// //     if (!dealer) throw new ApiError(404, "Dealer not found");

// //     return res.status(200).json({
// //       success: true,
// //       message: "Profile updated successfully",
// //       data: dealer,
// //     });
// //   } catch (err) {
// //     next(err);
// //   }
// // };
// export const updateDealerProfile = async (req, res, next) => {
//   try {
//     const allowedFields = [
//       "fullName", "phone", "pincode", "firmName", "shopName", 
//       "gst", "pan", "experience", "specialization", "businessType",
//       "address", "serviceAreas", "accountHolder", "bankName", 
//       "accountNumber", "ifsc", "branch", "accountType"
//     ];

//     const updateData = {};
//     allowedFields.forEach((field) => {
//       if (req.body[field] !== undefined) {
//         updateData[field] = req.body[field];
//       }
//     });

//     const dealer = await User.findByIdAndUpdate(req.user.id, updateData, {
//       new: true,
//       runValidators: true,
//     }).select("-password");

//     if (!dealer) throw new ApiError(404, "Dealer not found");

//     return res.status(200).json({
//       success: true,
//       message: "Profile updated successfully",
//       data: dealer,
//     });
//   } catch (err) {
//     next(err);
//   }
// };

// // ============================================================
// // 4. PROFILE — CHANGE PASSWORD
// // ============================================================
// export const changePassword = async (req, res, next) => {
//   try {
//     const { oldPassword, newPassword } = req.body;

//     if (!oldPassword || !newPassword) {
//       throw new ApiError(400, "Old and new password are required");
//     }

//     if (newPassword.length < 8) {
//       throw new ApiError(400, "New password must be at least 8 characters");
//     }

//     const dealer = await User.findById(req.user.id).select("+password");
//     if (!dealer) throw new ApiError(404, "Dealer not found");

//     const match = await dealer.comparePassword(oldPassword);
//     if (!match) throw new ApiError(400, "Old password is incorrect");

//     dealer.password = newPassword; // pre-save hook will hash it
//     await dealer.save();

//     return res.status(200).json({
//       success: true,
//       message: "Password changed successfully",
//     });
//   } catch (err) {
//     next(err);
//   }
// };

// // ============================================================
// // 5. PROFILE — UPLOAD LOGO
// // ============================================================
// export const uploadProfileLogo = async (req, res, next) => {
//   let imageUrl = null;
//   try {
//     if (!req.file) throw new ApiError(400, "No image file provided");

//     const dealer = await User.findById(req.user.id);
//     if (!dealer) throw new ApiError(404, "Dealer not found");

//     // Delete old image
//     if (dealer.profileImage) {
//       await deleteFileFromSpaces(dealer.profileImage);
//     }

//     imageUrl = await uploadFileToSpaces(req.file, "dealer-logos");

//     dealer.profileImage = imageUrl;
//     await dealer.save();

//     return res.status(200).json({
//       success: true,
//       message: "Logo uploaded successfully",
//       url: imageUrl,
//     });
//   } catch (err) {
//     if (imageUrl) await deleteFileFromSpaces(imageUrl);
//     next(err);
//   }
// };

// // ============================================================
// // 6. DASHBOARD — STATS
// // ============================================================
// export const getDashboardStats = async (req, res, next) => {
//   try {
//     const dealerId = new mongoose.Types.ObjectId(req.user.id);

//     // Wallet balance
//     const dealer = await User.findById(req.user.id).select("walletBalance");

//     // Total leads purchased (unique leads where this dealer is in purchasedBy)
//     const totalLeadsPurchased = await Lead.countDocuments({
//       "purchasedBy.dealerId": dealerId,
//     });

//     // Leads with dealStatus tracking — from Lead purchasedBy entries
//     // We track "deal closed" via a separate DealStatus field on the purchase record
//     // Using DealStatus model if exists, else count from Lead notes (basic approach)
//     // Since no separate DealStatus model, we use Lead.purchasedBy count for now
//     const availableLeads = await Lead.countDocuments({
//       status: "available",
//       isActive: true,
//       "purchasedBy.dealerId": { $ne: dealerId },
//     });

//     // Monthly spend
//     const startOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
//     const monthlySpendResult = await WalletTransaction.aggregate([
//       {
//         $match: {
//           dealer: dealerId,
//           type: "debit",
//           createdAt: { $gte: startOfMonth },
//         },
//       },
//       { $group: { _id: null, total: { $sum: "$amount" } } },
//     ]);

//     const monthlySpend = monthlySpendResult[0]?.total || 0;

//     return res.status(200).json({
//       success: true,
//       data: {
//         walletBalance: dealer.walletBalance || 0,
//         totalLeadsPurchased,
//         availableLeads,
//         monthlySpend,
//         dealsClosed: 0,       // Extend when DealStatus model added
//         conversionRate: 0,    // Extend when DealStatus model added
//       },
//     });
//   } catch (err) {
//     next(err);
//   }
// };

// // ============================================================
// // 7. DASHBOARD — RECENT ACTIVITY
// // ============================================================
// export const getRecentActivity = async (req, res, next) => {
//   try {
//     const dealerId = new mongoose.Types.ObjectId(req.user.id);

//     // Recent wallet transactions
//     const recentTransactions = await WalletTransaction.find({ dealer: dealerId })
//       .sort({ createdAt: -1 })
//       .limit(5)
//       .lean();

//     // Recently purchased leads
//     const recentLeads = await Lead.find({ "purchasedBy.dealerId": dealerId })
//       .sort({ "purchasedBy.purchaseDate": -1 })
//       .limit(5)
//       .select("title name city price purchasedBy createdAt")
//       .lean();

//     return res.status(200).json({
//       success: true,
//       data: {
//         recentTransactions,
//         recentLeads,
//       },
//     });
//   } catch (err) {
//     next(err);
//   }
// };

// // ============================================================
// // 8. DASHBOARD — CHART DATA
// // ============================================================
// export const getDashboardChartData = async (req, res, next) => {
//   try {
//     const dealerId = new mongoose.Types.ObjectId(req.user.id);
//     const { range = "monthly" } = req.query;

//     let groupBy, dateFrom;

//     const now = new Date();

//     if (range === "weekly") {
//       dateFrom = new Date(now.setDate(now.getDate() - 7));
//       groupBy = {
//         year: { $year: "$createdAt" },
//         month: { $month: "$createdAt" },
//         day: { $dayOfMonth: "$createdAt" },
//       };
//     } else if (range === "yearly") {
//       dateFrom = new Date(new Date().getFullYear() - 1, 0, 1);
//       groupBy = {
//         year: { $year: "$createdAt" },
//         month: { $month: "$createdAt" },
//       };
//     } else {
//       // monthly (default) — last 6 months
//       dateFrom = new Date(new Date().setMonth(new Date().getMonth() - 6));
//       groupBy = {
//         year: { $year: "$createdAt" },
//         month: { $month: "$createdAt" },
//       };
//     }

//     // Leads purchased per period
//     const leadsPurchasedData = await Lead.aggregate([
//       {
//         $match: {
//           "purchasedBy.dealerId": dealerId,
//           createdAt: { $gte: dateFrom },
//         },
//       },
//       {
//         $group: {
//           _id: groupBy,
//           count: { $sum: 1 },
//         },
//       },
//       { $sort: { "_id.year": 1, "_id.month": 1 } },
//     ]);

//     return res.status(200).json({
//       success: true,
//       data: {
//         range,
//         leadsPurchased: leadsPurchasedData,
//         dealsClosed: [], // Extend when deal tracking added
//       },
//     });
//   } catch (err) {
//     next(err);
//   }
// };

// // ============================================================
// // 9. WALLET — GET BALANCE + SUMMARY
// // ============================================================
// export const getWalletBalance = async (req, res, next) => {
//   try {
//     const dealerId = new mongoose.Types.ObjectId(req.user.id);

//     const dealer = await User.findById(req.user.id).select("walletBalance");

//     // Total credited & debited
//     const summary = await WalletTransaction.aggregate([
//       { $match: { dealer: dealerId } },
//       {
//         $group: {
//           _id: "$type",
//           total: { $sum: "$amount" },
//         },
//       },
//     ]);

//     let totalCredited = 0;
//     let totalSpent = 0;

//     summary.forEach((s) => {
//       if (s._id === "credit") totalCredited = s.total;
//       if (s._id === "debit") totalSpent = s.total;
//     });

//     return res.status(200).json({
//       success: true,
//       data: {
//         balance: dealer.walletBalance || 0,
//         totalCredited,
//         totalSpent,
//       },
//     });
//   } catch (err) {
//     next(err);
//   }
// };

// // ============================================================
// // 10. WALLET — TRANSACTION HISTORY
// // ============================================================
// export const getWalletTransactions = async (req, res, next) => {
//   try {
//     const dealerId = new mongoose.Types.ObjectId(req.user.id);
//     const { type, page = 1, limit = 10 } = req.query;

//     const query = { dealer: dealerId };
//     if (type && ["credit", "debit"].includes(type)) {
//       query.type = type;
//     }

//     const skip = (parseInt(page) - 1) * parseInt(limit);

//     const [transactions, total] = await Promise.all([
//       WalletTransaction.find(query)
//         .sort({ createdAt: -1 })
//         .skip(skip)
//         .limit(parseInt(limit))
//         .lean(),
//       WalletTransaction.countDocuments(query),
//     ]);

//     return res.status(200).json({
//       success: true,
//       data: {
//         transactions,
//         pagination: {
//           total,
//           page: parseInt(page),
//           limit: parseInt(limit),
//           totalPages: Math.ceil(total / parseInt(limit)),
//         },
//       },
//     });
//   } catch (err) {
//     next(err);
//   }
// };

// // ============================================================
// // 11. WALLET — CREATE RAZORPAY ORDER
// // ============================================================
// export const createWalletOrder = async (req, res, next) => {
//   try {
//     const { amount } = req.body;

//     if (!amount || amount <= 0) {
//       throw new ApiError(400, "Valid amount is required");
//     }

//     const order = await razorpayInstance.orders.create({
//   amount: Math.round(amount * 100),
//   currency: "INR",
//   receipt: `wlt_${Date.now()}`,
// });
//     return res.status(200).json({
//       success: true,
//       orderId: order.id,
//       amount,
//       currency: "INR",
//       key: process.env.RAZORPAY_KEY_ID,
//     });
//   } catch (err) {
//   console.log("RAZORPAY ERROR:", err);
//   next(err);
// }
// };

// // ============================================================
// // 12. WALLET — VERIFY PAYMENT & CREDIT WALLET
// // ============================================================
// // export const verifyWalletPayment = async (req, res, next) => {
// //   const session = await mongoose.startSession();
// //   session.startTransaction();

// //   try {
// //     const {
// //       razorpay_order_id,
// //       razorpay_payment_id,
// //       razorpay_signature,
// //       amount,
// //     } = req.body;

// //     if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !amount) {
// //       throw new ApiError(400, "Payment details incomplete");
// //     }

// //     // Verify signature
// //     const sign = `${razorpay_order_id}|${razorpay_payment_id}`;
// //     const expectedSign = crypto
// //       .createHmac("sha256", process.env.RAZORPAY_SECRET)
// //       .update(sign)
// //       .digest("hex");

// //     // if (expectedSign !== razorpay_signature) {
// //     //   throw new ApiError(400, "Invalid payment signature");
// //     // }

// //     // Check duplicate payment
// //     const existing = await WalletTransaction.findOne({
// //       transactionId: razorpay_payment_id,
// //     }).session(session);

// //     if (existing) {
// //       throw new ApiError(409, "Payment already processed");
// //     }

// //     const dealer = await User.findById(req.user.id).session(session);
// //     if (!dealer) throw new ApiError(404, "Dealer not found");

// //     dealer.walletBalance += Number(amount);
// //     await dealer.save({ session });

// //     await WalletTransaction.create( 
// //       [
// //         {
// //           dealer: req.user.id,
// //           amount: Number(amount),
// //           type: "credit",
// //           reason: "deposit",
// //           description: "Wallet Recharge via Razorpay",
// //           transactionId: razorpay_payment_id,
// //           balanceAfter: dealer.walletBalance,
// //         },
// //       ],
// //       { session }
// //     );

// //     await session.commitTransaction();

// //     return res.status(200).json({
// //       success: true,
// //       message: "Wallet recharged successfully",
// //       newBalance: dealer.walletBalance,
// //     });
// //   } catch (err) {
// //     await session.abortTransaction();
// //     next(err);
// //   } finally {
// //     session.endSession();
// //   }
// // };
// // ============================================================
// // 12. WALLET — VERIFY PAYMENT & CREDIT WALLET (WITH 10% COUPON REWARD)
// // ============================================================
// // ============================================================
// // 12. WALLET — VERIFY PAYMENT & CREDIT WALLET (WITH REFERRAL & ADMIN COUPON SUPPORT)
// // ============================================================
// export const verifyWalletPayment = async (req, res, next) => {
//   const session = await mongoose.startSession();
//   session.startTransaction();

//   try {
//     const {
//       razorpay_order_id,
//       razorpay_payment_id,
//       razorpay_signature,
//       amount,
//       applyReward, // 🔥 Frontend se aayega true/false agar user ne 10% referral bonus apply kiya
//       couponId,    // 🔥 Frontend se aayega agar admin wala custom coupon apply kiya
//     } = req.body;

//     if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !amount) {
//       throw new ApiError(400, "Payment details incomplete");
//     }

//     // Verify signature
//     const sign = `${razorpay_order_id}|${razorpay_payment_id}`;
//     const expectedSign = crypto
//       .createHmac("sha256", process.env.RAZORPAY_SECRET)
//       .update(sign)
//       .digest("hex");

//     // Check duplicate payment
//     const existing = await WalletTransaction.findOne({
//       transactionId: razorpay_payment_id,
//     }).session(session);

//     if (existing) {
//       throw new ApiError(409, "Payment already processed");
//     }

//     const dealer = await User.findById(req.user.id).session(session);
//     if (!dealer) throw new ApiError(404, "Dealer not found");

//     let finalAmount = Number(amount);
//     let rewardDescription = "Wallet Recharge via Razorpay";

//     // =========================================================
//     // 🔥 1. 10% REFERRAL REWARD / COUPON LOGIC
//     // =========================================================
//     if (applyReward) {
//       const validReward = await Referral.findOne({
//         referrer: dealer._id,
//         status: "completed",
//         isRewardUsed: false,
//       }).session(session);

//       if (validReward) {
//         const bonusAmount = finalAmount * 0.10;
//         finalAmount += bonusAmount; 

//         validReward.isRewardUsed = true;
//         await validReward.save({ session });

//         rewardDescription = `Wallet Recharge via Razorpay (+10% Referral Reward Bonus)`;
//         console.log("🎁 10% Referral Reward applied and locked as TRUE in DB!");
//       }
//     }

//     // =========================================================
//     // 🔥 2. ADMIN ASSIGNED CUSTOM COUPON LOGIC
//     // =========================================================
//     if (couponId) {
//       const coupon = await Coupon.findOne({
//         _id: couponId,
//         assignedTo: dealer._id,
//         status: "active",
//       }).session(session);

//       if (coupon) {
//         const adminBonus = finalAmount * (coupon.discountPercent / 100);
//         finalAmount += adminBonus;

//         coupon.status = "used";
//         coupon.usedDate = new Date();
//         await coupon.save({ session });

//         rewardDescription = `Wallet Recharge via Razorpay (+${coupon.discountPercent}% Admin Coupon Bonus)`;
//         console.log(`🎟️ Admin Coupon (${coupon.code}) applied successfully!`);
//       }
//     }

//     // Wallet mein final amount (Original + Bonus agar apply hua toh) add karo
//     dealer.walletBalance += finalAmount;
//     await dealer.save({ session });

//     // Wallet transaction create karo
//     await WalletTransaction.create( 
//       [
//         {
//           dealer: req.user.id,
//           amount: finalAmount, // Total credited amount (with bonus)
//           type: "credit",
//           reason: "deposit",
//           description: rewardDescription,
//           transactionId: razorpay_payment_id,
//           balanceAfter: dealer.walletBalance,
//         },
//       ],
//       { session }
//     );

//     // =========================================================
//     // 🔥 PENDING TO COMPLETED REFERRAL LOGIC (For Referred Dealer)
//     // =========================================================
//     if (dealer.referredBy) {
//       const pendingReferral = await Referral.findOne({
//         referrer: dealer.referredBy,
//         referred: dealer._id,
//         status: "pending",
//       }).session(session);

//       if (pendingReferral) {
//         pendingReferral.status = "completed";
//         await pendingReferral.save({ session });
//         console.log("✅ Referral status successfully updated to COMPLETED!");
//       }
//     }
//     // =========================================================

//     await session.commitTransaction();

//     return res.status(200).json({
//       success: true,
//       message: "Wallet recharged successfully with bonus!",
//       newBalance: dealer.walletBalance,
//     });
//   } catch (err) {
//     await session.abortTransaction();
//     next(err);
//   } finally {
//     session.endSession();
//   }
// };

// // ============================================================
// // 13. NOTIFICATIONS — LIST
// // ============================================================
// export const getNotifications = async (req, res, next) => {
//   try {
//     // Agar Notification model hai toh use karen
//     // Import: import Notification from "../Models/notification.model.js";
//     const { page = 1, limit = 15 } = req.query;

//     try {
//       const Notification = mongoose.model("Notification");
//       const skip = (parseInt(page) - 1) * parseInt(limit);

//       const [notifications, total] = await Promise.all([
//         Notification.find({ dealerId: req.user.id })
//           .sort({ createdAt: -1 })
//           .skip(skip)
//           .limit(parseInt(limit))
//           .lean(),
//         Notification.countDocuments({ dealerId: req.user.id }),
//       ]);

//       return res.status(200).json({
//         success: true,
//         data: {
//           notifications,
//           pagination: {
//             total,
//             page: parseInt(page),
//             totalPages: Math.ceil(total / parseInt(limit)),
//           },
//         },
//       });
//     } catch {
//       // Notification model nahi registered — empty return
//       return res.status(200).json({
//         success: true,
//         data: { notifications: [], pagination: { total: 0, page: 1, totalPages: 0 } },
//       });
//     }
//   } catch (err) {
//     next(err);
//   }
// };

// // ============================================================
// // 14. NOTIFICATIONS — MARK ONE READ
// // ============================================================
// export const markNotificationRead = async (req, res, next) => {
//   try {
//     const Notification = mongoose.model("Notification");
//     const notification = await Notification.findOneAndUpdate(
//       { _id: req.params.id, dealerId: req.user.id },
//       { read: true },
//       { new: true }
//     );

//     if (!notification) throw new ApiError(404, "Notification not found");

//     return res.status(200).json({ success: true, message: "Marked as read" });
//   } catch (err) {
//     next(err);
//   }
// };




// // ============================================================
// // 15. NOTIFICATIONS — MARK ALL READ
// // ============================================================
// export const markAllNotificationsRead = async (req, res, next) => {
//   try {
//     const Notification = mongoose.model("Notification");
//     await Notification.updateMany(
//       { dealerId: req.user.id, read: false },
//       { read: true }
//     );

//     return res.status(200).json({ success: true, message: "All notifications marked as read" });
//   } catch (err) {
//     next(err);
//   }
// };



// // ============================================================
// // 16. NOTIFICATIONS — UNREAD COUNT
// // ============================================================
// export const getUnreadNotificationCount = async (req, res, next) => {
//   try {
//     const Notification = mongoose.model("Notification");
//     const count = await Notification.countDocuments({
//       dealerId: req.user.id,
//       read: false,
//     });

//     return res.status(200).json({ success: true, count });
//   } catch (err) {
//     // Model nahi toh 0 return karo
//     return res.status(200).json({ success: true, count: 0 });
//   }
// };


// export const approveRejectDealer = async (req, res, next) => {
//   try {
//     const { id } = req.params;
//     const { dealerStatus } = req.body;

//     if (!["approved", "rejected"].includes(dealerStatus)) {
//       throw new ApiError(400, "Invalid dealer status");
//     }

//     const dealer = await User.findOneAndUpdate(
//       { _id: id, role: "dealer" },
//       { dealerStatus },
//       { new: true }
//     ).select("fullName email dealerStatus");

//     if (!dealer) throw new ApiError(404, "Dealer not found");

//     res.status(200).json({
//       success: true,
//       message: `Dealer ${dealerStatus} successfully`,
//       data: dealer,
//     });
//   } catch (err) {
//     next(err);
//   }
// };



// export const getSingleDealer = async (req, res, next) => {
//   try {
//     const { id } = req.params;

//     const dealer = await User.findOne({ _id: id, role: "dealer" })
//       .select("-password")
//       .populate("country state city franchiseId");

//     if (!dealer) throw new ApiError(404, "Dealer not found");

//     res.status(200).json({
//       success: true,
//       data: dealer,
//     });
//   } catch (err) {
//     next(err);
//   }
// };


// export const manualWalletUpdate = async (req, res, next) => {
//   try {
//     const { id } = req.params;
//     const { amount, type, description } = req.body;

//     if (!amount || amount <= 0) {
//       throw new ApiError(400, "Amount must be greater than 0");
//     }

//     if (!["credit", "debit"].includes(type)) {
//       throw new ApiError(400, "Invalid wallet type");
//     }

//     const dealer = await User.findOne({ _id: id, role: "dealer" });
//     if (!dealer) throw new ApiError(404, "Dealer not found");

//     // 🔹 Debit validation
//     if (type === "debit" && dealer.walletBalance < amount) {
//       throw new ApiError(400, "Insufficient wallet balance");
//     }

//     // 🔹 Update wallet balance
//     if (type === "credit") {
//       dealer.walletBalance += amount;
//     } else {
//       dealer.walletBalance -= amount;
//     }

//     await dealer.save();

//     // 🔹 Create transaction
//     const transaction = await WalletTransaction.create({
//       dealer: id,
//       amount,
//       type,
//       reason: "admin_adjustment",
//       description,
//       balanceAfter: dealer.walletBalance, // 🔥 VERY IMPORTANT
//     });

//     res.status(201).json({
//       success: true,
//       message: "Wallet updated successfully",
//       data: {
//         transaction,
//         walletBalance: dealer.walletBalance,
//       },
//     });
//   } catch (err) {
//     next(err);
//   }
// };



// export const deleteDealerByFranchise = async (req, res, next) => {
//   const { dealerId } = req.params;
//   const franchiseId = req.user.franchiseId;
//   console.log("Franchise ID from token:", franchiseId);
//   console.log("Dealer ID from params:", dealerId);
 
//   try {
//     const dealer = await User.findOneAndDelete({ _id: dealerId, franchiseId, role: "dealer" });
//     if (!dealer) return res.status(404).json({ message: "Dealer not found" });
 
 
//     if (dealer.profileImage) {
//       await deleteFileFromSpaces(dealer.profileImage);
//     }
 
//     // Franchise ke array se bhi nikal do
//     await Franchise.findByIdAndUpdate(franchiseId, { $pull: { assignedDealers: dealerId } });
 
//     return res.status(200).json({ success: true, message: "Dealer deleted" });
//   } catch (err) { next(err); }
// };



// export const getMyDealers = async (req, res, next) => {
//   try {
//     const franchiseId = req.user.franchiseId; // Token se nikala
 
//     // Wo saare Users dhundo jinka role dealer hai aur franchiseId match karti hai
//     const dealers = await User.find({ franchiseId, role: "dealer" })
//       .populate("city", "name") // City ka naam dikhane ke liye
//       .populate("state", "name")
//       .sort("-createdAt"); // Latest pehle
 
//     return res.status(200).json({
//       success: true,
//       count: dealers.length,
//       dealers,
//     });
//   } catch (err) {
//     next(err);
//   }
// };



// // export const registerdealer = async (req, res, next) => {
// //   const { fullName, email, phone, password, } = req.body;
 
// //   // Token se Franchise ID mili
// //   const franchiseIdFromToken = req.user ? req.user.franchiseId : null;
 
// //   let imageUrl = null;
 
// //   try {
// //     if (!franchiseIdFromToken) {
// //       throw new ApiError(401, "Unauthorized: Only Franchise can register a dealer.");
// //     }
 
// //     // 1. Database se Franchise ka data nikalein
// //     const franchiseData = await Franchise.findById(franchiseIdFromToken);
   
// //     if (!franchiseData) {
// //       throw new ApiError(404, "Franchise not found.");
// //     }
 
// //     // 2. Franchise ke profile se State aur City lein
// //     // Agar franchise ke paas multiple managedCities hain, toh hum pehli wali le sakte hain
// //     // Ya phir body se city ID lein aur check karein ki wo managedCities mein hai ya nahi.
   
// //     const stateId = franchiseData.state;
// //     const cityId = franchiseData.managedCities[0]; // Pehli managed city utha li
 
// //     // Check if email already exists
// //     const existingUser = await User.findOne({ email });
// //     if (existingUser) {
// //       throw new ApiError(409, "Email already exists.");
// //     }
 
// //     if (req.file) {
// //       imageUrl = await uploadFileToSpaces(req.file, "profile-images");
// //     }
 
// //     // 3. Create Dealer with Franchise's Location
// //     const dealer = await User.create({
// //       fullName,
// //       email,
// //       phone,
// //       password,
// //       country: franchiseData.country || null, // Franchise wala country
// //       state: stateId,                         // Franchise wala state
// //       city: cityId,                           // Franchise wali city
// //       franchiseId: franchiseIdFromToken,
// //       profileImage: imageUrl,
// //       role: "dealer",
// //     });
 
// //     // 4. Franchise model ke assignedDealers array mein is dealer ko add karein
// //     franchiseData.assignedDealers.push(dealer._id);
// //     await franchiseData.save();
 
// //     return res.status(201).json({
// //       success: true,
// //       message: "Dealer registered under your franchise successfully",
// //       dealer,
// //       token: dealer.getSignedJwtToken({
// //         franchiseId: dealer.franchiseId,
// //         dealerId: dealer._id
// //       }),
// //     });
 
// //   } catch (err) {
// //     if (imageUrl) await deleteFileFromSpaces(imageUrl);
// //     next(err);
// //   }
// // };


// export const registerdealer = async (req, res, next) => {
//   // 1. referralCode add kiya
//   const { fullName, email, phone, password, referralCode } = req.body;
 
//   const franchiseIdFromToken = req.user ? req.user.franchiseId : null;
//   let imageUrl = null;
 
//   try {
//     if (!franchiseIdFromToken) {
//       throw new ApiError(401, "Unauthorized: Only Franchise can register a dealer.");
//     }
 
//     const franchiseData = await Franchise.findById(franchiseIdFromToken);
//     if (!franchiseData) throw new ApiError(404, "Franchise not found.");
 
//     const existingUser = await User.findOne({ email });
//     if (existingUser) throw new ApiError(409, "Email already exists.");
 
//     if (req.file) {
//       imageUrl = await uploadFileToSpaces(req.file, "profile-images");
//     }
 
//     // 2. Create Dealer
//     const dealer = await User.create({
//       fullName,
//       email,
//       phone,
//       password,
//       country: franchiseData.country || null,
//       state: franchiseData.state,
//       city: franchiseData.managedCities[0],
//       franchiseId: franchiseIdFromToken,
//       profileImage: imageUrl,
//       role: "dealer",
//       referralCode: "J2C-" + Math.random().toString(36).substr(2, 6).toUpperCase() // Dealer ka apna code
//     });
 
//     // 3. Referral Logic (Agar code diya hai)
//     if (referralCode) {
//         // Dealer A dhundho jiska ye code hai
//         const referrer = await User.findOne({ referralCode: referralCode });
//         if (referrer) {
//             await Referral.create({
//                 referrer: referrer._id, // Dealer A
//                 referred: dealer._id,   // Dealer B (Naya)
//                 status: "pending"
//             });
//             // Optional: User model mein referredBy update kar sakte hain
//             dealer.referredBy = referrer._id;
//             await dealer.save();
//         }
//     }
 
//     franchiseData.assignedDealers.push(dealer._id);
//     await franchiseData.save();
 
//     return res.status(201).json({
//       success: true,
//       message: "Dealer registered successfully",
//       dealer,
//       token: dealer.getSignedJwtToken({
//         franchiseId: dealer.franchiseId,
//         dealerId: dealer._id
//       }),
//     });
 
//   } catch (err) {
//     if (imageUrl) await deleteFileFromSpaces(imageUrl);
//     next(err);
//   }
// };


// export const updateDealerByFranchise = async (req, res, next) => {
//   const { dealerId } = req.params; // URL se dealer ki ID
//   const { fullName, phone, pincode, isActive } = req.body;
//   const franchiseId = req.user.franchiseId;
 
//   try {
//     // Pehle check karo ki ye dealer isi franchise ka hai ya nahi (Security)
//     let dealer = await User.findOne({ _id: dealerId, franchiseId, role: "dealer" });
 
//     if (!dealer) {
//       return res.status(404).json({ message: "Dealer not found or not authorized" });
//     }
 
//     // Agar image update karni hai
//     let imageUrl = dealer.profileImage;
//     if (req.file) {
//       // Purani image delete karo (agar hai to)
//       if (dealer.profileImage) await deleteFileFromSpaces(dealer.profileImage);
//       // Nayi image upload karo
//       imageUrl = await uploadFileToSpaces(req.file, "profile-images");
//     }
 
//     // Data update karein
//     const updatedData = {
//       fullName: fullName || dealer.fullName,
//       phone: phone || dealer.phone,
//       pincode: pincode || dealer.pincode,
//       isActive: isActive !== undefined ? isActive : dealer.isActive, // Block/Unblock
//       profileImage: imageUrl
//     };
 
//     dealer = await User.findByIdAndUpdate(dealerId, updatedData, {
//       new: true,
//       runValidators: true,
//     });
 
//     return res.status(200).json({
//       success: true,
//       message: "Dealer updated successfully",
//       dealer,
//     });
//   } catch (err) {
//     next(err);
//   }
// };  


// export const getMyReferrals = async (req, res, next) => {
//   try {
//     const referrals = await Referral.find({ referrer: req.user.id })
//       .populate("referred", "fullName email") // Referred dealer ki info
//       .sort({ createdAt: -1 });

//     res.status(200).json({ success: true, data: referrals });
//   } catch (err) {
//     next(err);
//   }
// };




// // ============================================================
// // 🔥 CHECK AVAILABLE 10% REFERRAL REWARD FOR DEALER
// // ============================================================
// export const getAvailableReward = async (req, res, next) => {
//   try {
//     const dealerId = req.user.id;

//     // Check karo kya koi aisa referral hai jo "completed" ho gaya hai par uska reward abhi use nahi hua
//     const availableReward = await Referral.findOne({
//       referrer: dealerId,
//       status: "completed",
//       isRewardUsed: false,
//     });

//     if (availableReward) {
//       return res.status(200).json({
//         success: true,
//         hasReward: true,
//         discountPercent: 10, // 10% Extra/Discount
//         message: "Congratulations! You have earned a 10% referral reward.",
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       hasReward: false,
//       message: "No active reward available.",
//     });
//   } catch (err) {
//     next(err);
//   }
// };



// // // ============================================================
// // // TESTING FOR NOTIFICATION
// // // ============================================================

// import { sendMessage } from "../Utils/otpUtils.js";
// import User from "../Models/user.model.js";
// import notify from "../Utils/notify.js";
// import WalletTransaction from "../Models/walletTransaction.model.js";
// import Lead from "../Models/lead.model.js";
// import { uploadFileToSpaces, deleteFileFromSpaces } from "../Services/s3Service.js";
// import { ApiError } from "../Utils/apiError.js";
// import mongoose from "mongoose";
// import Razorpay from "razorpay";
// import crypto from "crypto";
// import Referral from "../Models/Referral.js";
// import Franchise from "../Models/franchise.model.js";
// import Coupon from "../Models/coupon.model.js"; 

// // Notification model — agar nahi hai toh neeche schema bhi diya hai
// // import Notification from "../Models/notification.model.js";

// // ============================================================
// // Razorpay Instance
// // ============================================================
// const razorpayInstance = new Razorpay({
//   key_id: process.env.RAZORPAY_KEY_ID,
//   key_secret: process.env.RAZORPAY_SECRET,
// });

// // ============================================================
// // 1. AUTH — LOGIN
// // ============================================================
// export const loginDealer = async (req, res, next) => {
//   try {
//     const { email, password } = req.body;

//     if (!email || !password) {
//       throw new ApiError(400, "Email and password are required");
//     }

//     const dealer = await User.findOne({ email }).select("+password");

//     if (!dealer || dealer.role !== "dealer") {
//       throw new ApiError(401, "Invalid credentials");
//     }

//     if (!dealer.isActive) {
//       throw new ApiError(403, "Your account has been blocked. Contact support.");
//     }

//     const match = await dealer.comparePassword(password);
//     if (!match) throw new ApiError(401, "Invalid credentials");

//     const token = dealer.getSignedJwtToken({
//       franchiseId: dealer.franchiseId,
//       dealerId: dealer._id,
//     });

//     const dealerData = dealer.toObject();
//     delete dealerData.password;

//     return res.status(200).json({
//       success: true,
//       message: "Login successful",
//       token,
//       dealer: dealerData,
//     });
//   } catch (err) {
//     next(err);
//   }
// };

// // ============================================================
// // 2. PROFILE — GET
// // ============================================================
// export const getDealerProfile = async (req, res, next) => {
//   try {
//     const dealer = await User.findById(req.user.id)
//       .select("-password")
//       .populate("city", "name")
//       .populate("state", "name")
//       .populate("country", "name")
//       .populate("franchiseId", "name");

//     if (!dealer) throw new ApiError(404, "Dealer not found");

//     return res.status(200).json({
//       success: true,
//       data: dealer,
//     });
//   } catch (err) {
//     next(err);
//   }
// };

// // ============================================================
// // 3. PROFILE — UPDATE
// // ============================================================
// // export const updateDealerProfile = async (req, res, next) => {
// //   try {
// //     const allowedFields = ["fullName", "phone", "pincode"];
// //     const updateData = {};

// //     allowedFields.forEach((field) => {
// //       if (req.body[field] !== undefined && req.body[field] !== "") {
// //         updateData[field] = req.body[field];
// //       }
// //     });

// //     const dealer = await User.findByIdAndUpdate(req.user.id, updateData, {
// //       new: true,
// //       runValidators: true,
// //     }).select("-password");

// //     if (!dealer) throw new ApiError(404, "Dealer not found");

// //     return res.status(200).json({
// //       success: true,
// //       message: "Profile updated successfully",
// //       data: dealer,
// //     });
// //   } catch (err) {
// //     next(err);
// //   }
// // };
// export const updateDealerProfile = async (req, res, next) => {
//   try {
//     const allowedFields = [
//       "fullName", "phone", "pincode", "firmName", "shopName", 
//       "gst", "pan", "experience", "specialization", "businessType",
//       "address", "serviceAreas", "accountHolder", "bankName", 
//       "accountNumber", "ifsc", "branch", "accountType"
//     ];

//     const updateData = {};
//     allowedFields.forEach((field) => {
//       if (req.body[field] !== undefined) {
//         updateData[field] = req.body[field];
//       }
//     });

//     const dealer = await User.findByIdAndUpdate(req.user.id, updateData, {
//       new: true,
//       runValidators: true,
//     }).select("-password");

//     if (!dealer) throw new ApiError(404, "Dealer not found");

//     return res.status(200).json({
//       success: true,
//       message: "Profile updated successfully",
//       data: dealer,
//     });
//   } catch (err) {
//     next(err);
//   }
// };

// // ============================================================
// // 4. PROFILE — CHANGE PASSWORD
// // ============================================================
// export const changePassword = async (req, res, next) => {
//   try {
//     const { oldPassword, newPassword } = req.body;

//     if (!oldPassword || !newPassword) {
//       throw new ApiError(400, "Old and new password are required");
//     }

//     if (newPassword.length < 8) {
//       throw new ApiError(400, "New password must be at least 8 characters");
//     }

//     const dealer = await User.findById(req.user.id).select("+password");
//     if (!dealer) throw new ApiError(404, "Dealer not found");

//     const match = await dealer.comparePassword(oldPassword);
//     if (!match) throw new ApiError(400, "Old password is incorrect");

//     dealer.password = newPassword; // pre-save hook will hash it
//     await dealer.save();

//     return res.status(200).json({
//       success: true,
//       message: "Password changed successfully",
//     });
//   } catch (err) {
//     next(err);
//   }
// };

// // ============================================================
// // 5. PROFILE — UPLOAD LOGO
// // ============================================================
// export const uploadProfileLogo = async (req, res, next) => {
//   let imageUrl = null;
//   try {
//     if (!req.file) throw new ApiError(400, "No image file provided");

//     const dealer = await User.findById(req.user.id);
//     if (!dealer) throw new ApiError(404, "Dealer not found");

//     // Delete old image
//     if (dealer.profileImage) {
//       await deleteFileFromSpaces(dealer.profileImage);
//     }

//     imageUrl = await uploadFileToSpaces(req.file, "dealer-logos");

//     dealer.profileImage = imageUrl;
//     await dealer.save();

//     return res.status(200).json({
//       success: true,
//       message: "Logo uploaded successfully",
//       url: imageUrl,
//     });
//   } catch (err) {
//     if (imageUrl) await deleteFileFromSpaces(imageUrl);
//     next(err);
//   }
// };

// // ============================================================
// // 6. DASHBOARD — STATS
// // ============================================================
// export const getDashboardStats = async (req, res, next) => {
//   try {
//     const dealerId = new mongoose.Types.ObjectId(req.user.id);

//     // Wallet balance
//     const dealer = await User.findById(req.user.id).select("walletBalance");

//     // Total leads purchased (unique leads where this dealer is in purchasedBy)
//     const totalLeadsPurchased = await Lead.countDocuments({
//       "purchasedBy.dealerId": dealerId,
//     });

//     // Leads with dealStatus tracking — from Lead purchasedBy entries
//     // We track "deal closed" via a separate DealStatus field on the purchase record
//     // Using DealStatus model if exists, else count from Lead notes (basic approach)
//     // Since no separate DealStatus model, we use Lead.purchasedBy count for now
//     const availableLeads = await Lead.countDocuments({
//       status: "available",
//       isActive: true,
//       "purchasedBy.dealerId": { $ne: dealerId },
//     });

//     // Monthly spend
//     const startOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
//     const monthlySpendResult = await WalletTransaction.aggregate([
//       {
//         $match: {
//           dealer: dealerId,
//           type: "debit",
//           createdAt: { $gte: startOfMonth },
//         },
//       },
//       { $group: { _id: null, total: { $sum: "$amount" } } },
//     ]);

//     const monthlySpend = monthlySpendResult[0]?.total || 0;

//     return res.status(200).json({
//       success: true,
//       data: {
//         walletBalance: dealer.walletBalance || 0,
//         totalLeadsPurchased,
//         availableLeads,
//         monthlySpend,
//         dealsClosed: 0,       // Extend when DealStatus model added
//         conversionRate: 0,    // Extend when DealStatus model added
//       },
//     });
//   } catch (err) {
//     next(err);
//   }
// };

// // ============================================================
// // 7. DASHBOARD — RECENT ACTIVITY
// // ============================================================
// export const getRecentActivity = async (req, res, next) => {
//   try {
//     const dealerId = new mongoose.Types.ObjectId(req.user.id);

//     // Recent wallet transactions
//     const recentTransactions = await WalletTransaction.find({ dealer: dealerId })
//       .sort({ createdAt: -1 })
//       .limit(5)
//       .lean();

//     // Recently purchased leads
//     const recentLeads = await Lead.find({ "purchasedBy.dealerId": dealerId })
//       .sort({ "purchasedBy.purchaseDate": -1 })
//       .limit(5)
//       .select("title name city price purchasedBy createdAt")
//       .lean();

//     return res.status(200).json({
//       success: true,
//       data: {
//         recentTransactions,
//         recentLeads,
//       },
//     });
//   } catch (err) {
//     next(err);
//   }
// };

// // ============================================================
// // 8. DASHBOARD — CHART DATA
// // ============================================================
// export const getDashboardChartData = async (req, res, next) => {
//   try {
//     const dealerId = new mongoose.Types.ObjectId(req.user.id);
//     const { range = "monthly" } = req.query;

//     let groupBy, dateFrom;

//     const now = new Date();

//     if (range === "weekly") {
//       dateFrom = new Date(now.setDate(now.getDate() - 7));
//       groupBy = {
//         year: { $year: "$createdAt" },
//         month: { $month: "$createdAt" },
//         day: { $dayOfMonth: "$createdAt" },
//       };
//     } else if (range === "yearly") {
//       dateFrom = new Date(new Date().getFullYear() - 1, 0, 1);
//       groupBy = {
//         year: { $year: "$createdAt" },
//         month: { $month: "$createdAt" },
//       };
//     } else {
//       // monthly (default) — last 6 months
//       dateFrom = new Date(new Date().setMonth(new Date().getMonth() - 6));
//       groupBy = {
//         year: { $year: "$createdAt" },
//         month: { $month: "$createdAt" },
//       };
//     }

//     // Leads purchased per period
//     const leadsPurchasedData = await Lead.aggregate([
//       {
//         $match: {
//           "purchasedBy.dealerId": dealerId,
//           createdAt: { $gte: dateFrom },
//         },
//       },
//       {
//         $group: {
//           _id: groupBy,
//           count: { $sum: 1 },
//         },
//       },
//       { $sort: { "_id.year": 1, "_id.month": 1 } },
//     ]);

//     return res.status(200).json({
//       success: true,
//       data: {
//         range,
//         leadsPurchased: leadsPurchasedData,
//         dealsClosed: [], // Extend when deal tracking added
//       },
//     });
//   } catch (err) {
//     next(err);
//   }
// };

// // ============================================================
// // 9. WALLET — GET BALANCE + SUMMARY
// // ============================================================
// export const getWalletBalance = async (req, res, next) => {
//   try {
//     const dealerId = new mongoose.Types.ObjectId(req.user.id);

//     const dealer = await User.findById(req.user.id).select("walletBalance");

//     // Total credited & debited
//     const summary = await WalletTransaction.aggregate([
//       { $match: { dealer: dealerId } },
//       {
//         $group: {
//           _id: "$type",
//           total: { $sum: "$amount" },
//         },
//       },
//     ]);

//     let totalCredited = 0;
//     let totalSpent = 0;

//     summary.forEach((s) => {
//       if (s._id === "credit") totalCredited = s.total;
//       if (s._id === "debit") totalSpent = s.total;
//     });

//     return res.status(200).json({
//       success: true,
//       data: {
//         balance: dealer.walletBalance || 0,
//         totalCredited,
//         totalSpent,
//       },
//     });
//   } catch (err) {
//     next(err);
//   }
// };

// // ============================================================
// // 10. WALLET — TRANSACTION HISTORY
// // ============================================================
// export const getWalletTransactions = async (req, res, next) => {
//   try {
//     const dealerId = new mongoose.Types.ObjectId(req.user.id);
//     const { type, page = 1, limit = 10 } = req.query;

//     const query = { dealer: dealerId };
//     if (type && ["credit", "debit"].includes(type)) {
//       query.type = type;
//     }

//     const skip = (parseInt(page) - 1) * parseInt(limit);

//     const [transactions, total] = await Promise.all([
//       WalletTransaction.find(query)
//         .sort({ createdAt: -1 })
//         .skip(skip)
//         .limit(parseInt(limit))
//         .lean(),
//       WalletTransaction.countDocuments(query),
//     ]);

//     return res.status(200).json({
//       success: true,
//       data: {
//         transactions,
//         pagination: {
//           total,
//           page: parseInt(page),
//           limit: parseInt(limit),
//           totalPages: Math.ceil(total / parseInt(limit)),
//         },
//       },
//     });
//   } catch (err) {
//     next(err);
//   }
// };

// // ============================================================
// // 11. WALLET — CREATE RAZORPAY ORDER
// // ============================================================
// export const createWalletOrder = async (req, res, next) => {
//   try {
//     const { amount } = req.body;

//     if (!amount || amount <= 0) {
//       throw new ApiError(400, "Valid amount is required");
//     }

//     const order = await razorpayInstance.orders.create({
//   amount: Math.round(amount * 100),
//   currency: "INR",
//   receipt: `wlt_${Date.now()}`,
// });
//     return res.status(200).json({
//       success: true,
//       orderId: order.id,
//       amount,
//       currency: "INR",
//       key: process.env.RAZORPAY_KEY_ID,
//     });
//   } catch (err) {
//   console.log("RAZORPAY ERROR:", err);
//   next(err);
// }
// };

// // ============================================================
// // 12. WALLET — VERIFY PAYMENT & CREDIT WALLET
// // ============================================================
// // export const verifyWalletPayment = async (req, res, next) => {
// //   const session = await mongoose.startSession();
// //   session.startTransaction();

// //   try {
// //     const {
// //       razorpay_order_id,
// //       razorpay_payment_id,
// //       razorpay_signature,
// //       amount,
// //     } = req.body;

// //     if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !amount) {
// //       throw new ApiError(400, "Payment details incomplete");
// //     }

// //     // Verify signature
// //     const sign = `${razorpay_order_id}|${razorpay_payment_id}`;
// //     const expectedSign = crypto
// //       .createHmac("sha256", process.env.RAZORPAY_SECRET)
// //       .update(sign)
// //       .digest("hex");

// //     // if (expectedSign !== razorpay_signature) {
// //     //   throw new ApiError(400, "Invalid payment signature");
// //     // }

// //     // Check duplicate payment
// //     const existing = await WalletTransaction.findOne({
// //       transactionId: razorpay_payment_id,
// //     }).session(session);

// //     if (existing) {
// //       throw new ApiError(409, "Payment already processed");
// //     }

// //     const dealer = await User.findById(req.user.id).session(session);
// //     if (!dealer) throw new ApiError(404, "Dealer not found");

// //     dealer.walletBalance += Number(amount);
// //     await dealer.save({ session });

// //     await WalletTransaction.create( 
// //       [
// //         {
// //           dealer: req.user.id,
// //           amount: Number(amount),
// //           type: "credit",
// //           reason: "deposit",
// //           description: "Wallet Recharge via Razorpay",
// //           transactionId: razorpay_payment_id,
// //           balanceAfter: dealer.walletBalance,
// //         },
// //       ],
// //       { session }
// //     );

// //     await session.commitTransaction();

// //     return res.status(200).json({
// //       success: true,
// //       message: "Wallet recharged successfully",
// //       newBalance: dealer.walletBalance,
// //     });
// //   } catch (err) {
// //     await session.abortTransaction();
// //     next(err);
// //   } finally {
// //     session.endSession();
// //   }
// // };
// // ============================================================
// // 12. WALLET — VERIFY PAYMENT & CREDIT WALLET (WITH 10% COUPON REWARD)
// // ============================================================
// // ============================================================
// // 12. WALLET — VERIFY PAYMENT & CREDIT WALLET (WITH REFERRAL & ADMIN COUPON SUPPORT)
// // ============================================================
// export const verifyWalletPayment = async (req, res, next) => {
//   const session = await mongoose.startSession();
//   session.startTransaction();

//   try {
//     const {
//       razorpay_order_id,
//       razorpay_payment_id,
//       razorpay_signature,
//       amount,
//       applyReward, // 🔥 Frontend se aayega true/false agar user ne 10% referral bonus apply kiya
//       couponId,    // 🔥 Frontend se aayega agar admin wala custom coupon apply kiya
//     } = req.body;

//     if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !amount) {
//       throw new ApiError(400, "Payment details incomplete");
//     }

//     // Verify signature
//     const sign = `${razorpay_order_id}|${razorpay_payment_id}`;
//     const expectedSign = crypto
//       .createHmac("sha256", process.env.RAZORPAY_SECRET)
//       .update(sign)
//       .digest("hex");

//     // Check duplicate payment
//     const existing = await WalletTransaction.findOne({
//       transactionId: razorpay_payment_id,
//     }).session(session);

//     if (existing) {
//       throw new ApiError(409, "Payment already processed");
//     }

//     const dealer = await User.findById(req.user.id).session(session);
//     if (!dealer) throw new ApiError(404, "Dealer not found");

//     let finalAmount = Number(amount);
//     let rewardDescription = "Wallet Recharge via Razorpay";

//     // =========================================================
//     // 🔥 1. 10% REFERRAL REWARD / COUPON LOGIC
//     // =========================================================
//     if (applyReward) {
//       const validReward = await Referral.findOne({
//         referrer: dealer._id,
//         status: "completed",
//         isRewardUsed: false,
//       }).session(session);

//       if (validReward) {
//         const bonusAmount = finalAmount * 0.10;
//         finalAmount += bonusAmount; 

//         validReward.isRewardUsed = true;
//         await validReward.save({ session });

//         rewardDescription = `Wallet Recharge via Razorpay (+10% Referral Reward Bonus)`;
//         console.log("🎁 10% Referral Reward applied and locked as TRUE in DB!");
//       }
//     }

//     // =========================================================
//     // 🔥 2. ADMIN ASSIGNED CUSTOM COUPON LOGIC
//     // =========================================================
//     if (couponId) {
//       const coupon = await Coupon.findOne({
//         _id: couponId,
//         assignedTo: dealer._id,
//         status: "active",
//       }).session(session);

//       if (coupon) {
//         const adminBonus = finalAmount * (coupon.discountPercent / 100);
//         finalAmount += adminBonus;

//         coupon.status = "used";
//         coupon.usedDate = new Date();
//         await coupon.save({ session });

//         rewardDescription = `Wallet Recharge via Razorpay (+${coupon.discountPercent}% Admin Coupon Bonus)`;
//         console.log(`🎟️ Admin Coupon (${coupon.code}) applied successfully!`);
//       }
//     }

//     // Wallet mein final amount (Original + Bonus agar apply hua toh) add karo
//     dealer.walletBalance += finalAmount;
//     await dealer.save({ session });

//     // Wallet transaction create karo
//     await WalletTransaction.create( 
//       [
//         {
//           dealer: req.user.id,
//           amount: finalAmount, // Total credited amount (with bonus)
//           type: "credit",
//           reason: "deposit",
//           description: rewardDescription,
//           transactionId: razorpay_payment_id,
//           balanceAfter: dealer.walletBalance,
//         },
//       ],
//       { session }
//     );

//     // =========================================================
//     // 🔥 PENDING TO COMPLETED REFERRAL LOGIC (For Referred Dealer)
//     // =========================================================
//     if (dealer.referredBy) {
//       const pendingReferral = await Referral.findOne({
//         referrer: dealer.referredBy,
//         referred: dealer._id,
//         status: "pending",
//       }).session(session);

//       if (pendingReferral) {
//         pendingReferral.status = "completed";
//         await pendingReferral.save({ session });
//         console.log("✅ Referral status successfully updated to COMPLETED!");
//       }
//     }
//     // =========================================================

//     await session.commitTransaction();

//     // 🔔 Admin notification: wallet recharge (transaction commit ke baad)
//     await notify({
//       role: "admin",
//       title: "Wallet Recharge",
//       message: `${dealer.fullName} ne ₹${Number(amount)} ka wallet recharge kiya`,
//       type: "wallet",
//       link: "/admin/dealers",
//     });

//     return res.status(200).json({
//       success: true,
//       message: "Wallet recharged successfully with bonus!",
//       newBalance: dealer.walletBalance,
//     });
//   } catch (err) {
//     await session.abortTransaction();
//     next(err);
//   } finally {
//     session.endSession();
//   }
// };

// // ============================================================
// // 13. NOTIFICATIONS — LIST
// // ============================================================
// export const getNotifications = async (req, res, next) => {
//   try {
//     // Agar Notification model hai toh use karen
//     // Import: import Notification from "../Models/notification.model.js";
//     const { page = 1, limit = 15 } = req.query;

//     try {
//       const Notification = mongoose.model("Notification");
//       const skip = (parseInt(page) - 1) * parseInt(limit);

//       const [notifications, total] = await Promise.all([
//         Notification.find({ dealerId: req.user.id })
//           .sort({ createdAt: -1 })
//           .skip(skip)
//           .limit(parseInt(limit))
//           .lean(),
//         Notification.countDocuments({ dealerId: req.user.id }),
//       ]);

//       return res.status(200).json({
//         success: true,
//         data: {
//           notifications,
//           pagination: {
//             total,
//             page: parseInt(page),
//             totalPages: Math.ceil(total / parseInt(limit)),
//           },
//         },
//       });
//     } catch {
//       // Notification model nahi registered — empty return
//       return res.status(200).json({
//         success: true,
//         data: { notifications: [], pagination: { total: 0, page: 1, totalPages: 0 } },
//       });
//     }
//   } catch (err) {
//     next(err);
//   }
// };

// // ============================================================
// // 14. NOTIFICATIONS — MARK ONE READ
// // ============================================================
// export const markNotificationRead = async (req, res, next) => {
//   try {
//     const Notification = mongoose.model("Notification");
//     const notification = await Notification.findOneAndUpdate(
//       { _id: req.params.id, dealerId: req.user.id },
//       { read: true },
//       { new: true }
//     );

//     if (!notification) throw new ApiError(404, "Notification not found");

//     return res.status(200).json({ success: true, message: "Marked as read" });
//   } catch (err) {
//     next(err);
//   }
// };




// // ============================================================
// // 15. NOTIFICATIONS — MARK ALL READ
// // ============================================================
// export const markAllNotificationsRead = async (req, res, next) => {
//   try {
//     const Notification = mongoose.model("Notification");
//     await Notification.updateMany(
//       { dealerId: req.user.id, read: false },
//       { read: true }
//     );

//     return res.status(200).json({ success: true, message: "All notifications marked as read" });
//   } catch (err) {
//     next(err);
//   }
// };



// // ============================================================
// // 16. NOTIFICATIONS — UNREAD COUNT
// // ============================================================
// export const getUnreadNotificationCount = async (req, res, next) => {
//   try {
//     const Notification = mongoose.model("Notification");
//     const count = await Notification.countDocuments({
//       dealerId: req.user.id,
//       read: false,
//     });

//     return res.status(200).json({ success: true, count });
//   } catch (err) {
//     // Model nahi toh 0 return karo
//     return res.status(200).json({ success: true, count: 0 });
//   }
// };


// export const approveRejectDealer = async (req, res, next) => {
//   try {
//     const { id } = req.params;
//     const { dealerStatus } = req.body;

//     if (!["approved", "rejected"].includes(dealerStatus)) {
//       throw new ApiError(400, "Invalid dealer status");
//     }

//     const dealer = await User.findOneAndUpdate(
//       { _id: id, role: "dealer" },
//       { dealerStatus },
//       { new: true }
//     ).select("fullName email dealerStatus");

//     if (!dealer) throw new ApiError(404, "Dealer not found");

//     res.status(200).json({
//       success: true,
//       message: `Dealer ${dealerStatus} successfully`,
//       data: dealer,
//     });
//   } catch (err) {
//     next(err);
//   }
// };



// export const getSingleDealer = async (req, res, next) => {
//   try {
//     const { id } = req.params;

//     const dealer = await User.findOne({ _id: id, role: "dealer" })
//       .select("-password")
//       .populate("country state city franchiseId");

//     if (!dealer) throw new ApiError(404, "Dealer not found");

//     res.status(200).json({
//       success: true,
//       data: dealer,
//     });
//   } catch (err) {
//     next(err);
//   }
// };


// export const manualWalletUpdate = async (req, res, next) => {
//   try {
//     const { id } = req.params;
//     const { amount, type, description } = req.body;

//     if (!amount || amount <= 0) {
//       throw new ApiError(400, "Amount must be greater than 0");
//     }

//     if (!["credit", "debit"].includes(type)) {
//       throw new ApiError(400, "Invalid wallet type");
//     }

//     const dealer = await User.findOne({ _id: id, role: "dealer" });
//     if (!dealer) throw new ApiError(404, "Dealer not found");

//     // 🔹 Debit validation
//     if (type === "debit" && dealer.walletBalance < amount) {
//       throw new ApiError(400, "Insufficient wallet balance");
//     }

//     // 🔹 Update wallet balance
//     if (type === "credit") {
//       dealer.walletBalance += amount;
//     } else {
//       dealer.walletBalance -= amount;
//     }

//     await dealer.save();

//     // 🔹 Create transaction
//     const transaction = await WalletTransaction.create({
//       dealer: id,
//       amount,
//       type,
//       reason: "admin_adjustment",
//       description,
//       balanceAfter: dealer.walletBalance, // 🔥 VERY IMPORTANT
//     });

//  // WHATSAPP: Notify the dealer with the "wallet_adjusted" template
//     // ₹{{1}} {{2}} in your wallet. Balance: ₹{{3}}
//     try {
//       if (dealer.phone) {
//         sendMessage(
//           dealer.phone,
//           "wallet_adjusted",
//           {
//             field_1: String(Number(amount)),                    // {{1}} amount (number only)
//             field_2: type === "credit" ? "credited" : "debited", // {{2}} credited / debited
//             field_3: String(dealer.walletBalance),              // {{3}} balance after adjustment
//           },
//           String(dealer._id)
//         ).catch((e) => console.error("wallet_adjusted WhatsApp error:", e.message));
//       } else {
//         console.warn("wallet_adjusted: dealer phone number not found");
//       }
//     } catch (e) {
//       console.error("wallet_adjusted WhatsApp preparation error:", e.message);
//     }



//     res.status(201).json({
//       success: true,
//       message: "Wallet updated successfully",
//       data: {
//         transaction,
//         walletBalance: dealer.walletBalance,
//       },
//     });
//   } catch (err) {
//     next(err);
//   }
// };



// export const deleteDealerByFranchise = async (req, res, next) => {
//   const { dealerId } = req.params;
//   const franchiseId = req.user.franchiseId;
//   console.log("Franchise ID from token:", franchiseId);
//   console.log("Dealer ID from params:", dealerId);
 
//   try {
//     const dealer = await User.findOneAndDelete({ _id: dealerId, franchiseId, role: "dealer" });
//     if (!dealer) return res.status(404).json({ message: "Dealer not found" });
 
 
//     if (dealer.profileImage) {
//       await deleteFileFromSpaces(dealer.profileImage);
//     }
 
//     // Franchise ke array se bhi nikal do
//     await Franchise.findByIdAndUpdate(franchiseId, { $pull: { assignedDealers: dealerId } });
 
//     return res.status(200).json({ success: true, message: "Dealer deleted" });
//   } catch (err) { next(err); }
// };



// export const getMyDealers = async (req, res, next) => {
//   try {
//     const franchiseId = req.user.franchiseId; // Token se nikala
 
//     // Wo saare Users dhundo jinka role dealer hai aur franchiseId match karti hai
//     const dealers = await User.find({ franchiseId, role: "dealer" })
//       .populate("city", "name") // City ka naam dikhane ke liye
//       .populate("state", "name")
//       .sort("-createdAt"); // Latest pehle
 
//     return res.status(200).json({
//       success: true,
//       count: dealers.length,
//       dealers,
//     });
//   } catch (err) {
//     next(err);
//   }
// };



// // export const registerdealer = async (req, res, next) => {
// //   const { fullName, email, phone, password, } = req.body;
 
// //   // Token se Franchise ID mili
// //   const franchiseIdFromToken = req.user ? req.user.franchiseId : null;
 
// //   let imageUrl = null;
 
// //   try {
// //     if (!franchiseIdFromToken) {
// //       throw new ApiError(401, "Unauthorized: Only Franchise can register a dealer.");
// //     }
 
// //     // 1. Database se Franchise ka data nikalein
// //     const franchiseData = await Franchise.findById(franchiseIdFromToken);
   
// //     if (!franchiseData) {
// //       throw new ApiError(404, "Franchise not found.");
// //     }
 
// //     // 2. Franchise ke profile se State aur City lein
// //     // Agar franchise ke paas multiple managedCities hain, toh hum pehli wali le sakte hain
// //     // Ya phir body se city ID lein aur check karein ki wo managedCities mein hai ya nahi.
   
// //     const stateId = franchiseData.state;
// //     const cityId = franchiseData.managedCities[0]; // Pehli managed city utha li
 
// //     // Check if email already exists
// //     const existingUser = await User.findOne({ email });
// //     if (existingUser) {
// //       throw new ApiError(409, "Email already exists.");
// //     }
 
// //     if (req.file) {
// //       imageUrl = await uploadFileToSpaces(req.file, "profile-images");
// //     }
 
// //     // 3. Create Dealer with Franchise's Location
// //     const dealer = await User.create({
// //       fullName,
// //       email,
// //       phone,
// //       password,
// //       country: franchiseData.country || null, // Franchise wala country
// //       state: stateId,                         // Franchise wala state
// //       city: cityId,                           // Franchise wali city
// //       franchiseId: franchiseIdFromToken,
// //       profileImage: imageUrl,
// //       role: "dealer",
// //     });
 
// //     // 4. Franchise model ke assignedDealers array mein is dealer ko add karein
// //     franchiseData.assignedDealers.push(dealer._id);
// //     await franchiseData.save();
 
// //     return res.status(201).json({
// //       success: true,
// //       message: "Dealer registered under your franchise successfully",
// //       dealer,
// //       token: dealer.getSignedJwtToken({
// //         franchiseId: dealer.franchiseId,
// //         dealerId: dealer._id
// //       }),
// //     });
 
// //   } catch (err) {
// //     if (imageUrl) await deleteFileFromSpaces(imageUrl);
// //     next(err);
// //   }
// // };


// export const registerdealer = async (req, res, next) => {
//   // 1. referralCode add kiya
//   const { fullName, email, phone, password, referralCode } = req.body;
 
//   const franchiseIdFromToken = req.user ? req.user.franchiseId : null;
//   let imageUrl = null;
 
//   try {
//     if (!franchiseIdFromToken) {
//       throw new ApiError(401, "Unauthorized: Only Franchise can register a dealer.");
//     }
 
//     const franchiseData = await Franchise.findById(franchiseIdFromToken);
//     if (!franchiseData) throw new ApiError(404, "Franchise not found.");
 
//     const existingUser = await User.findOne({ email });
//     if (existingUser) throw new ApiError(409, "Email already exists.");
 
//     if (req.file) {
//       imageUrl = await uploadFileToSpaces(req.file, "profile-images");
//     }
 
//     // 2. Create Dealer
//     const dealer = await User.create({
//       fullName,
//       email,
//       phone,
//       password,
//       country: franchiseData.country || null,
//       state: franchiseData.state,
//       city: franchiseData.managedCities[0],
//       franchiseId: franchiseIdFromToken,
//       profileImage: imageUrl,
//       role: "dealer",
//       referralCode: "J2C-" + Math.random().toString(36).substr(2, 6).toUpperCase() // Dealer ka apna code
//     });
 
//     // 3. Referral Logic (Agar code diya hai)
//     if (referralCode) {
//         // Dealer A dhundho jiska ye code hai
//         const referrer = await User.findOne({ referralCode: referralCode });
//         if (referrer) {
//             await Referral.create({
//                 referrer: referrer._id, // Dealer A
//                 referred: dealer._id,   // Dealer B (Naya)
//                 status: "pending"
//             });
//             // Optional: User model mein referredBy update kar sakte hain
//             dealer.referredBy = referrer._id;
//             await dealer.save();
//         }
//     }
 
//     franchiseData.assignedDealers.push(dealer._id);
//     await franchiseData.save();

//     // 🔔 Admin notification: new dealer
//     await notify({
//       role: "admin",
//       title: "New Dealer",
//       message: `${dealer.fullName} ko ${franchiseData.fullName} ne add kiya`,
//       type: "dealer",
//       link: "/admin/dealers",
//     });
 
//     return res.status(201).json({
//       success: true,
//       message: "Dealer registered successfully",
//       dealer,
//       token: dealer.getSignedJwtToken({
//         franchiseId: dealer.franchiseId,
//         dealerId: dealer._id
//       }),
//     });
 
//   } catch (err) {
//     if (imageUrl) await deleteFileFromSpaces(imageUrl);
//     next(err);
//   }
// };

// //withouit OTP
// // export const updateDealerByFranchise = async (req, res, next) => {
// //   const { dealerId } = req.params; // URL se dealer ki ID
// //   const { fullName, phone, pincode, isActive } = req.body;
// //   const franchiseId = req.user.franchiseId;
 
// //   try {
// //     // Pehle check karo ki ye dealer isi franchise ka hai ya nahi (Security)
// //     let dealer = await User.findOne({ _id: dealerId, franchiseId, role: "dealer" });
 
// //     if (!dealer) {
// //       return res.status(404).json({ message: "Dealer not found or not authorized" });
// //     }
 
// //     // Agar image update karni hai
// //     let imageUrl = dealer.profileImage;
// //     if (req.file) {
// //       // Purani image delete karo (agar hai to)
// //       if (dealer.profileImage) await deleteFileFromSpaces(dealer.profileImage);
// //       // Nayi image upload karo
// //       imageUrl = await uploadFileToSpaces(req.file, "profile-images");
// //     }
 
// //     // Data update karein
// //     const updatedData = {
// //       fullName: fullName || dealer.fullName,
// //       phone: phone || dealer.phone,
// //       pincode: pincode || dealer.pincode,
// //       isActive: isActive !== undefined ? isActive : dealer.isActive, // Block/Unblock
// //       profileImage: imageUrl
// //     };
 
// //     dealer = await User.findByIdAndUpdate(dealerId, updatedData, {
// //       new: true,
// //       runValidators: true,
// //     });
 
// //     return res.status(200).json({
// //       success: true,
// //       message: "Dealer updated successfully",
// //       dealer,
// //     });
// //   } catch (err) {
// //     next(err);
// //   }
// // };  
// //With otp
// export const updateDealerByFranchise = async (req, res, next) => {
//   const { dealerId } = req.params; // URL se dealer ki ID
//   const { fullName, phone, pincode, isActive } = req.body;
//   const franchiseId = req.user.franchiseId;
 
//   try {
//     // Pehle check karo ki ye dealer isi franchise ka hai ya nahi (Security)
//     let dealer = await User.findOne({ _id: dealerId, franchiseId, role: "dealer" });
 
//     if (!dealer) {
//       return res.status(404).json({ message: "Dealer not found or not authorized" });
//     }

//     // Purana status yaad rakho (WhatsApp ke liye)
//     const previousIsActive = dealer.isActive;
 
//     // Agar image update karni hai
//     let imageUrl = dealer.profileImage;
//     if (req.file) {
//       // Purani image delete karo (agar hai to)
//       if (dealer.profileImage) await deleteFileFromSpaces(dealer.profileImage);
//       // Nayi image upload karo
//       imageUrl = await uploadFileToSpaces(req.file, "profile-images");
//     }

//     // isActive ko boolean me convert karo ("true"/"false" string bhi chalega)
//     let finalIsActive = dealer.isActive;
//     if (isActive !== undefined) {
//       finalIsActive = isActive === true || isActive === "true";
//     }
 
//     // Data update karein
//     const updatedData = {
//       fullName: fullName || dealer.fullName,
//       phone: phone || dealer.phone,
//       pincode: pincode || dealer.pincode,
//       isActive: finalIsActive, // Block/Unblock
//       profileImage: imageUrl
//     };
 
//     dealer = await User.findByIdAndUpdate(dealerId, updatedData, {
//       new: true,
//       runValidators: true,
//     });

//     // WHATSAPP: Notify the dealer with the "account_status" template
//     // Your account has been {{1}}. (only when the status actually changed)
//     try {
//       if (finalIsActive !== previousIsActive) {
//         if (dealer.phone) {
//           sendMessage(
//             dealer.phone,
//             "account_status",
//             {
//               field_1: finalIsActive ? "activated" : "blocked", // {{1}}
//             },
//             String(dealer._id)
//           ).catch((e) => console.error("account_status WhatsApp error:", e.message));
//         } else {
//           console.warn("account_status: dealer phone number not found");
//         }
//       }
//     } catch (e) {
//       console.error("account_status WhatsApp preparation error:", e.message);
//     }
 
//     return res.status(200).json({
//       success: true,
//       message: "Dealer updated successfully",
//       dealer,
//     });
//   } catch (err) {
//     next(err);
//   }
// };

// export const getMyReferrals = async (req, res, next) => {
//   try {
//     const referrals = await Referral.find({ referrer: req.user.id })
//       .populate("referred", "fullName email") // Referred dealer ki info
//       .sort({ createdAt: -1 });

//     res.status(200).json({ success: true, data: referrals });
//   } catch (err) {
//     next(err);
//   }
// };




// // ============================================================
// // 🔥 CHECK AVAILABLE 10% REFERRAL REWARD FOR DEALER
// // ============================================================
// export const getAvailableReward = async (req, res, next) => {
//   try {
//     const dealerId = req.user.id;

//     // Check karo kya koi aisa referral hai jo "completed" ho gaya hai par uska reward abhi use nahi hua
//     const availableReward = await Referral.findOne({
//       referrer: dealerId,
//       status: "completed",
//       isRewardUsed: false,
//     });

//     if (availableReward) {
//       return res.status(200).json({
//         success: true,
//         hasReward: true,
//         discountPercent: 10, // 10% Extra/Discount
//         message: "Congratulations! You have earned a 10% referral reward.",
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       hasReward: false,
//       message: "No active reward available.",
//     });
//   } catch (err) {
//     next(err);
//   }
// };



// // // ============================================================
// // // TESTING FOR NOTIFICATION 2ND
// // // ============================================================

import User from "../Models/user.model.js";
import notify from "../Utils/notify.js";
import WalletTransaction from "../Models/walletTransaction.model.js";
import Lead from "../Models/lead.model.js";
import { uploadFileToSpaces, deleteFileFromSpaces } from "../Services/s3Service.js";
import { ApiError } from "../Utils/apiError.js";
import mongoose from "mongoose";
import Razorpay from "razorpay";
import crypto from "crypto";
import Referral from "../Models/Referral.js";
import Franchise from "../Models/franchise.model.js";
import Coupon from "../Models/coupon.model.js"; 
import { sendMessage } from "../Utils/otpUtils.js";
// Notification model — agar nahi hai toh neeche schema bhi diya hai
// import Notification from "../Models/notification.model.js";

// ============================================================
// Razorpay Instance
// ============================================================
const razorpayInstance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_SECRET,
});

// ============================================================
// 1. AUTH — LOGIN
// ============================================================
export const loginDealer = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new ApiError(400, "Email and password are required");
    }

    const dealer = await User.findOne({ email }).select("+password");

    if (!dealer || dealer.role !== "dealer") {
      throw new ApiError(401, "Invalid credentials");
    }

    if (!dealer.isActive) {
      throw new ApiError(403, "Your account has been blocked. Contact support.");
    }

    const match = await dealer.comparePassword(password);
    if (!match) throw new ApiError(401, "Invalid credentials");

    const token = dealer.getSignedJwtToken({
      franchiseId: dealer.franchiseId,
      dealerId: dealer._id,
    });

    const dealerData = dealer.toObject();
    delete dealerData.password;

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      dealer: dealerData,
    });
  } catch (err) {
    next(err);
  }
};

// ============================================================
// 2. PROFILE — GET
// ============================================================
export const getDealerProfile = async (req, res, next) => {
  try {
    const dealer = await User.findById(req.user.id)
      .select("-password")
      .populate("city", "name")
      .populate("state", "name")
      .populate("country", "name")
      .populate("franchiseId", "name");

    if (!dealer) throw new ApiError(404, "Dealer not found");

    return res.status(200).json({
      success: true,
      data: dealer,
    });
  } catch (err) {
    next(err);
  }
};

// ============================================================
// 3. PROFILE — UPDATE
// ============================================================
// export const updateDealerProfile = async (req, res, next) => {
//   try {
//     const allowedFields = ["fullName", "phone", "pincode"];
//     const updateData = {};

//     allowedFields.forEach((field) => {
//       if (req.body[field] !== undefined && req.body[field] !== "") {
//         updateData[field] = req.body[field];
//       }
//     });

//     const dealer = await User.findByIdAndUpdate(req.user.id, updateData, {
//       new: true,
//       runValidators: true,
//     }).select("-password");

//     if (!dealer) throw new ApiError(404, "Dealer not found");

//     return res.status(200).json({
//       success: true,
//       message: "Profile updated successfully",
//       data: dealer,
//     });
//   } catch (err) {
//     next(err);
//   }
// };
export const updateDealerProfile = async (req, res, next) => {
  try {
    const allowedFields = [
      "fullName", "phone", "pincode", "firmName", "shopName", 
      "gst", "pan", "experience", "specialization", "businessType",
      "address", "serviceAreas", "accountHolder", "bankName", 
      "accountNumber", "ifsc", "branch", "accountType"
    ];

    const updateData = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    const dealer = await User.findByIdAndUpdate(req.user.id, updateData, {
      new: true,
      runValidators: true,
    }).select("-password");

    if (!dealer) throw new ApiError(404, "Dealer not found");

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: dealer,
    });
  } catch (err) {
    next(err);
  }
};

// ============================================================
// 4. PROFILE — CHANGE PASSWORD
// ============================================================
export const changePassword = async (req, res, next) => {
  try {
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      throw new ApiError(400, "Old and new password are required");
    }

    if (newPassword.length < 8) {
      throw new ApiError(400, "New password must be at least 8 characters");
    }

    const dealer = await User.findById(req.user.id).select("+password");
    if (!dealer) throw new ApiError(404, "Dealer not found");

    const match = await dealer.comparePassword(oldPassword);
    if (!match) throw new ApiError(400, "Old password is incorrect");

    dealer.password = newPassword; // pre-save hook will hash it
    await dealer.save();

    // WHATSAPP: Dealer ko "password_changed" (koi variable nahi)
    if (dealer.phone) {
      sendMessage(dealer.phone, "password_changed", {}, String(dealer._id))
        .catch((e) => console.error("password_changed WhatsApp error:", e.message));
    } else {
      console.warn("password_changed: dealer phone number not found");
    }

    return res.status(200).json({
      success: true,
      message: "Password changed successfully",
    });
  } catch (err) {
    next(err);
  }
};

// ============================================================
// 5. PROFILE — UPLOAD LOGO
// ============================================================
export const uploadProfileLogo = async (req, res, next) => {
  let imageUrl = null;
  try {
    if (!req.file) throw new ApiError(400, "No image file provided");

    const dealer = await User.findById(req.user.id);
    if (!dealer) throw new ApiError(404, "Dealer not found");

    // Delete old image
    if (dealer.profileImage) {
      await deleteFileFromSpaces(dealer.profileImage);
    }

    imageUrl = await uploadFileToSpaces(req.file, "dealer-logos");

    dealer.profileImage = imageUrl;
    await dealer.save();

    return res.status(200).json({
      success: true,
      message: "Logo uploaded successfully",
      url: imageUrl,
    });
  } catch (err) {
    if (imageUrl) await deleteFileFromSpaces(imageUrl);
    next(err);
  }
};

// ============================================================
// 6. DASHBOARD — STATS
// ============================================================
export const getDashboardStats = async (req, res, next) => {
  try {
    const dealerId = new mongoose.Types.ObjectId(req.user.id);

    // Wallet balance
    const dealer = await User.findById(req.user.id).select("walletBalance");

    // Total leads purchased (unique leads where this dealer is in purchasedBy)
    const totalLeadsPurchased = await Lead.countDocuments({
      "purchasedBy.dealerId": dealerId,
    });

    // Leads with dealStatus tracking — from Lead purchasedBy entries
    // We track "deal closed" via a separate DealStatus field on the purchase record
    // Using DealStatus model if exists, else count from Lead notes (basic approach)
    // Since no separate DealStatus model, we use Lead.purchasedBy count for now
    const availableLeads = await Lead.countDocuments({
      status: "available",
      isActive: true,
      "purchasedBy.dealerId": { $ne: dealerId },
    });

    // Monthly spend
    const startOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    const monthlySpendResult = await WalletTransaction.aggregate([
      {
        $match: {
          dealer: dealerId,
          type: "debit",
          createdAt: { $gte: startOfMonth },
        },
      },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const monthlySpend = monthlySpendResult[0]?.total || 0;

    return res.status(200).json({
      success: true,
      data: {
        walletBalance: dealer.walletBalance || 0,
        totalLeadsPurchased,
        availableLeads,
        monthlySpend,
        dealsClosed: 0,       // Extend when DealStatus model added
        conversionRate: 0,    // Extend when DealStatus model added
      },
    });
  } catch (err) {
    next(err);
  }
};

// ============================================================
// 7. DASHBOARD — RECENT ACTIVITY
// ============================================================
export const getRecentActivity = async (req, res, next) => {
  try {
    const dealerId = new mongoose.Types.ObjectId(req.user.id);

    // Recent wallet transactions
    const recentTransactions = await WalletTransaction.find({ dealer: dealerId })
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    // Recently purchased leads
    const recentLeads = await Lead.find({ "purchasedBy.dealerId": dealerId })
      .sort({ "purchasedBy.purchaseDate": -1 })
      .limit(5)
      .select("title name city price purchasedBy createdAt")
      .lean();

    return res.status(200).json({
      success: true,
      data: {
        recentTransactions,
        recentLeads,
      },
    });
  } catch (err) {
    next(err);
  }
};

// ============================================================
// 8. DASHBOARD — CHART DATA
// ============================================================
export const getDashboardChartData = async (req, res, next) => {
  try {
    const dealerId = new mongoose.Types.ObjectId(req.user.id);
    const { range = "monthly" } = req.query;

    let groupBy, dateFrom;

    const now = new Date();

    if (range === "weekly") {
      dateFrom = new Date(now.setDate(now.getDate() - 7));
      groupBy = {
        year: { $year: "$createdAt" },
        month: { $month: "$createdAt" },
        day: { $dayOfMonth: "$createdAt" },
      };
    } else if (range === "yearly") {
      dateFrom = new Date(new Date().getFullYear() - 1, 0, 1);
      groupBy = {
        year: { $year: "$createdAt" },
        month: { $month: "$createdAt" },
      };
    } else {
      // monthly (default) — last 6 months
      dateFrom = new Date(new Date().setMonth(new Date().getMonth() - 6));
      groupBy = {
        year: { $year: "$createdAt" },
        month: { $month: "$createdAt" },
      };
    }

    // Leads purchased per period
    const leadsPurchasedData = await Lead.aggregate([
      {
        $match: {
          "purchasedBy.dealerId": dealerId,
          createdAt: { $gte: dateFrom },
        },
      },
      {
        $group: {
          _id: groupBy,
          count: { $sum: 1 },
        },
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } },
    ]);

    return res.status(200).json({
      success: true,
      data: {
        range,
        leadsPurchased: leadsPurchasedData,
        dealsClosed: [], // Extend when deal tracking added
      },
    });
  } catch (err) {
    next(err);
  }
};

// ============================================================
// 9. WALLET — GET BALANCE + SUMMARY
// ============================================================
export const getWalletBalance = async (req, res, next) => {
  try {
    const dealerId = new mongoose.Types.ObjectId(req.user.id);

    const dealer = await User.findById(req.user.id).select("walletBalance");

    // Total credited & debited
    const summary = await WalletTransaction.aggregate([
      { $match: { dealer: dealerId } },
      {
        $group: {
          _id: "$type",
          total: { $sum: "$amount" },
        },
      },
    ]);

    let totalCredited = 0;
    let totalSpent = 0;

    summary.forEach((s) => {
      if (s._id === "credit") totalCredited = s.total;
      if (s._id === "debit") totalSpent = s.total;
    });

    return res.status(200).json({
      success: true,
      data: {
        balance: dealer.walletBalance || 0,
        totalCredited,
        totalSpent,
      },
    });
  } catch (err) {
    next(err);
  }
};

// ============================================================
// 10. WALLET — TRANSACTION HISTORY
// ============================================================
export const getWalletTransactions = async (req, res, next) => {
  try {
    const dealerId = new mongoose.Types.ObjectId(req.user.id);
    const { type, page = 1, limit = 10 } = req.query;

    const query = { dealer: dealerId };
    if (type && ["credit", "debit"].includes(type)) {
      query.type = type;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [transactions, total] = await Promise.all([
      WalletTransaction.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      WalletTransaction.countDocuments(query),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        transactions,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(total / parseInt(limit)),
        },
      },
    });
  } catch (err) {
    next(err);
  }
};

// ============================================================
// 11. WALLET — CREATE RAZORPAY ORDER
// ============================================================
export const createWalletOrder = async (req, res, next) => {
  try {
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      throw new ApiError(400, "Valid amount is required");
    }

    const order = await razorpayInstance.orders.create({
  amount: Math.round(amount * 100),
  currency: "INR",
  receipt: `wlt_${Date.now()}`,
});
    return res.status(200).json({
      success: true,
      orderId: order.id,
      amount,
      currency: "INR",
      key: process.env.RAZORPAY_KEY_ID,
    });
  } catch (err) {
  console.log("RAZORPAY ERROR:", err);
  next(err);
}
};

// ============================================================
// 12. WALLET — VERIFY PAYMENT & CREDIT WALLET
// ============================================================
// export const verifyWalletPayment = async (req, res, next) => {
//   const session = await mongoose.startSession();
//   session.startTransaction();

//   try {
//     const {
//       razorpay_order_id,
//       razorpay_payment_id,
//       razorpay_signature,
//       amount,
//     } = req.body;

//     if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !amount) {
//       throw new ApiError(400, "Payment details incomplete");
//     }

//     // Verify signature
//     const sign = `${razorpay_order_id}|${razorpay_payment_id}`;
//     const expectedSign = crypto
//       .createHmac("sha256", process.env.RAZORPAY_SECRET)
//       .update(sign)
//       .digest("hex");

//     // if (expectedSign !== razorpay_signature) {
//     //   throw new ApiError(400, "Invalid payment signature");
//     // }

//     // Check duplicate payment
//     const existing = await WalletTransaction.findOne({
//       transactionId: razorpay_payment_id,
//     }).session(session);

//     if (existing) {
//       throw new ApiError(409, "Payment already processed");
//     }

//     const dealer = await User.findById(req.user.id).session(session);
//     if (!dealer) throw new ApiError(404, "Dealer not found");

//     dealer.walletBalance += Number(amount);
//     await dealer.save({ session });

//     await WalletTransaction.create( 
//       [
//         {
//           dealer: req.user.id,
//           amount: Number(amount),
//           type: "credit",
//           reason: "deposit",
//           description: "Wallet Recharge via Razorpay",
//           transactionId: razorpay_payment_id,
//           balanceAfter: dealer.walletBalance,
//         },
//       ],
//       { session }
//     );

//     await session.commitTransaction();

//     return res.status(200).json({
//       success: true,
//       message: "Wallet recharged successfully",
//       newBalance: dealer.walletBalance,
//     });
//   } catch (err) {
//     await session.abortTransaction();
//     next(err);
//   } finally {
//     session.endSession();
//   }
// };
// ============================================================
// 12. WALLET — VERIFY PAYMENT & CREDIT WALLET (WITH 10% COUPON REWARD)
// ============================================================
// ============================================================
// 12. WALLET — VERIFY PAYMENT & CREDIT WALLET (WITH REFERRAL & ADMIN COUPON SUPPORT)
// ============================================================
export const verifyWalletPayment = async (req, res, next) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      amount,
      applyReward, // 🔥 Frontend se aayega true/false agar user ne 10% referral bonus apply kiya
      couponId,    // 🔥 Frontend se aayega agar admin wala custom coupon apply kiya
    } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !amount) {
      throw new ApiError(400, "Payment details incomplete");
    }

    // Verify signature
    const sign = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSign = crypto
      .createHmac("sha256", process.env.RAZORPAY_SECRET)
      .update(sign)
      .digest("hex");

    // Check duplicate payment
    const existing = await WalletTransaction.findOne({
      transactionId: razorpay_payment_id,
    }).session(session);

    if (existing) {
      throw new ApiError(409, "Payment already processed");
    }

    const dealer = await User.findById(req.user.id).session(session);
    if (!dealer) throw new ApiError(404, "Dealer not found");

    let finalAmount = Number(amount);
    let rewardDescription = "Wallet Recharge via Razorpay";
    let referralCompletedFor = null;

    
    // =========================================================
    // 🔥 1. 10% REFERRAL REWARD / COUPON LOGIC
    // =========================================================
    if (applyReward) {
      const validReward = await Referral.findOne({
        referrer: dealer._id,
        status: "completed",
        isRewardUsed: false,
      }).session(session);

      if (validReward) {
        const bonusAmount = finalAmount * 0.10;
        finalAmount += bonusAmount; 

        validReward.isRewardUsed = true;
        await validReward.save({ session });

        rewardDescription = `Wallet Recharge via Razorpay (+10% Referral Reward Bonus)`;
        console.log("🎁 10% Referral Reward applied and locked as TRUE in DB!");
      }
    }

    // =========================================================
    // 🔥 2. ADMIN ASSIGNED CUSTOM COUPON LOGIC
    // =========================================================
    if (couponId) {
      const coupon = await Coupon.findOne({
        _id: couponId,
        assignedTo: dealer._id,
        status: "active",
      }).session(session);

      if (coupon) {
        const adminBonus = finalAmount * (coupon.discountPercent / 100);
        finalAmount += adminBonus;

        coupon.status = "used";
        coupon.usedDate = new Date();
        await coupon.save({ session });

        rewardDescription = `Wallet Recharge via Razorpay (+${coupon.discountPercent}% Admin Coupon Bonus)`;
        console.log(`🎟️ Admin Coupon (${coupon.code}) applied successfully!`);
      }
    }

    // Wallet mein final amount (Original + Bonus agar apply hua toh) add karo
    dealer.walletBalance += finalAmount;
    await dealer.save({ session });

    // Wallet transaction create karo
    await WalletTransaction.create( 
      [
        {
          dealer: req.user.id,
          amount: finalAmount, // Total credited amount (with bonus)
          type: "credit",
          reason: "deposit",
          description: rewardDescription,
          transactionId: razorpay_payment_id,
          balanceAfter: dealer.walletBalance,
        },
      ],
      { session }
    );

    // =========================================================
    // 🔥 PENDING TO COMPLETED REFERRAL LOGIC (For Referred Dealer)
    // =========================================================
    if (dealer.referredBy) {
      const pendingReferral = await Referral.findOne({
        referrer: dealer.referredBy,
        referred: dealer._id,
        status: "pending",
      }).session(session);

      if (pendingReferral) {
        pendingReferral.status = "completed";
        referralCompletedFor = dealer.referredBy;
        await pendingReferral.save({ session });
        referralCompletedFor = dealer.referredBy;
        console.log("✅ Referral status successfully updated to COMPLETED!");
      }
    }
    // =========================================================

    await session.commitTransaction();

    // 🔔 Admin notification: wallet recharge (transaction commit ke baad)
    await notify({
      role: "admin",
      title: "Wallet Recharge",
      message: `${dealer.fullName} ne ₹${Number(amount)} ka wallet recharge kiya`,
      type: "wallet",
      link: "/admin/dealers",
    });

    // 🔔 Dealer notification: apna recharge successful
    await notify({
      role: "dealer",
      userId: dealer._id,
      title: "Wallet Recharged",
      message:
        Number(finalAmount) > Number(amount)
          ? `₹${Number(amount)} recharge hua, bonus ke saath ₹${Number(finalAmount)} wallet me jode`
          : `₹${Number(finalAmount)} aapke wallet me jode gaye`,
      type: "wallet",
      link: "/wallet",
    });


    // WHATSAPP: Dealer ko "wallet_recharged"
    // ₹{{1}} wallet me add hua{{2}}. Balance: ₹{{3}}
    if (dealer.phone) {
      const bonusValue = Math.round((Number(finalAmount) - Number(amount)) * 100) / 100;
      const bonusText = bonusValue > 0 ? ` (+₹${bonusValue} bonus)` : " (no bonus)";
      const balanceText = String(Math.round(Number(dealer.walletBalance) * 100) / 100);

      sendMessage(
        dealer.phone,
        "wallet_recharged",
        {
          field_1: String(Number(amount)), // {{1}} amount paid
          field_2: bonusText,              // {{2}} bonus text (shuru me space)
          field_3: balanceText,            // {{3}} balance after recharge
        },
        String(dealer._id)
      ).catch((e) => console.error("wallet_recharged WhatsApp error:", e.message));
    } else {
      console.warn("wallet_recharged: dealer phone number not found");
    }

    // 🔔 Referrer dealer ko: referred dealer ka pehla recharge hua
    if (referralCompletedFor) {
      await notify({
        role: "dealer",
        userId: referralCompletedFor,
        title: "Referral Completed",
        message: `${dealer.fullName} ne pehla recharge kiya, aapka referral complete ho gaya`,
        type: "referral",
        link: "/wallet",
      });
    }

    // WHATSAPP: Notify the referrer dealer with "referral_reward"
    if (referralCompletedFor) {
      try {
        const referrer = await User.findById(referralCompletedFor).select("phone");
        if (referrer?.phone) {
          sendMessage(
            referrer.phone,
            "referral_reward",
            {
              field_1: String(dealer.fullName || "Dealer").replace(/\s+/g, " ").trim(),
            },
            String(referrer._id)
          ).catch((e) => console.error("referral_reward WhatsApp error:", e.message));
        } else {
          console.warn("referral_reward: referrer phone number not found");
        }
      } catch (e) {
        console.error("referral_reward WhatsApp preparation error:", e.message);
      }
    }

    return res.status(200).json({
      success: true,
      message: "Wallet recharged successfully with bonus!",
      newBalance: dealer.walletBalance,
    });
  } catch (err) {
    await session.abortTransaction();
    next(err);
  } finally {
    session.endSession();
  }
};

// ============================================================
// 13. NOTIFICATIONS — LIST
// ============================================================
export const getNotifications = async (req, res, next) => {
  try {
    // Agar Notification model hai toh use karen
    // Import: import Notification from "../Models/notification.model.js";
    const { page = 1, limit = 15 } = req.query;

    try {
      const Notification = mongoose.model("Notification");
      const skip = (parseInt(page) - 1) * parseInt(limit);

      const [notifications, total] = await Promise.all([
        Notification.find({ dealerId: req.user.id })
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(parseInt(limit))
          .lean(),
        Notification.countDocuments({ dealerId: req.user.id }),
      ]);

      return res.status(200).json({
        success: true,
        data: {
          notifications,
          pagination: {
            total,
            page: parseInt(page),
            totalPages: Math.ceil(total / parseInt(limit)),
          },
        },
      });
    } catch {
      // Notification model nahi registered — empty return
      return res.status(200).json({
        success: true,
        data: { notifications: [], pagination: { total: 0, page: 1, totalPages: 0 } },
      });
    }
  } catch (err) {
    next(err);
  }
};

// ============================================================
// 14. NOTIFICATIONS — MARK ONE READ
// ============================================================
export const markNotificationRead = async (req, res, next) => {
  try {
    const Notification = mongoose.model("Notification");
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, dealerId: req.user.id },
      { read: true },
      { new: true }
    );

    if (!notification) throw new ApiError(404, "Notification not found");

    return res.status(200).json({ success: true, message: "Marked as read" });
  } catch (err) {
    next(err);
  }
};




// ============================================================
// 15. NOTIFICATIONS — MARK ALL READ
// ============================================================
export const markAllNotificationsRead = async (req, res, next) => {
  try {
    const Notification = mongoose.model("Notification");
    await Notification.updateMany(
      { dealerId: req.user.id, read: false },
      { read: true }
    );

    return res.status(200).json({ success: true, message: "All notifications marked as read" });
  } catch (err) {
    next(err);
  }
};



// ============================================================
// 16. NOTIFICATIONS — UNREAD COUNT
// ============================================================
export const getUnreadNotificationCount = async (req, res, next) => {
  try {
    const Notification = mongoose.model("Notification");
    const count = await Notification.countDocuments({
      dealerId: req.user.id,
      read: false,
    });

    return res.status(200).json({ success: true, count });
  } catch (err) {
    // Model nahi toh 0 return karo
    return res.status(200).json({ success: true, count: 0 });
  }
};


export const approveRejectDealer = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { dealerStatus } = req.body;

    if (!["approved", "rejected"].includes(dealerStatus)) {
      throw new ApiError(400, "Invalid dealer status");
    }

    const dealer = await User.findOneAndUpdate(
      { _id: id, role: "dealer" },
      { dealerStatus },
      { new: true }
    ).select("fullName email dealerStatus");

    if (!dealer) throw new ApiError(404, "Dealer not found");

    res.status(200).json({
      success: true,
      message: `Dealer ${dealerStatus} successfully`,
      data: dealer,
    });
  } catch (err) {
    next(err);
  }
};



export const getSingleDealer = async (req, res, next) => {
  try {
    const { id } = req.params;

    const dealer = await User.findOne({ _id: id, role: "dealer" })
      .select("-password")
      .populate("country state city franchiseId");

    if (!dealer) throw new ApiError(404, "Dealer not found");

    res.status(200).json({
      success: true,
      data: dealer,
    });
  } catch (err) {
    next(err);
  }
};


export const manualWalletUpdate = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { amount, type, description } = req.body;

    if (!amount || amount <= 0) {
      throw new ApiError(400, "Amount must be greater than 0");
    }

    if (!["credit", "debit"].includes(type)) {
      throw new ApiError(400, "Invalid wallet type");
    }

    const dealer = await User.findOne({ _id: id, role: "dealer" });
    if (!dealer) throw new ApiError(404, "Dealer not found");

    // 🔹 Debit validation
    if (type === "debit" && dealer.walletBalance < amount) {
      throw new ApiError(400, "Insufficient wallet balance");
    }

    // 🔹 Update wallet balance
    if (type === "credit") {
      dealer.walletBalance += amount;
    } else {
      dealer.walletBalance -= amount;
    }

    await dealer.save();

    // 🔹 Create transaction
    const transaction = await WalletTransaction.create({
      dealer: id,
      amount,
      type,
      reason: "admin_adjustment",
      description,
      balanceAfter: dealer.walletBalance, // 🔥 VERY IMPORTANT
    });

    // 🔔 Dealer notification: admin ne wallet adjust kiya
    await notify({
      role: "dealer",
      userId: dealer._id,
      title: type === "credit" ? "Wallet Credited" : "Wallet Debited",
      message:
        type === "credit"
          ? `Admin ne aapke wallet me ₹${amount} jode${description ? ` (${description})` : ""}`
          : `Admin ne aapke wallet se ₹${amount} kate${description ? ` (${description})` : ""}`,
      type: "wallet",
      link: "/wallet",
    });

    // WHATSAPP: Dealer ko "wallet_adjusted"
    // Aapke wallet me ₹{{1}} {{2}} hua. Balance: ₹{{3}}
    if (dealer.phone) {
      sendMessage(
        dealer.phone,
        "wallet_adjusted",
        {
          field_1: String(Number(amount)),                     // {{1}} amount (sirf number)
          field_2: type === "credit" ? "credited" : "debited", // {{2}} credited / debited
          field_3: String(dealer.walletBalance),               // {{3}} balance (adjustment ke baad)
        },
        String(dealer._id)
      ).catch((e) => console.error("wallet_adjusted WhatsApp error:", e.message));
    } else {
      console.warn("wallet_adjusted: dealer phone number not found");
    }



    res.status(201).json({
      success: true,
      message: "Wallet updated successfully",
      data: {
        transaction,
        walletBalance: dealer.walletBalance,
      },
    });
  } catch (err) {
    next(err);
  }
};



export const deleteDealerByFranchise = async (req, res, next) => {
  const { dealerId } = req.params;
  const franchiseId = req.user.franchiseId;
  console.log("Franchise ID from token:", franchiseId);
  console.log("Dealer ID from params:", dealerId);
 
  try {
    const dealer = await User.findOneAndDelete({ _id: dealerId, franchiseId, role: "dealer" });
    if (!dealer) return res.status(404).json({ message: "Dealer not found" });
 
 
    if (dealer.profileImage) {
      await deleteFileFromSpaces(dealer.profileImage);
    }
 
    // Franchise ke array se bhi nikal do
    await Franchise.findByIdAndUpdate(franchiseId, { $pull: { assignedDealers: dealerId } });
 
    return res.status(200).json({ success: true, message: "Dealer deleted" });
  } catch (err) { next(err); }
};



export const getMyDealers = async (req, res, next) => {
  try {
    const franchiseId = req.user.franchiseId; // Token se nikala
 
    // Wo saare Users dhundo jinka role dealer hai aur franchiseId match karti hai
    const dealers = await User.find({ franchiseId, role: "dealer" })
      .populate("city", "name") // City ka naam dikhane ke liye
      .populate("state", "name")
      .sort("-createdAt"); // Latest pehle
 
    return res.status(200).json({
      success: true,
      count: dealers.length,
      dealers,
    });
  } catch (err) {
    next(err);
  }
};



// export const registerdealer = async (req, res, next) => {
//   const { fullName, email, phone, password, } = req.body;
 
//   // Token se Franchise ID mili
//   const franchiseIdFromToken = req.user ? req.user.franchiseId : null;
 
//   let imageUrl = null;
 
//   try {
//     if (!franchiseIdFromToken) {
//       throw new ApiError(401, "Unauthorized: Only Franchise can register a dealer.");
//     }
 
//     // 1. Database se Franchise ka data nikalein
//     const franchiseData = await Franchise.findById(franchiseIdFromToken);
   
//     if (!franchiseData) {
//       throw new ApiError(404, "Franchise not found.");
//     }
 
//     // 2. Franchise ke profile se State aur City lein
//     // Agar franchise ke paas multiple managedCities hain, toh hum pehli wali le sakte hain
//     // Ya phir body se city ID lein aur check karein ki wo managedCities mein hai ya nahi.
   
//     const stateId = franchiseData.state;
//     const cityId = franchiseData.managedCities[0]; // Pehli managed city utha li
 
//     // Check if email already exists
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       throw new ApiError(409, "Email already exists.");
//     }
 
//     if (req.file) {
//       imageUrl = await uploadFileToSpaces(req.file, "profile-images");
//     }
 
//     // 3. Create Dealer with Franchise's Location
//     const dealer = await User.create({
//       fullName,
//       email,
//       phone,
//       password,
//       country: franchiseData.country || null, // Franchise wala country
//       state: stateId,                         // Franchise wala state
//       city: cityId,                           // Franchise wali city
//       franchiseId: franchiseIdFromToken,
//       profileImage: imageUrl,
//       role: "dealer",
//     });
 
//     // 4. Franchise model ke assignedDealers array mein is dealer ko add karein
//     franchiseData.assignedDealers.push(dealer._id);
//     await franchiseData.save();
 
//     return res.status(201).json({
//       success: true,
//       message: "Dealer registered under your franchise successfully",
//       dealer,
//       token: dealer.getSignedJwtToken({
//         franchiseId: dealer.franchiseId,
//         dealerId: dealer._id
//       }),
//     });
 
//   } catch (err) {
//     if (imageUrl) await deleteFileFromSpaces(imageUrl);
//     next(err);
//   }
// };


export const registerdealer = async (req, res, next) => {
  // 1. referralCode add kiya
  const { fullName, email, phone, password, referralCode } = req.body;
 
  const franchiseIdFromToken = req.user ? req.user.franchiseId : null;
  let imageUrl = null;
 
  try {
    if (!franchiseIdFromToken) {
      throw new ApiError(401, "Unauthorized: Only Franchise can register a dealer.");
    }
 
    const franchiseData = await Franchise.findById(franchiseIdFromToken);
    if (!franchiseData) throw new ApiError(404, "Franchise not found.");
 
    const existingUser = await User.findOne({ email });
    if (existingUser) throw new ApiError(409, "Email already exists.");
 
    if (req.file) {
      imageUrl = await uploadFileToSpaces(req.file, "profile-images");
    }
 
    // 2. Create Dealer
    const dealer = await User.create({
      fullName,
      email,
      phone,
      password,
      country: franchiseData.country || null,
      state: franchiseData.state,
      city: franchiseData.managedCities[0],
      franchiseId: franchiseIdFromToken,
      profileImage: imageUrl,
      role: "dealer",
      referralCode: "J2C-" + Math.random().toString(36).substr(2, 6).toUpperCase() // Dealer ka apna code
    });
 
    // 3. Referral Logic (Agar code diya hai)
    if (referralCode) {
        // Dealer A dhundho jiska ye code hai
        const referrer = await User.findOne({ referralCode: referralCode });
        if (referrer) {
            await Referral.create({
                referrer: referrer._id, // Dealer A
                referred: dealer._id,   // Dealer B (Naya)
                status: "pending"
            });
            // Optional: User model mein referredBy update kar sakte hain
            dealer.referredBy = referrer._id;
            await dealer.save();
        }
    }
 
    franchiseData.assignedDealers.push(dealer._id);
    await franchiseData.save();

    // 🔔 Admin notification: new dealer
    await notify({
      role: "admin",
      title: "New Dealer",
      message: `${dealer.fullName} ko ${franchiseData.fullName} ne add kiya`,
      type: "dealer",
      link: "/admin/dealers",
    });
 
    // WHATSAPP: Dealer ko "dealer_welcome"
    // Welcome {{1}}! Aapka dealer account {{2}} franchise ke under ban gaya hai. Email: {{3}}
      // WHATSAPP: Dealer ko "franchise_welcome" (Welcome {{1}}! account {{2}}, Registered Email: {{3}})
     if (dealer.phone) {
      sendMessage(
        dealer.phone,
        "franchise_confirmation",
        {
          field_1: String(franchiseData.franchiseName || franchiseData.fullName), // {{1}} registration for
          field_2: String(dealer.fullName).replace(/\s+/g, " ").trim(),           // {{2}} Name
          field_3: String(dealer.email).toLowerCase(),                            // {{3}} Registered Email
          field_4: String(password),                                              // {{4}} Password
        },
        String(dealer._id)
      ).catch((e) => console.error("franchise_confirmation (dealer) WhatsApp error:", e.message));
    } else {
      console.warn("franchise_confirmation (dealer): dealer phone number not found");
    }
    return res.status(201).json({
      success: true,
      message: "Dealer registered successfully",
      dealer,
      token: dealer.getSignedJwtToken({
        franchiseId: dealer.franchiseId,
        dealerId: dealer._id
      }),
    });
 
  } catch (err) {
    if (imageUrl) await deleteFileFromSpaces(imageUrl);
    next(err);
  }
};


export const updateDealerByFranchise = async (req, res, next) => {
  const { dealerId } = req.params; // URL se dealer ki ID
  const { fullName, phone, pincode, isActive } = req.body;
  const franchiseId = req.user.franchiseId;
 
  try {
    // Pehle check karo ki ye dealer isi franchise ka hai ya nahi (Security)
    let dealer = await User.findOne({ _id: dealerId, franchiseId, role: "dealer" });
 
    if (!dealer) {
      return res.status(404).json({ message: "Dealer not found or not authorized" });
    }
 
    // Agar image update karni hai
    let imageUrl = dealer.profileImage;
    if (req.file) {
      // Purani image delete karo (agar hai to)
      if (dealer.profileImage) await deleteFileFromSpaces(dealer.profileImage);
      // Nayi image upload karo
      imageUrl = await uploadFileToSpaces(req.file, "profile-images");
    }
 
    const wasActive = dealer.isActive;
    // Data update karein
    const updatedData = {
      fullName: fullName || dealer.fullName,
      phone: phone || dealer.phone,
      pincode: pincode || dealer.pincode,
      isActive: isActive !== undefined ? isActive : dealer.isActive, // Block/Unblock
      profileImage: imageUrl
    };
 
    dealer = await User.findByIdAndUpdate(dealerId, updatedData, {
      new: true,
      runValidators: true,
    });
 
    // 🔔 Dealer notification: franchise ne block / unblock kiya
    if (dealer.isActive !== wasActive) {
      await notify({
        role: "dealer",
        userId: dealer._id,
        title: dealer.isActive ? "Account Activated" : "Account Blocked",
        message: dealer.isActive
          ? "Aapka dealer account dobara active kar diya gaya hai"
          : "Aapka dealer account block kar diya gaya hai, franchise se sampark karein",
        type: "account",
        link: "/profile",
      });
    }

      // WHATSAPP: Dealer ko "account_status"
      // Aapka account {{1}} kar diya gaya hai.


      // if (dealer.phone) {
      //   sendMessage(
      //     dealer.phone,
      //     "account_status",
      //     { field_1: dealer.isActive ? "activated" : "blocked" }, // {{1}} activated / blocked
      //     String(dealer._id)
      //   ).catch((e) => console.error("account_status WhatsApp error:", e.message));
      // } else {
      //   console.warn("account_status: dealer phone number not found");
      // }


      
    return res.status(200).json({
      success: true,
      message: "Dealer updated successfully",
      dealer,
    });
  } catch (err) {
    next(err);
  }
};  


export const getMyReferrals = async (req, res, next) => {
  try {
    const referrals = await Referral.find({ referrer: req.user.id })
      .populate("referred", "fullName email") // Referred dealer ki info
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: referrals });
  } catch (err) {
    next(err);
  }
};




// ============================================================
// 🔥 CHECK AVAILABLE 10% REFERRAL REWARD FOR DEALER
// ============================================================
export const getAvailableReward = async (req, res, next) => {
  try {
    const dealerId = req.user.id;

    // Check karo kya koi aisa referral hai jo "completed" ho gaya hai par uska reward abhi use nahi hua
    const availableReward = await Referral.findOne({
      referrer: dealerId,
      status: "completed",
      isRewardUsed: false,
    });

    if (availableReward) {
      return res.status(200).json({
        success: true,
        hasReward: true,
        discountPercent: 10, // 10% Extra/Discount
        message: "Congratulations! You have earned a 10% referral reward.",
      });
    }

    return res.status(200).json({
      success: true,
      hasReward: false,
      message: "No active reward available.",
    });
  } catch (err) {
    next(err);
  }
};