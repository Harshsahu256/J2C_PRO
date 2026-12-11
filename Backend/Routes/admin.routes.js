
import express from 'express';
import upload from "../Middleware/multer.middleware.js";
import { commonLogin, loginUser, registerUser } from '../Controllers/authController.js';
import { authenticate, isAdmin } from '../Middleware/auth.js';
import { blacklistUser, deleteUserByAdmin, deleteUserProfile, getSingleUserByAdmin, getUserProfile, resetUserPasswordByAdmin, updateUserByAdmin, updateUserPassword, updateUserProfile } from '../Controllers/userController.js';
import { adminMarkCarAsSold, deleteCarListingAdmin, getAdminDashboard, getAdminReports, getAllCarListingsAdmin, getSingleCarListingAdmin, getSingleFranchiseDashboard, getUsersByRole, loginAdmin, overrideFranchiseDecision, registerAdmin, updateCarStatusAdmin, updateUserStatus } from '../Controllers/adminAuthController.js';
import { blacklistFranchise, createFranchise, getAllFranchises, getFranchiseNamesOnly, suspendFranchise, unblacklistFranchise, updateFranchise, updateFranchiseAccountStatus, updateFranchiseStatus } from '../Controllers/franchiseController.js';
import { createPackage, deletePackage, getAllPackages, getDealerWalletPackages, getPackageById, updatePackage } from '../Controllers/packageController.js';
import { approveRejectDealer, getSingleDealer, getWalletBalance, getWalletTransactions, manualWalletUpdate, updateDealerProfile } from '../Controllers/dealerController.js';
// import { addLeadsToExistingBatch, adminDeleteBatch, adminDeleteLead, adminGetAllBatches, adminGetBatchDetails, adminUpdateBatchInfo, adminUpdateLead, createManualLead, importLeadsFromExcel, toggleBatchStatus } from '../Controllers/leadController.js';
import { createBanner, deleteBanner, getAllBanners, getMyBanners, updateBanner } from '../Controllers/bannerController.js';
import { createBrand, createCarModel, deleteBrand, deleteCarModel, getAllBrands, getBrandById, getModelsByBrand, updateBrand, updateBrandStatus, updateCarModel, updateModelStatus } from '../Controllers/brandController.js';
import { adminDeleteLead, adminUpdateLead, createManualLead, getFranchiseLeads, importLeadsFromExcel, processLeadRefundAdmin } from '../Controllers/leadController.js';
import { createAndAssignCoupon, getAllCouponsAdmin, deleteCoupon } from "../Controllers/couponController.js";
 
import {
  createVariant,
  getVariantsByBrand,
  getVariantById,
  updateVariant,
  deleteVariant,
  deleteVariantsByModel,
  getVariantsByModel,
} from "../Controllers/variantController.js";
import { getAllSubmittedInspections } from '../Controllers/inspectionController.js';

import { getAllLeadFeedbacksAdmin } from "../Controllers/leadController.js";
import { deleteInquiry, getAllFranchiseInquiries, getInquiryById,updateInquiryStatus} from '../Controllers/franchiseInquryController.js';



const router = express.Router();



router.post("/register", upload.single("profileImage"), registerAdmin);
router.post("/login", commonLogin);


// // Variant Routes
// router.post("/variants", createVariant);
// router.get("/brand/:brandId", getVariantsByBrand);
// // ✅ BAAD MEIN (clear alag)
// router.get("/detail/:id", getVariantById);
// router.put("/update/:id", updateVariant);
// router.delete("/model/:modelId/all", deleteVariantsByModel);
// router.delete("/:id", deleteVariant);





router.use(authenticate,isAdmin); 

router.get(
    '/franchise/:franchiseId/dashboard', 
    getSingleFranchiseDashboard
);

// *********************** USER PROFILE ROUTES ************************//
  router.get("/profile", getUserProfile);
  router.put("/profile", upload.single("profileImage"), updateUserProfile);
  router.put("/profile/password", updateUserPassword);
  router.delete("/profile", deleteUserProfile);




// ************************************************************************************************
//                               createFranchise 
//*************************************************************************************************** */
router.post( "/create", upload.fields([
    { name: "profileImage", maxCount: 1 },
    { name: "kycDocuments", maxCount: 10 },
  ]),
  createFranchise
);


// Approve Franchise(set verificationStatus to "verified")
router.put("/franchise/approve/:id", updateFranchiseStatus);


// Get All Franchises
router.get("/franchise/all", getAllFranchises);
  router.get("/franchise/names", getFranchiseNamesOnly);
 

// Update Franchise Details
router.put(
  "/franchise/:id",
  upload.fields([
    { name: "profileImage", maxCount: 1 },
    { name: "kycDocuments", maxCount: 5 }
  ]),
  updateFranchise
);

// Update Franchise Status
router.patch("/franchise/:id/suspend", suspendFranchise);

// Update Franchise Blacklist Status
router.patch("/franchise/:id/blacklist", blacklistFranchise);
//************************************************************************************************ */
router.patch("/franchise/:id/unblacklist", unblacklistFranchise);

// *********************** GET USERS BY ROLE ************************//
router.get("/users/:role",getUsersByRole);
//*****************************UnBlock user,dealer...role based****************************************** */
router.put("/user/status/:id", updateUserStatus);

