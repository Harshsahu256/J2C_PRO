

import express from "express";
import { authenticate, isDealer } from "../Middleware/auth.js";
import upload from "../Middleware/multer.middleware.js";
import {
  getAvailableReward,
  // baki purane imports...
  getMyReferrals, // <-- Yeh naya add karein
} from "../Controllers/dealerController.js";
import {
  // Auth
  loginDealer,
  getDealerProfile,
  updateDealerProfile,
  changePassword,
  uploadProfileLogo,

  // Dashboard
  getDashboardStats,
  getRecentActivity,
  getDashboardChartData,

  // Wallet
  getWalletBalance,
  getWalletTransactions,
  createWalletOrder,
  verifyWalletPayment,

  // Notifications
  getNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  getUnreadNotificationCount,
} from "../Controllers/dealerController.js";

import {
  // Buy Leads
  getAvailableLeads,
  getLeadPreview,
  purchaseLead,
  getLeadsFilterMeta,

  // My Leads
  getMyPurchasedLeads,
  getMyLeadDetail,
  updateLeadDealStatus,
  updateLeadNotes,
  rateLeadByDealer,
  logCallAttempt,
} from "../Controllers/leadController.js";

import { getMyCoupons, validateCoupon } from "../Controllers/couponController.js";

import { downloadInspectionPdf } from "../Controllers/inspectionController.js";
import { getDealerWalletPackages } from "../Controllers/packageController.js";


const router = express.Router();

// ============================================================
// PUBLIC ROUTE (No Auth)
// ============================================================
router.post("/login", loginDealer);


router.get("/inspection/download/:id", downloadInspectionPdf);


// ============================================================
// ALL BELOW ROUTES REQUIRE AUTH + DEALER ROLE
// ============================================================
router.use(authenticate, isDealer);

// ============================================================
// 1. PROFILE
// ============================================================
router.get("/profile", getDealerProfile);
router.put("/profile", updateDealerProfile);
router.post("/profile/change-password", changePassword);
router.post("/profile/upload-logo", upload.single("logo"), uploadProfileLogo);

// ============================================================
// 2. DASHBOARD
// ============================================================
router.get("/dashboard/stats", getDashboardStats);
router.get("/dashboard/recent-activity", getRecentActivity);
router.get("/dashboard/chart", getDashboardChartData); // ?range=monthly

// ============================================================
// 3. BUY LEADS
// ============================================================
router.get("/leads/filters/meta", getLeadsFilterMeta);
router.get("/leads", getAvailableLeads);
router.get("/leads/:id/preview", getLeadPreview);
router.post("/leads/:id/purchase", purchaseLead);

// ============================================================
// 4. MY LEADS (Purchased)
// ============================================================
router.get("/my-leads", getMyPurchasedLeads);
router.get("/my-leads/:id", getMyLeadDetail);
router.patch("/my-leads/:id/status", updateLeadDealStatus);
router.patch("/my-leads/:id/notes", updateLeadNotes);
router.post("/my-leads/:id/rate", rateLeadByDealer);
router.post("/my-leads/:id/call-log", logCallAttempt);

// ============================================================
// 5. WALLET
// ============================================================
router.get("/wallet", getWalletBalance);
router.get("/wallet/transactions", getWalletTransactions);
router.post("/wallet/recharge/initiate", createWalletOrder);
router.post("/wallet/recharge/verify", verifyWalletPayment);

// ============================================================
// 6. NOTIFICATIONS
// ============================================================
router.get("/notifications", getNotifications);
router.get("/notifications/unread-count", getUnreadNotificationCount);
router.patch("/notifications/read-all", markAllNotificationsRead);
router.patch("/notifications/:id/read", markNotificationRead);
// ============================================================
// REFERRAL ROUTES
// ============================================================
router.get("/referrals", getMyReferrals);

router.get("/wallet/available-reward", getAvailableReward);

// ============================================================
// COUPON ROUTES
// ============================================================
router.get("/wallet/my-coupons", getMyCoupons);
router.post("/wallet/apply-coupon", validateCoupon);
// ============================================================

router.get("/wallet-packages", getDealerWalletPackages);

export default router;