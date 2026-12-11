
import express from 'express';
import upload from "../Middleware/multer.middleware.js";

import { authenticate, isUser, optionalAuthenticate } from '../Middleware/auth.js';
import { 
  createUserCarListing, 
  deleteMyCar, 
  deleteUserProfile, 
  getAllCars, 
  getCarDetails, 
  getMyCars, 
  getUserProfile, 
  updateUserPassword, 
  updateUserProfile 
} from '../Controllers/userController.js';

// ✅ Updated Auth Controllers
import { 
  commonLogin, 
  sendRegisterOtp, 
  verifyRegisterOtp, 
  sendLoginOtp, 
  verifyLoginOtp, 
  sendForgotPasswordOtp, 
  verifyForgotPasswordOtp, 
  resetPassword 
} from '../Controllers/authController.js';

import { sendInquiry } from '../Controllers/inquiryController.js';
import { getDealDetails, makeOffer } from '../Controllers/dealController.js';
import { 
  getAssignedinspectionDetails, 
  getMyPendinginspections, 
  requestReschedule, 
  respondToSchedule 
} from '../Controllers/inspectionController.js';
import { getAllBrands, getModelsByBrand, getTopModels } from '../Controllers/brandController.js';
import { getAllStates, getCitiesByState } from '../Controllers/locationDataController.js';
import { getBannersForUser } from '../Controllers/bannerController.js';
import { clearWishlist, getMyWishlist, toggleWishlist } from '../Controllers/wishlistController.js';
import { getVariantsByModel } from '../Controllers/variantController.js';
import { createFranchiseInquiry } from '../Controllers/franchiseInquryController.js';

const router = express.Router();

// ==========================================
// 🔓 PUBLIC / AUTHENTICATION ROUTES
// ==========================================

// 1. Common Login (Email / Phone + Password)
router.post("/login", commonLogin);

// 2. WhatsApp OTP Signup Flow
router.post("/register/send-otp", upload.single("profileImage"), sendRegisterOtp);
router.post("/register/verify-otp", verifyRegisterOtp);

// 3. WhatsApp OTP Login Flow
router.post("/login/send-otp", sendLoginOtp);
router.post("/login/verify-otp", verifyLoginOtp);

// 4. WhatsApp OTP Forgot Password Flow
router.post("/forgot-password/send-otp", sendForgotPasswordOtp);
router.post("/forgot-password/verify-otp", verifyForgotPasswordOtp);
router.post("/forgot-password/reset", resetPassword);


// ==========================================
// 🚗 PUBLIC CARS & MASTER DATA ROUTES
// ==========================================
router.get("/cars", optionalAuthenticate, getAllCars);
router.get("/cars/:id", optionalAuthenticate, getCarDetails);

router.get("/brands", getAllBrands);  
router.get("/models/brand/:brandId", getModelsByBrand);  
router.get("/state", getAllStates);
router.get("/city/by-state/:stateId", getCitiesByState);
router.get("/banners", getBannersForUser);
router.get("/top-models", getTopModels);
router.get("/model/:modelId", getVariantsByModel);


// ==========================================
// 🔒 PROTECTED ROUTES (Requires Login)
// ==========================================
router.use(authenticate, isUser); 

// Profile Management
router.get("/profile", getUserProfile);
router.put("/profile", upload.single("profileImage"), updateUserProfile);
router.put("/profile/password", updateUserPassword);
router.delete("/profile", deleteUserProfile);

// Car Selling & Management
router.post(
  "/sell-car", 
  upload.fields([
    { name: "images", maxCount: 10 },
    { name: "documents", maxCount: 5 },
    { name: "inspectionVideo", maxCount: 1 }
  ]),
  createUserCarListing
);

router.get("/my-cars", getMyCars);
router.delete("/delete-car/:id", deleteMyCar);

// Inquiries & Deals
router.post("/inquiry/send", sendInquiry);
router.get("/deal/:dealId", getDealDetails);
router.put("/deal/update", makeOffer);

// Inspection Routes
router.get("/my-inspection-requests", getMyPendinginspections);
router.put("/inspection/respond", respondToSchedule);
router.put("/inspection/request-reschedule", requestReschedule);
router.get("/assigned-inspection/:carId", getAssignedinspectionDetails);

// Wishlist Routes
router.post("/Wishlist/toggle", toggleWishlist);
router.get("/Wishlist", getMyWishlist);
router.delete("/Wishlist/clear", clearWishlist);

router.post("/franchise-inquiry", createFranchiseInquiry);  // New Franchise Inquiry Route




export default router;