import axios from "axios";
import { ADMIN_API_ENDPOINTS } from "../authapi/adminApi";

// 🔐 Token Helper (same style)
const getAuthToken = () => {
  return localStorage.getItem("token");
};

/* ================= FRANCHISE MANAGEMENT ================= */

// 1️⃣ GET ALL FRANCHISES
export const getAllFranchises = async () => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.get(
    ADMIN_API_ENDPOINTS.GET_ALL_FRANCHISES,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  return res.data;
};

// 2️⃣ APPROVE / REJECT FRANCHISE
export const approveFranchise = async (id, payload) => {
  // payload: { verificationStatus: "verified", paymentStatus: "paid" }
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.put(
    ADMIN_API_ENDPOINTS.APPROVE_FRANCHISE(id),
    payload,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  return res.data;
};

// 3️⃣ UPDATE FRANCHISE DETAILS (with files)
export const updateFranchise = async (id, formData) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.put(
    ADMIN_API_ENDPOINTS.UPDATE_FRANCHISE(id),
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};

// 4️⃣ SUSPEND / UNSUSPEND FRANCHISE
export const suspendFranchise = async (id, isSuspended) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.patch(
    ADMIN_API_ENDPOINTS.SUSPEND_FRANCHISE(id),
    { isSuspended },
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  return res.data;
};

// 5️⃣ BLACKLIST / UNBLACKLIST FRANCHISE
export const blacklistFranchise = async (id, blacklist = true, reason = "") => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.patch(
    ADMIN_API_ENDPOINTS.BLACKLIST_FRANCHISE(id),
    { blacklist, reason },
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  return res.data;
};
// 1️⃣ GET USERS BY ROLE
export const getUsersByRole = async (role) => {
  const token = getAuthToken();
  try {
    const res = await axios.get(ADMIN_API_ENDPOINTS.GET_USERS_BY_ROLE(role), {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// 2️⃣ UPDATE USER STATUS (Block/Unblock)
export const updateUserStatus = async (id, isActive) => {
  const token = getAuthToken();

  return axios.put(
    ADMIN_API_ENDPOINTS.UPDATE_USER_STATUS(id),
    {
      isActive: !!isActive, // boolean guarantee
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );
};



// 3️⃣ GET SINGLE USER (For Admin Edit)
export const getSingleUserByAdmin = async (id) => {
  const token = getAuthToken();
  try {
    const res = await axios.get(ADMIN_API_ENDPOINTS.GET_SINGLE_USER(id), {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// 4️⃣ UPDATE USER BY ADMIN
export const updateUserByAdmin = async (id, userData) => {
  const token = getAuthToken();
  try {
    const res = await axios.put(
       ADMIN_API_ENDPOINTS.UPDATE_USER(id),
      userData,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// 5️⃣ DELETE USER
export const deleteUserByAdmin = async (id) => {
  const token = getAuthToken();
  try {
    const res = await axios.delete(ADMIN_API_ENDPOINTS.DELETE_USER(id), {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// 6️⃣ RESET USER PASSWORD
export const resetUserPasswordByAdmin = async (id, newPassword) => {
  const token = getAuthToken();

  try {
    const res = await axios.patch(
      ADMIN_API_ENDPOINTS.RESET_PASSWORD(id),
      {
        newPassword, // ✅ backend ke sath match
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};


// 7️⃣ BLACKLIST / UNBLACKLIST USER
export const blacklistUser = async (id, isBlacklisted) => {
  const token = getAuthToken();
  try {
    // Note: Backend might expect just a toggle or specific boolean field
    const res = await axios.patch(
      ADMIN_API_ENDPOINTS.BLACKLIST_USER(id),
      { isBlacklisted }, 
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};



export const getAllDealers = async () => {
  const token = getAuthToken();
  const res = await axios.get(
    ADMIN_API_ENDPOINTS.GET_USERS_BY_ROLE("dealer"),
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return res.data;
};



export const getSingleDealer = async (id) => {
  const token = getAuthToken();
  const res = await axios.get(
    ADMIN_API_ENDPOINTS.GET_SINGLE_DEALER(id),
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return res.data;
};



export const updateDealerProfile = async (id, payload) => {
  const token = getAuthToken();
  const res = await axios.put(
    ADMIN_API_ENDPOINTS.UPDATE_DEALER(id),
    payload,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return res.data;
};




export const approveRejectDealer = async (id, dealerStatus) => {
  // dealerStatus = "approved" | "rejected"
  const token = getAuthToken();
  const res = await axios.put(
    ADMIN_API_ENDPOINTS.APPROVE_DEALER(id),
    { dealerStatus },
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return res.data;
};


export const blockUnblockDealer = async (id, isActive) => {
  const token = getAuthToken();
  const res = await axios.put(
    ADMIN_API_ENDPOINTS.UPDATE_USER_STATUS(id),
    { isActive },
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return res.data;
};


export const updateDealerWallet = async (id, payload) => {
  // payload = { amount, type, description }
  const token = getAuthToken();
  const res = await axios.post(
    ADMIN_API_ENDPOINTS.UPDATE_DEALER_WALLET(id),
    payload,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return res.data;
};


export const getDealerWalletTransactions = async (id) => {
  const token = getAuthToken();
  const res = await axios.get(
    ADMIN_API_ENDPOINTS.GET_DEALER_WALLET_TRANSACTIONS(id),
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return res.data;
};


export const getDealerWalletBalance = async (id) => {
  const token = getAuthToken();
  const res = await axios.get(
    ADMIN_API_ENDPOINTS.GET_DEALER_WALLET_BALANCE(id),
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return res.data;
};


 
/* ================= PACKAGE MANAGEMENT ================= */
 
// 1️⃣ GET ALL PACKAGES
export const getAllPackages = async (category) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.get(ADMIN_API_ENDPOINTS.GET_ALL_PACKAGES, {
    params: category ? { category } : {},
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.data;
};
 
// 2️⃣ CREATE PACKAGE
export const createPackage = async (payload) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");
 
  const res = await axios.post(
    ADMIN_API_ENDPOINTS.CREATE_PACKAGE,
    payload,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
 
  return res.data;
};
 
// 3️⃣ UPDATE PACKAGE
export const updatePackage = async (id, payload) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");
 
  const res = await axios.put(
    ADMIN_API_ENDPOINTS.UPDATE_PACKAGE(id),
    payload,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
 
  return res.data;
};
 
// 4️⃣ DELETE PACKAGE
export const deletePackage = async (id) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");
 
  const res = await axios.delete(
    ADMIN_API_ENDPOINTS.DELETE_PACKAGE(id),
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
 
  return res.data;
};



export const getAllCarListingsAdmin = async (params = {}) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.get(
    ADMIN_API_ENDPOINTS.GET_ALL_CAR_LISTINGS,
    {
      params, // { city, status, sellerType, page, limit }
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  return res.data;
};



export const getSingleCarListingAdmin = async (id) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.get(
    ADMIN_API_ENDPOINTS.GET_SINGLE_CAR_LISTING(id),
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  return res.data;
};



export const updateCarListingStatusAdmin = async (id, payload) => {


  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.put(
    ADMIN_API_ENDPOINTS.UPDATE_CAR_LISTING_STATUS(id),
    payload,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  return res.data;
};


export const overrideCarListingAdmin = async (id) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.put(
    ADMIN_API_ENDPOINTS.OVERRIDE_CAR_LISTING(id),
    {},
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  return res.data;
};



export const deleteCarListingAdmin = async (id) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.delete(
    ADMIN_API_ENDPOINTS.DELETE_CAR_LISTING(id),
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  return res.data;
};



export const getAdminDashboard = async () => {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("No auth token found.");

  const res = await axios.get(
    ADMIN_API_ENDPOINTS.GET_ADMIN_DASHBOARD,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  return res.data;
};



/* ================= LEAD MANAGEMENT FUNCTIONS ================= */

// 1️⃣ GET ALL LEAD BATCHES (Packages list dekhne ke liye)
export const getAllLeadBatches = async () => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.get(
    ADMIN_API_ENDPOINTS.GET_ALL_LEAD_BATCHES,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};

// 2️⃣ GET FULL BATCH DETAILS (Batch ke andar ki saari leads dekhne ke liye)
export const getBatchDetails = async (batchId) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.get(
    ADMIN_API_ENDPOINTS.GET_BATCH_DETAILS(batchId),
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};

// 3️⃣ CREATE MANUAL LEAD (3-4 leads ka naya package banane ke liye)
// export const createManualLead = async (payload) => {
//   const token = getAuthToken();
//   if (!token) throw new Error("No auth token found.");

//   const res = await axios.post(
//     ADMIN_API_ENDPOINTS.CREATE_MANUAL_LEAD,
//     payload,
//     { headers: { Authorization: `Bearer ${token}` } }
//   );
//   return res.data;
// };

// 4️⃣ IMPORT LEADS FROM EXCEL (Excel file upload karne ke liye)
// export const importLeadsExcel = async (formData) => {
//   const token = getAuthToken();
//   if (!token) throw new Error("No auth token found.");

//   const res = await axios.post(
//     ADMIN_API_ENDPOINTS.IMPORT_LEADS_EXCEL,
//     formData,
//     { 
//       headers: { 
//         Authorization: `Bearer ${token}`,
//         "Content-Type": "multipart/form-data" // File upload ke liye zaroori hai
//       } 
//     }
//   );
//   return res.data;
// };

// 5️⃣ TOGGLE BATCH STATUS (Batch ko Live ya Pause karne ke liye)
export const toggleBatchStatus = async (batchId, isActive) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.patch(
    ADMIN_API_ENDPOINTS.TOGGLE_BATCH_STATUS(batchId),
    { isActive },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};

// 6️⃣ DELETE FULL BATCH (Poora package delete karne ke liye)
export const deleteBatch = async (batchId) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.delete(
    ADMIN_API_ENDPOINTS.DELETE_BATCH(batchId),
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};

// 7️⃣ UPDATE SINGLE LEAD (Ek akeli lead ka data edit karne ke liye)
export const updateSingleLead = async (leadId, payload) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.put(
    ADMIN_API_ENDPOINTS.UPDATE_SINGLE_LEAD(leadId),
    payload,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};

// 8️⃣ DELETE SINGLE LEAD (Ek akeli lead delete karne ke liye)
export const deleteSingleLead = async (leadId) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.delete(
    ADMIN_API_ENDPOINTS.DELETE_SINGLE_LEAD(leadId),
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};

// 9️⃣ ADD MORE LEADS TO EXISTING BATCH (Purane batch mein aur leads jodne ke liye)
export const addLeadsToBatch = async (batchId, payload) => {
    const token = getAuthToken();
    if (!token) throw new Error("No auth token found.");
  
    const res = await axios.post(
      ADMIN_API_ENDPOINTS.ADD_LEADS_TO_BATCH(batchId),
      payload,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return res.data;
  };

  // Functions mein add karein:
export const updateBatchInfo = async (batchId, payload) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.patch(
    ADMIN_API_ENDPOINTS.UPDATE_BATCH_INFO(batchId),
    payload,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};

// 1️⃣ GET ADMIN PROFILE
export const getAdminProfile = async () => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const response = await axios.get(
    ADMIN_API_ENDPOINTS.GET_PROFILE,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// 2️⃣ UPDATE ADMIN PROFILE (Handles Images)
export const updateAdminProfile = async (formData) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const response = await axios.put(
    ADMIN_API_ENDPOINTS.UPDATE_PROFILE,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data", // Important for Image Upload
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// 3️⃣ CHANGE ADMIN PASSWORD
export const changeAdminPassword = async (payload) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const response = await axios.put(
    ADMIN_API_ENDPOINTS.CHANGE_PASSWORD,
    payload,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// 4️⃣ DELETE ADMIN ACCOUNT
export const deleteAdminProfile = async () => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const response = await axios.delete(
    ADMIN_API_ENDPOINTS.DELETE_PROFILE,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};


 
// 1️⃣ GET ALL BRANDS
export const getAllBrands = async () => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");
 
  const res = await axios.get(
    ADMIN_API_ENDPOINTS.GET_ALL_BRANDS,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
 
  return res.data;
};
 
 
// 2️⃣ GET SINGLE BRAND
export const getSingleBrand = async (id) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");
 
  const res = await axios.get(
    ADMIN_API_ENDPOINTS.GET_SINGLE_BRAND(id),
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
 
  return res.data;
};
 
 
// 3️⃣ CREATE BRAND
export const createBrand = async (payload) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");
 
  const res = await axios.post(
    ADMIN_API_ENDPOINTS.CREATE_BRAND,
    payload,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    }
  );
 
  return res.data;
};
 
 
// 4️⃣ UPDATE BRAND
export const updateBrand = async (id, payload) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");
 
  const res = await axios.patch(
    ADMIN_API_ENDPOINTS.UPDATE_BRAND(id),
    payload,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    }
  );
 
  return res.data;
};
 
 
// 5️⃣ DELETE BRAND
export const deleteBrand = async (id) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");
 
  const res = await axios.delete(
    ADMIN_API_ENDPOINTS.DELETE_BRAND(id),
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
 
  return res.data;
};
 
 
 
// 1️⃣ CREATE CAR MODEL
export const createCarModel = async (payload) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");
 
  const res = await axios.post(
    ADMIN_API_ENDPOINTS.CREATE_CAR_MODEL,
    payload,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
 
  return res.data;
};
 
 
// 2️⃣ GET MODELS BY BRAND
export const getModelsByBrand = async (brandId) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");
 
  const res = await axios.get(
    ADMIN_API_ENDPOINTS.GET_MODELS_BY_BRAND(brandId),
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
 
  return res.data;
};
 
 
// 3️⃣ UPDATE CAR MODEL
export const updateCarModel = async (id, payload) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");
 
  const res = await axios.patch(
    ADMIN_API_ENDPOINTS.UPDATE_CAR_MODEL(id),
    payload,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
 
  return res.data;
};
 
 
// 4️⃣ DELETE CAR MODEL
export const deleteCarModel = async (id) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");
 
  const res = await axios.delete(
    ADMIN_API_ENDPOINTS.DELETE_CAR_MODEL(id),
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
 
  return res.data;
};

 
// ================= BANNER MANAGEMENT =================
 
// GET ALL BANNERS
export const getAllBanners = async () => {
  const token = getAuthToken();
 
  const res = await axios.get(
    ADMIN_API_ENDPOINTS.GET_ALL_BANNERS,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
 
  return res.data;
};
 
// GET MY BANNERS
export const getMyBanners = async () => {
  const token = getAuthToken();
 
  const res = await axios.get(
    ADMIN_API_ENDPOINTS.GET_MY_BANNERS,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
 
  return res.data;
};
 
// CREATE BANNER
export const createBanner = async (payload) => {
  const token = getAuthToken();
 
  const res = await axios.post(
    ADMIN_API_ENDPOINTS.CREATE_BANNER,
    payload,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    }
  );
 
  return res.data;
};
 
// UPDATE BANNER
export const updateBanner = async (id, payload) => {
  const token = getAuthToken();
 
  const res = await axios.patch(
    ADMIN_API_ENDPOINTS.UPDATE_BANNER(id),
    payload,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    }
  );
 
  return res.data;
};
 
// DELETE BANNER
export const deleteBanner = async (id) => {
  const token = getAuthToken();
 
  const res = await axios.delete(
    ADMIN_API_ENDPOINTS.DELETE_BANNER(id),
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
 
  return res.data;
};
 
// ... baaki service functions

// ✅ YEH NAYA FUNCTION ADD KAREIN
export const getSingleFranchiseDashboardData = async (franchiseId) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.get(
    ADMIN_API_ENDPOINTS.GET_SINGLE_FRANCHISE_DASHBOARD(franchiseId),
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  return res.data; // Yeh poora { success: true, data: {...} } object return karega
}; 






 
export const getAllLeads  = async () => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");
 
  const res = await axios.get(
   ADMIN_API_ENDPOINTS.GET_ALL_LEADS,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};
 
export const createManualLead = async (payload) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");
 
  const res = await axios.post(
    ADMIN_API_ENDPOINTS.CREATE_MANUAL_LEAD,
    payload,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};
 
export const importLeadsExcel = async (formData) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");
 
  const res = await axios.post(
    ADMIN_API_ENDPOINTS.IMPORT_LEADS_EXCEL,
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data" // File upload ke liye zaroori hai
      }
    }
  );
  return res.data;
};
 
 
export const updateLead = async (leadId, payload) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");
 
  const res = await axios.put(
    ADMIN_API_ENDPOINTS.UPDATE_LEAD(leadId),
    payload,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};
 
 
// 8️⃣ DELETE SINGLE LEAD (Ek akeli lead delete karne ke liye)
export const deleteLead = async (leadId) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");
 
  const res = await axios.delete(
    ADMIN_API_ENDPOINTS.DELETE_LEAD(leadId),
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};
 

// 2️⃣ GET FRANCHISE NAMES ONLY (For dropdowns/lists)
export const getFranchiseNames = async (search = "") => {
  const token = getAuthToken(); // Token nikaalne ke liye
  if (!token) throw new Error("No auth token found.");
 
  const res = await axios.get(
    ADMIN_API_ENDPOINTS.GET_FRANCHISE_NAMES,
    {
      headers: { Authorization: `Bearer ${token}` },
      params: { search } // Agar search term bhejni ho toh yahan se jayegi
    }
  );
 
  return res.data; // Ismein data aur managedCities dono aayenge
};
 
// ✅ सही तरीका: Object के अंदर की Key (GET_REPORTS) का इस्तेमाल करें
export const getAdminReports = async (filters = {}) => {
  const params = new URLSearchParams();
 
  if (filters.dateFrom)                           params.append("dateFrom",    filters.dateFrom);
  if (filters.dateTo)                             params.append("dateTo",      filters.dateTo);
  if (filters.franchiseId)                        params.append("franchiseId", filters.franchiseId);
  if (filters.cityId)                             params.append("cityId",      filters.cityId);
  if (filters.status && filters.status !== "all") params.append("status",      filters.status);
  if (filters.groupBy)                            params.append("groupBy",     filters.groupBy);
 
  // FIX: ADMIN_API_ENDPOINTS की जगह ADMIN_API_ENDPOINTS.GET_REPORTS का उपयोग करें
  const response = await axios.get(
    `${ADMIN_API_ENDPOINTS.GET_REPORTS}?${params.toString()}`,
    { headers: { Authorization: `Bearer ${getAuthToken()}` } }
  );
  return response.data;
};
 
// ✅ सही तरीका: यहाँ भी Object Key का इस्तेमाल करें
export const getAllFranchisesForFilter = async () => {
  // FIX: सीधे GET_ALL_FRANCHISES की key इस्तेमाल करें
  const response = await axios.get(
    `${ADMIN_API_ENDPOINTS.GET_ALL_FRANCHISES}?limit=200&page=1`,
    { headers: { Authorization: `Bearer ${getAuthToken()}` } }
  );
  return response.data;
};




// ============================================================
// SERVICE FUNCTION 2: Franchise list for filter dropdown
// GET /api/v1/admin/franchise/all
// (Uses your existing getAllFranchises endpoint)
// ============================================================


export const updateBrandStatus = async (id, isTopBrand) => {

  const token = getAuthToken();

  if (!token) throw new Error("No auth token found.");

 

  // PATCH request jayegi status update karne ke liye

  const res = await axios.patch(

    `${ADMIN_API_ENDPOINTS.UPDATE_BRAND_STATUS}/${id}`, // Iska endpoint backend ke hisab se check kar lena

    { isTopBrand },

    {

      headers: { Authorization: `Bearer ${token}` },

    }

  );

 

  return res.data;

};


// export const updateModelStatus = async (req, res, next) => {

//   try {

//     const { id } = req.params;

//     const { isTopModel } = req.body;

 

//     const model = await CarModel.findById(id);

//     if (!model) throw new ApiError(STATUS_CODES.NOT_FOUND, "Model not found");

 

//     model.isTopModel = isTopModel;

//     await model.save();

 

//     res.json({

//       success: true,

//       message: `Model marked as ${isTopModel ? "Top Model" : "Normal Model"}`,

//       data: model,

//     });

//   } catch (error) {

//     next(error);

//   }

// };

  export const updateModelStatus = async (id, isTopModel) => {

    const token = getAuthToken();

    if (!token) throw new Error("No auth token found.");

  

    // PATCH request model ka status badalne ke liye

    const res = await axios.patch(

      `${ADMIN_API_ENDPOINTS.UPDATE_MODEL_STATUS}/${id}`,

      { isTopModel },

      {

        headers: { Authorization: `Bearer ${token}` },

      }

    );

  

    return res.data;

  };

/* ================= VARIANT MANAGEMENT ================= */

// 1️⃣ CREATE VARIANT
export const createVariant = async (payload) => {
  const token = getAuthToken();

  if (!token) throw new Error("No auth token found.");

  const res = await axios.post(
    ADMIN_API_ENDPOINTS.CREATE_VARIANT,
    payload,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};

// 2️⃣ GET VARIANTS BY BRAND
export const getVariantsByBrand = async (brandId) => {
  const token = getAuthToken();

  if (!token) throw new Error("No auth token found.");

  const res = await axios.get(
    ADMIN_API_ENDPOINTS.GET_VARIANTS_BY_BRAND(brandId),
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};

// 3️⃣ GET SINGLE VARIANT
export const getSingleVariant = async (id) => {
  const token = getAuthToken();

  if (!token) throw new Error("No auth token found.");

  const res = await axios.get(
    ADMIN_API_ENDPOINTS.GET_SINGLE_VARIANT(id),
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};

// 4️⃣ UPDATE VARIANT
export const updateVariant = async (id, payload) => {
  const token = getAuthToken();

  if (!token) throw new Error("No auth token found.");

  const res = await axios.put(
    ADMIN_API_ENDPOINTS.UPDATE_VARIANT(id),
    payload,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};

// 5️⃣ DELETE SINGLE VARIANT
export const deleteVariant = async (id) => {
  const token = getAuthToken();

  if (!token) throw new Error("No auth token found.");

  const res = await axios.delete(
    ADMIN_API_ENDPOINTS.DELETE_VARIANT(id),
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};

// 6️⃣ DELETE ALL VARIANTS BY MODEL
export const deleteVariantsByModel = async (modelId) => {
  const token = getAuthToken();

  if (!token) throw new Error("No auth token found.");

  const res = await axios.delete(
    ADMIN_API_ENDPOINTS.DELETE_VARIANTS_BY_MODEL(modelId),
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};



// 7️⃣ GET VARIANTS BY MODEL
export const getVariantsByModel = async (modelId) => {
  const token = getAuthToken();

  if (!token) {
    throw new Error("No auth token found.");
  }

  const res = await axios.get(
    ADMIN_API_ENDPOINTS.GET_VARIANTS_BY_MODEL(modelId),
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};



// 1️⃣ CREATE & ASSIGN COUPON
export const createAndAssignCoupon = async (payload) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.post(
    ADMIN_API_ENDPOINTS.CREATE_COUPON,
    payload,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  return res.data;
};

// 2️⃣ GET ALL ASSIGNED COUPONS
export const getAllCouponsAdmin = async () => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.get(
    ADMIN_API_ENDPOINTS.GET_ALL_COUPONS,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  return res.data;
};

// 3️⃣ DELETE COUPON
export const deleteCouponAdmin = async (id) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.delete(
    ADMIN_API_ENDPOINTS.DELETE_COUPON(id),
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  return res.data;
};


export const getSubmittedInspections = async () => {
  const token = localStorage.getItem("token"); // Ya "admin_token"
  const res = await axios.get(ADMIN_API_ENDPOINTS.GET_SUBMITTED_INSPECTIONS, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};



export const getLeadFeedbacksAdmin = async () => {
  const token = getAuthToken();
  const res = await axios.get(ADMIN_API_ENDPOINTS.GET_LEAD_FEEDBACKS, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};



// 🔥 PROCESS LEAD REFUND ACTION (Approve / Reject)
export const processLeadRefundAdmin = async (payload) => {
  // payload: { leadId, ratingId, action: "approve" | "reject", refundAmount, adminRemark }
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.post(
    ADMIN_API_ENDPOINTS.PROCESS_LEAD_REFUND,
    payload,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );
  return res.data;
};


export const unblacklistFranchise = async (id) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.patch(
    ADMIN_API_ENDPOINTS.UNBLACKLIST_FRANCHISE(id),
    {},
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  return res.data;
};


/* ================= FRANCHISE INQUIRY ================= */

// GET ALL (params: { status, search, page, limit })
export const getAllFranchiseInquiries = async (params = {}) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.get(ADMIN_API_ENDPOINTS.GET_ALL_FRANCHISE_INQUIRIES, {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// CREATE (admin manually add)
export const createFranchiseInquiry = async (payload) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.post(ADMIN_API_ENDPOINTS.CREATE_FRANCHISE_INQUIRY, payload, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// GET SINGLE
export const getFranchiseInquiryById = async (id) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.get(ADMIN_API_ENDPOINTS.GET_FRANCHISE_INQUIRY(id), {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// UPDATE STATUS / NOTES  (payload: { status, notes })
export const updateFranchiseInquiry = async (id, payload) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.put(ADMIN_API_ENDPOINTS.UPDATE_FRANCHISE_INQUIRY(id), payload, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// DELETE
export const deleteFranchiseInquiry = async (id) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.delete(ADMIN_API_ENDPOINTS.DELETE_FRANCHISE_INQUIRY(id), {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

/* ================= STATE / CITY (dropdown) ================= */
export const getStates = async () => {
  const token = getAuthToken();
  const res = await axios.get(ADMIN_API_ENDPOINTS.GET_STATES, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const getCities = async (stateId) => {
  const token = getAuthToken();
  const res = await axios.get(ADMIN_API_ENDPOINTS.GET_CITIES_BY_STATE(stateId), {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};


export const createFranchise = async (formData) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.post(ADMIN_API_ENDPOINTS.CREATE_FRANCHISE, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};


export const updateFranchiseAccountStatus = async (id, status) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  const res = await axios.patch(
    ADMIN_API_ENDPOINTS.UPDATE_FRANCHISE_ACCOUNT_STATUS(id),
    { status },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};




/* ================= CAR SOLD (ADMIN) ================= */

// MARK CAR AS SOLD BY ADMIN (with ID proof image)
export const adminMarkCarAsSold = async (payload) => {
  const token = getAuthToken();
  if (!token) throw new Error("No auth token found.");

  // payload: {
  //   carId, soldPrice, buyerName, buyerContact,
  //   buyerIdProofType, paymentMethod,
  //   paymentReference?, remarks?, soldTo?, idProofFile?
  // }
  const fd = new FormData();
  fd.append("carId", payload.carId);
  fd.append("soldPrice", payload.soldPrice);
  fd.append("buyerName", payload.buyerName);
  fd.append("buyerContact", payload.buyerContact);
  fd.append("buyerIdProofType", payload.buyerIdProofType);
  fd.append("paymentMethod", payload.paymentMethod);

  if (payload.paymentReference) fd.append("paymentReference", payload.paymentReference);
  if (payload.remarks) fd.append("remarks", payload.remarks);
  if (payload.soldTo) fd.append("soldTo", payload.soldTo);
  if (payload.idProofFile) fd.append("buyerIdProofImage", payload.idProofFile);

  try {
    const res = await axios.post(ADMIN_API_ENDPOINTS.ADMIN_MARK_CAR_SOLD, fd, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};