// ============================================================================
//                  ADMIN: GET SINGLE USER (Edit Page)
// ============================================================================
router.get(
  "/users/:id",
  getSingleUserByAdmin
);

// ============================================================================
//                  ADMIN: UPDATE USER
// ============================================================================
router.put(
  "/users/:id",
  updateUserByAdmin
);
// ============================================================================
//                  ADMIN: DELETE USER
// ============================================================================
router.delete(
  "/users/:id",
  deleteUserByAdmin
);
// ============================================================================
//                  ADMIN: RESET USER PASSWORD
// ============================================================================
router.patch(
  "/users/:id/reset-password",
  resetUserPasswordByAdmin
);

// ============================================================================
//                  ADMIN: BLACKLIST / UNBLACKLIST USER
// ============================================================================
router.patch(
  "/users/:id/blacklist",
  blacklistUser
);




// ************************************************************************************************
//                                createPackage
//*************************************************************************************************** */
router.post("/createPackage", createPackage);
router.get("/getAllPackages", getAllPackages);
router.get("/getPackageById/:id", getPackageById);
router.put("/updatePackage/:id", updatePackage);
router.delete("/deletePackage/:id", deletePackage);
// 🆕 Dealer panel (dealer ka auth middleware lagana)
router.get("/dealer/wallet-packages", getDealerWalletPackages);


// Dealer
router.get("/dealer/:id", getSingleDealer);
router.put("/dealer/:id", updateDealerProfile);
router.put("/dealer/approve/:id", approveRejectDealer);

// Wallet
router.post("/dealer/:id/wallet", manualWalletUpdate);
router.get("/dealer/:id/wallet-transactions", getWalletTransactions);
router.get("/dealer/:id/wallet-balance", getWalletBalance);



 

router.get("/car-listings", getAllCarListingsAdmin);
router.get("/car-listings/:id",getSingleCarListingAdmin);
router.put("/car-listings/:id/status",  updateCarStatusAdmin);
router.put("/car-listings/:id/override", overrideFranchiseDecision);
router.delete("/car-listings/:id",  deleteCarListingAdmin);


router.get("/dashboard", getAdminDashboard);


// --- Brand Routes ---
router.post("/brands", upload.single("image"), createBrand); // Create with image
router.get("/brands", getAllBrands);                         // Get All
router.get("/brands/:id", getBrandById);                     // Get One
router.patch("/brands/:id", upload.single("image"), updateBrand); // Update
router.delete("/brands/:id", deleteBrand);                  // Delete (cleans S3 & Models)
 router.patch("/brands/status/:id", updateBrandStatus)
 router.patch("/models/status/:id", updateModelStatus);  
 
// --- Car Model Routes ---
router.post("/models", createCarModel);                     // Create Model
router.get("/models/brand/:brandId", getModelsByBrand);     // Get Models by Brand
router.patch("/models/:id", updateCarModel); // Naya Update Route
 
router.delete("/models/:id", deleteCarModel);               // Delete Model
 router.patch("/brands/status/:id", updateBrandStatus);
 
router.patch("/models/status/:id", updateModelStatus);    
 
 
 


router.post("/banners", upload.single("image"), createBanner);
 
router.get("/banners", getAllBanners);
router.get("/mybanners", getMyBanners);
// router.get("/banners/:id", getBannerById);
 
router.patch("/banners/:id", upload.single("image"), updateBanner);
 
router.delete("/banners/:id", deleteBanner);
 
// leads

//old
// router.post("
// ", createManualLead);

//new
router.post("/createManualLead", upload.single("inspectionPdf"), createManualLead);

router.get("/my-leads", getFranchiseLeads);
router.post("/leads/import", upload.single("file"), importLeadsFromExcel);
router.put("/lead/:leadId", adminUpdateLead);
router.delete("/lead/:leadId", adminDeleteLead);
 

// Admin Reports
router.get("/reports", getAdminReports);

// Variant Routes
router.post("/variants", createVariant);
router.get("/brand/:brandId", getVariantsByBrand);
router.get("/detail/:id", getVariantById);
router.put("/update/:id", updateVariant);
router.delete("/model/:modelId/all", deleteVariantsByModel);
router.delete("/:id", deleteVariant);
router.get("/model/:modelId", getVariantsByModel);
router.get("/leads/feedbacks", getAllLeadFeedbacksAdmin);
router.post("/leads/refund-action", processLeadRefundAdmin); 

// Coupon Routes

router.post("/coupons", createAndAssignCoupon);
router.get("/coupons", getAllCouponsAdmin);
router.delete("/coupons/:id", deleteCoupon);

router.get("/inspections/submitted", getAllSubmittedInspections);


// --- Naye Franchise Inquiry Admin Routes ---
router.get("/franchise-enquiry/all", getAllFranchiseInquiries);    // Sab inquiries dekhna
router.get("/franchise-enquiry/:id", getInquiryById);              // Detail dekhna
router.put("/franchise-enquiry/:id", updateInquiryStatus);          // Status update (contacted/interested)
router.delete("/franchise-enquiry/:id", deleteInquiry);           // Delete inquiry



router.patch("/franchise/:id/account-status", updateFranchiseAccountStatus);




router.post("/car-listings/mark-sold", upload.single("buyerIdProofImage"), adminMarkCarAsSold);

export default router;
