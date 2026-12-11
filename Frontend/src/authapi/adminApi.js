// export const API_BASE_URL = "http://localhost:3010/api/v1/admin";
export const API_BASE_URL = "https://backend.just2car.com/api/v1/admin";

const COMMON_BASE_URL = "https://backend.just2car.com/api/v1/user"; // <-- app.js ke mount path se badlo


export const ADMIN_API_ENDPOINTS = {


  //
// satte or city
  GET_STATES: `${COMMON_BASE_URL}/state`,
  GET_CITIES_BY_STATE: (stateId) =>
    `${COMMON_BASE_URL}/city/by-state/${stateId}`,
//////////////////////////////////////

  // Franchise Management
  GET_ALL_FRANCHISES: `${API_BASE_URL}/franchise/all`,

  APPROVE_FRANCHISE: (id) =>
    `${API_BASE_URL}/franchise/approve/${id}`,

  UPDATE_FRANCHISE: (id) =>
    `${API_BASE_URL}/franchise/${id}`,

  SUSPEND_FRANCHISE: (id) =>
    `${API_BASE_URL}/franchise/${id}/suspend`,

  BLACKLIST_FRANCHISE: (id) =>
    `${API_BASE_URL}/franchise/${id}/blacklist`,

  // 1. Get Users by Role (e.g., 'user', 'dealer')
  GET_USERS_BY_ROLE: (role) => 
    `${API_BASE_URL}/users/${role}`,

  // 2. Unblock/Update Status
UPDATE_USER_STATUS: (id) =>
  `${API_BASE_URL}/user/status/${id}`,


  // 3. Get Single User (Edit Page)
  GET_SINGLE_USER: (id) => 
    `${API_BASE_URL}/users/${id}`,

  // 4. Update User Details
  UPDATE_USER: (id) => 
    `${API_BASE_URL}/users/${id}`,

  // 5. Delete User
  DELETE_USER: (id) => 
    `${API_BASE_URL}/users/${id}`,

  // 6. Reset Password
  RESET_PASSWORD: (id) => 
    `${API_BASE_URL}/users/${id}/reset-password`,

  // 7. Blacklist / Unblacklist
  BLACKLIST_USER: (id) => 
    `${API_BASE_URL}/users/${id}/blacklist`,
  


  // ================= DEALER MANAGEMENT =================

GET_SINGLE_DEALER: (id) =>
  `${API_BASE_URL}/dealer/${id}`,

UPDATE_DEALER: (id) =>
  `${API_BASE_URL}/dealer/${id}`,

APPROVE_DEALER: (id) =>
  `${API_BASE_URL}/dealer/approve/${id}`,

// ================= WALLET =============================

UPDATE_DEALER_WALLET: (id) =>
  `${API_BASE_URL}/dealer/${id}/wallet`,

GET_DEALER_WALLET_TRANSACTIONS: (id) =>
  `${API_BASE_URL}/dealer/${id}/wallet-transactions`,

GET_DEALER_WALLET_BALANCE: (id) =>
   `${API_BASE_URL}/dealer/${id}/wallet-balance`,

    // ================= PACKAGE MANAGEMENT =================
 
  GET_ALL_PACKAGES: `${API_BASE_URL}/getAllPackages`,
 
  CREATE_PACKAGE: `${API_BASE_URL}/createPackage`,
 
  UPDATE_PACKAGE: (id) =>
    `${API_BASE_URL}/updatePackage/${id}`,
 
  DELETE_PACKAGE: (id) =>
    `${API_BASE_URL}/deletePackage/${id}`,

// 1. Get all car listings (filters supported)
GET_ALL_CAR_LISTINGS: `${API_BASE_URL}/car-listings`,

// 2. Get single car listing
GET_SINGLE_CAR_LISTING: (id) =>
  `${API_BASE_URL}/car-listings/${id}`,

// 3. Approve / Reject car listing
UPDATE_CAR_LISTING_STATUS: (id) =>
  `${API_BASE_URL}/car-listings/${id}/status`,

// 4. Override franchise decision
OVERRIDE_CAR_LISTING: (id) =>
  `${API_BASE_URL}/car-listings/${id}/override`,

// 5. Delete fraudulent listing
DELETE_CAR_LISTING: (id) =>
  `${API_BASE_URL}/car-listings/${id}`,


 // ================= DASHBOARD =================
  GET_ADMIN_DASHBOARD: `${API_BASE_URL}/dashboard`,


  // ================= LEAD MANAGEMENT ENDPOINTS =================

GET_ALL_LEAD_BATCHES: `${API_BASE_URL}/admin/batches`,

GET_BATCH_DETAILS: (batchId) => 
  `${API_BASE_URL}/admin/batch/${batchId}`,

CREATE_MANUAL_LEAD: `${API_BASE_URL}/leads/create`,

IMPORT_LEADS_EXCEL: `${API_BASE_URL}/leads/import`,

TOGGLE_BATCH_STATUS: (batchId) => 
  `${API_BASE_URL}/leads/batch-status/${batchId}`,

DELETE_BATCH: (batchId) => 
  `${API_BASE_URL}/admin/batch/${batchId}`,

UPDATE_SINGLE_LEAD: (leadId) => 
  `${API_BASE_URL}/lead/${leadId}`,

DELETE_SINGLE_LEAD: (leadId) => 
  `${API_BASE_URL}/lead/${leadId}`,

ADD_LEADS_TO_BATCH: (batchId) => 
  `${API_BASE_URL}/leads/${batchId}/add`,
UPDATE_BATCH_INFO: (batchId) => `${API_BASE_URL}/batch/${batchId}/update`,


 GET_PROFILE: `${API_BASE_URL}/profile`,
  UPDATE_PROFILE: `${API_BASE_URL}/profile`,
  CHANGE_PASSWORD: `${API_BASE_URL}/profile/password`,
  DELETE_PROFILE: `${API_BASE_URL}/profile`,
 
  // ================= BRAND MANAGEMENT =================
 
  GET_ALL_BRANDS: `${API_BASE_URL}/brands`,
 
  GET_SINGLE_BRAND: (id) =>
    `${API_BASE_URL}/brands/${id}`,
 
  CREATE_BRAND: `${API_BASE_URL}/brands`,
 
  UPDATE_BRAND: (id) =>
    `${API_BASE_URL}/brands/${id}`,
 
  DELETE_BRAND: (id) =>
    `${API_BASE_URL}/brands/${id}`,
 
 
 
  // ================= CAR MODEL MANAGEMENT =================
 
  CREATE_CAR_MODEL: `${API_BASE_URL}/models`,
 
  GET_MODELS_BY_BRAND: (brandId) =>
    `${API_BASE_URL}/models/brand/${brandId}`,
 
  UPDATE_CAR_MODEL: (id) =>
    `${API_BASE_URL}/models/${id}`,
 
  DELETE_CAR_MODEL: (id) =>
    `${API_BASE_URL}/models/${id}`,
 
 
 
 
  // ================= BANNER MANAGEMENT =================
 
  GET_ALL_BANNERS: `${API_BASE_URL}/banners`,
 
  GET_MY_BANNERS: `${API_BASE_URL}/mybanners`,
 
  CREATE_BANNER: `${API_BASE_URL}/banners`,
 
  UPDATE_BANNER: (id) =>
    `${API_BASE_URL}/banners/${id}`,
 
  DELETE_BANNER: (id) =>
    `${API_BASE_URL}/banners/${id}`,
  
    // ✅ YEH NAYI LINE ADD KAREIN
  GET_SINGLE_FRANCHISE_DASHBOARD: (franchiseId) => 
    `${API_BASE_URL}/franchise/${franchiseId}/dashboard`,


GET_ALL_LEADS: `${API_BASE_URL}/my-leads`,
CREATE_MANUAL_LEAD: `${API_BASE_URL}/createManualLead`,
IMPORT_LEADS_EXCEL: `${API_BASE_URL}/leads/import`,
UPDATE_LEAD: (leadId) => `${API_BASE_URL}/lead/${leadId}`,
 
DELETE_LEAD: (leadId) =>  `${API_BASE_URL}/lead/${leadId}`,
 
UPDATE_LEAD_STATUS: (leadId) => `${API_BASE_URL}/leads/${leadId}/status`,
 
GET_FRANCHISE_NAMES: `${API_BASE_URL}/franchise/names`,

 GET_REPORTS: `${API_BASE_URL}/reports`,
 
UPDATE_MODEL_STATUS: `${API_BASE_URL}/models/status`,

 UPDATE_BRAND_STATUS: `${API_BASE_URL}/brands/status`,


 // ================= VARIANT MANAGEMENT =================

// CREATE VARIANT
CREATE_VARIANT: `${API_BASE_URL}/variants`,

// GET VARIANTS BY BRAND
GET_VARIANTS_BY_BRAND: (brandId) =>
  `${API_BASE_URL}/brand/${brandId}`,

// GET SINGLE VARIANT
GET_SINGLE_VARIANT: (id) =>
  `${API_BASE_URL}/detail/${id}`,

// UPDATE VARIANT
UPDATE_VARIANT: (id) =>
  `${API_BASE_URL}/update/${id}`,

// DELETE SINGLE VARIANT
DELETE_VARIANT: (id) =>
  `${API_BASE_URL}/${id}`,

// DELETE ALL VARIANTS OF MODEL
DELETE_VARIANTS_BY_MODEL: (modelId) =>
  `${API_BASE_URL}/model/${modelId}/all`,

// GET VARIANTS BY MODEL
GET_VARIANTS_BY_MODEL: (modelId) =>
  `${API_BASE_URL}/model/${modelId}`,


// ================= COUPON MANAGEMENT =================
  CREATE_COUPON: `${API_BASE_URL}/coupons`,
  GET_ALL_COUPONS: `${API_BASE_URL}/coupons`,
  DELETE_COUPON: (id) => `${API_BASE_URL}/coupons/${id}`,

 GET_SUBMITTED_INSPECTIONS: `${API_BASE_URL}/inspections/submitted`,

  GET_LEAD_FEEDBACKS: `${API_BASE_URL}/leads/feedbacks`,

  // 🔥 NAYA: Process Lead Refund (Approve / Reject Action)
  PROCESS_LEAD_REFUND: `${API_BASE_URL}/leads/refund-action`,
 
  UNBLACKLIST_FRANCHISE: (id) => `${API_BASE_URL}/franchise/${id}/unblacklist`,

  // Franchise Inquiry Management
  GET_ALL_FRANCHISE_INQUIRIES: `${API_BASE_URL}/franchise-enquiry/all`,
  CREATE_FRANCHISE_INQUIRY: `${API_BASE_URL}/franchise-enquiry`,

  GET_FRANCHISE_INQUIRY: (id) =>
    `${API_BASE_URL}/franchise-enquiry/${id}`,

  UPDATE_FRANCHISE_INQUIRY: (id) =>
    `${API_BASE_URL}/franchise-enquiry/${id}`,

  DELETE_FRANCHISE_INQUIRY: (id) =>
    `${API_BASE_URL}/franchise-enquiry/${id}`,
  

  CREATE_FRANCHISE: `${API_BASE_URL}/create`,

  UPDATE_FRANCHISE_ACCOUNT_STATUS: (id) =>
  `${API_BASE_URL}/franchise/${id}/account-status`,

    // ================= CAR SOLD (ADMIN) =================
  ADMIN_MARK_CAR_SOLD: `${API_BASE_URL}/car-listings/mark-sold`,


};