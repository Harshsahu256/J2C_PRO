

//===============================
//  Testing for notification 
//===============================

import Franchise from "../Models/franchise.model.js";
import notify from "../Utils/notify.js";
import { uploadFileToSpaces, uploadMultipleFilesToSpaces, deleteFileFromSpaces } from "../Services/s3Service.js"; // 👈 Import S3 Services
import { State, City } from "../Models/lookupData.model.js";
import inquiryModel from "../Models/inquiry.model.js";
import carModel from "../Models/car.model.js";
import User from "../Models/user.model.js";
import Package from "../Models/package.model.js";
import { razorpayInstance } from "../Config/razorpay.js";
import crypto from "crypto";  
import { ApiError } from "../Utils/apiError.js";
import PackagePurchase from "../Models/packagePurchase.model.js";
import Inquiry from "../Models/inquiry.model.js";
import Car from "../Models/car.model.js";
import Deal from "../Models/deal.model.js";
import mongoose from "mongoose";
import TerritoryRequest from "../Models/TerritoryRequest.js"; 
 import Referral from "../Models/Referral.js"; // Import add karna mat bhoolna
import { sendMessage } from "../Utils/otpUtils.js";
import { Brand, CarModel } from "../Models/brand.model.js";


export const franchiseLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // 2️⃣ Find user with password
    const user = await User.findOne({
      email: email.toLowerCase(),
      role: "franchise",
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // 3️⃣ Password check
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // 4️⃣ Check franchise link
    const franchise = await Franchise.findOne({ owner: user._id });

    if (!franchise) {
      return res.status(403).json({
        success: false,
        message: "Franchise profile not linked",
      });
    }

    if (franchise.status !== "active") {
      return res.status(403).json({
        success: false,
        message: "Franchise account not active",
      });
    }

    // 5️⃣ Generate token (USING YOUR SCHEMA METHOD)
    const token = user.getSignedJwtToken();

    // 6️⃣ Success
    res.status(200).json({
      success: true,
      message: "Franchise login successful",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        pincode: user.pincode,
      },
      franchise: {
        id: franchise._id,
        managedCities: franchise.managedCities,
        status: franchise.status,
      },
    });

  } catch (error) {
    console.error("Franchise login error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};


// export const createFranchise = async (req, res) => {
//   let profileImageUrl = null;
//   let kycDocumentUrls = [];

//   try {
//     const {
//       fullName, email, phone, password, franchiseName, franchiseCode,
//       gstNumber, address, managedCities, country, state, city,
//       bankAccountNumber, ifscCode, commissionPercent, status = "inactive",

//     } = req.body;

//     // 1) Check if Email exists in User Model
//     const userExists = await User.findOne({ email: email.toLowerCase() });
//     if (userExists) {
//       return res.status(400).json({ message: "This email is already registered." });
//     }

//     // 2) Managed Pincodes/Cities check
//     const existingFranchise = await Franchise.findOne({ managedCities: { $in: managedCities } });
//     if (existingFranchise) {
//       return res.status(400).json({ success: false, message: "A franchise already exists for one of the selected cities/pincodes." });
//     }

//     // 3) Upload Files to S3
//     if (req.files?.profileImage) {
//       profileImageUrl = await uploadFileToSpaces(req.files.profileImage[0], "franchise-profiles");
//     }
//     if (req.files?.kycDocuments) {
//       kycDocumentUrls = await uploadMultipleFilesToSpaces(req.files.kycDocuments, "franchise-kyc");
//     }

//     // 4) CREATE USER FIRST (Role: Franchise, Status: Inactive)
//     const newUser = await User.create({
//       fullName,
//       email: email.toLowerCase(),
//       phone,
//       password, // Hashing is handled in User Schema pre-save
//       role: "franchise",
//       isActive: false // Login tab tak nahi hoga jab tak payment/admin active na kare
//     });

//     // 5) CREATE FRANCHISE & LINK OWNER
//     const franchise = await Franchise.create({
//       owner: newUser._id, // Link to User
//       fullName,
//       email: email.toLowerCase(),
//       phone,
//       password, // Keeping for record, though hashed in Franchise too
//       franchiseName,
//       franchiseCode,
//       gstNumber,
//       address,
//       managedCities,
//       state,
//       city,
//       bankAccountNumber,
//       ifscCode,
//       commissionPercent,
//       profileImage: profileImageUrl,
//       kycDocuments: kycDocumentUrls,
//       status: "inactive",
//       paymentStatus: "unpaid"
//     });

//     // 6) UPDATE USER WITH FRANCHISE ID
//     newUser.franchiseId = franchise._id;
//     await newUser.save();

//     // WHATSAPP: Franchise ko "franchise_welcome"
//     // Welcome {{1}}! Aapka franchise account {{2}} ban gaya hai... Registered email: {{3}}.
//     if (phone) {
//       sendMessage(
//         phone,
//         "franchise_welcome",
//         {
//           field_1: String(fullName).replace(/\s+/g, " ").trim(), // {{1}} naam
//           field_2: String(franchiseName || "Franchise"),         // {{2}} franchise naam
//           field_3: String(email).toLowerCase(),                  // {{3}} email
//         },
//         String(newUser._id)
//       ).catch((e) => console.error("franchise_welcome WhatsApp error:", e.message));
//     } else {
//       console.warn("franchise_welcome: franchise phone number not found");
//     }


//     res.status(201).json({
//       success: true,
//       message: "Franchise registered successfully. Please complete payment for activation.",
//       franchiseId: franchise._id,
//       userId: newUser._id
//     });

//   } catch (error) {
//     console.error("Error creating franchise:", error);
//     // Rollback logic (Optional)
//     res.status(500).json({ message: "Server Error", error: error.message });
//   }
// };

// ************************************************************************************************
//                       Update Franchise Status(Admin)
//*************************************************************************************************** 

export const createFranchise = async (req, res) => {
  let profileImageUrl = null;
  let kycDocumentUrls = [];
``
  try {
    const {
      fullName, email, phone, password, franchiseName, franchiseCode,
      gstNumber, address, managedCities, country, state, city,
      bankAccountNumber, ifscCode, commissionPercent, status = "inactive",
    } = req.body;

    // Status mapping (Suspended model mein isSuspended flag se chalta hai)
    const franchiseStatus = status === "active" ? "active" : "inactive";
    const isSuspended = status === "suspended";

    // 1) Check if Email exists in User Model
    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) {
      return res.status(400).json({ message: "This email is already registered." });
    }

    // 2) Managed Pincodes/Cities check
    const existingFranchise = await Franchise.findOne({ managedCities: { $in: managedCities } });
    if (existingFranchise) {
      return res.status(400).json({ success: false, message: "A franchise already exists for one of the selected cities/pincodes." });
    }

    // 3) Upload Files to S3
    if (req.files?.profileImage) {
      profileImageUrl = await uploadFileToSpaces(req.files.profileImage[0], "franchise-profiles");
    }
    if (req.files?.kycDocuments) {
      kycDocumentUrls = await uploadMultipleFilesToSpaces(req.files.kycDocuments, "franchise-kyc");
    }

    // 4) CREATE USER FIRST (Role: Franchise)
    const newUser = await User.create({
      fullName,
      email: email.toLowerCase(),
      phone,
      password, // Hashing is handled in User Schema pre-save
      role: "franchise",
      isActive: franchiseStatus === "active" && !isSuspended, // CHANGED
    });

    // 5) CREATE FRANCHISE & LINK OWNER
    const franchise = await Franchise.create({
      owner: newUser._id, // Link to User
      fullName,
      email: email.toLowerCase(),
      phone,
      password, // Keeping for record, though hashed in Franchise too
      franchiseName,
      franchiseCode,
      gstNumber,
      address,
      managedCities,
      state,
      city,
      bankAccountNumber,
      ifscCode,
      commissionPercent,
      profileImage: profileImageUrl,
      kycDocuments: kycDocumentUrls,
      status: franchiseStatus, // CHANGED
      isSuspended,             // NEW
      paymentStatus: "unpaid",
    });

    // 6) UPDATE USER WITH FRANCHISE ID
    newUser.franchiseId = franchise._id;
    await newUser.save();

    // WHATSAPP: Franchise ko "franchise_welcome"
      // WHATSAPP: franchise_welcome (Welcome {{1}}! account {{2}}, Registered Email: {{3}})
    if (phone) {
      const cleanEmail = String(email).toLowerCase();

      sendMessage(
        phone,
        "franchise_welcome",
        {
          field_1: String(fullName).replace(/\s+/g, " ").trim(),          // Welcome {{1}}!
          field_2: String(franchiseName || "Franchise"),                   // Your franchise account {{2}}
          field_3: `${cleanEmail} | Password: ${String(password)}`,        // Registered Email: {{3}}
        },
        String(newUser._id)
      ).catch((e) => console.error("franchise_welcome WhatsApp error:", e.message));
    } else {
      console.warn("franchise_welcome: franchise phone number not found");
    }

    res.status(201).json({
      success: true,
      message: "Franchise registered successfully. Please complete payment for activation.",
      franchiseId: franchise._id,
      userId: newUser._id,
    });
  } catch (error) {
    console.error("Error creating franchise:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

export const updateFranchiseStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { verificationStatus, paymentStatus } = req.body;

    const franchise = await Franchise.findById(id);
    if (!franchise) {
      return res.status(404).json({ message: "Franchise not found" });
    }

    const prevVerification = franchise.verificationStatus;
    const prevPayment = franchise.paymentStatus;

    // Update incoming fields
    if (verificationStatus) franchise.verificationStatus = verificationStatus;
    if (paymentStatus) franchise.paymentStatus = paymentStatus;

    // AUTO STATUS LOGIC
    if (
      franchise.verificationStatus === "verified" &&
      franchise.paymentStatus === "paid"
    ) {
      franchise.status = "active"; // 🎯 Fully activated

       if (franchise.owner) {
    await User.findByIdAndUpdate(franchise.owner, { 
      isActive: true,
      role: "franchise" // Safety ke liye role check
    });
  }
    } else {
      franchise.status = "inactive"; // ❌ Not fully ready
    }

    await franchise.save();

    // 🔔 Franchise notification: admin ne verification/payment status badla
    const verifChanged = verificationStatus && verificationStatus !== prevVerification;
    const payChanged = paymentStatus && paymentStatus !== prevPayment;
    if ((verifChanged || payChanged) && franchise.owner) {
      await notify({
        role: "franchise",
        userId: franchise.owner,
        title: franchise.status === "active" ? "Account Active" : "Account Update",
        message:
          franchise.status === "active"
            ? "Aapka franchise account active ho gaya hai"
            : `Aapke account ka status badla: verification ${franchise.verificationStatus}, payment ${franchise.paymentStatus}`,
        type: "account",
        link: "/franchise/dashboard",
      });
    }


        // WHATSAPP: Franchise ko "franchise_approved" (jab fully active ho jaye)
    if (franchise.status === "active" && (verifChanged || payChanged)) {
      if (franchise.phone) {
        sendMessage(
          franchise.phone,
          "franchise_approved",
          {
            field_1: String(franchise.fullName).replace(/\s+/g, " ").trim(), // {{1}} naam
            field_2: String(franchise.franchiseName || "Franchise"),         // {{2}} franchise
          },
          franchise.owner ? String(franchise.owner) : null
        ).catch((e) => console.error("franchise_approved WhatsApp error:", e.message));
      } else {
        console.warn("franchise_approved: franchise phone number not found");
      }
    }

    return res.status(200).json({
      success: true,
      message: "Franchise status updated",
      franchise,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


// ===================================================
//      GET : ALL FRANCHISES (ADMIN)
// ===================================================  

export const getAllFranchises = async (req, res) => {
  try {
    const {
      status,
      verificationStatus,
      paymentStatus,
      search = "",
      page = 1,
      limit = 10,
    } = req.query;

    const query = {};

    // ---------------------------
    // FILTERS
    // ---------------------------
    if (status) query.status = status;
    if (verificationStatus) query.verificationStatus = verificationStatus;
    if (paymentStatus) query.paymentStatus = paymentStatus;

    // ---------------------------
    // SEARCH
    // ---------------------------
    if (search.trim() !== "") {
      const searchRegex = new RegExp(search, "i");

      // find cities matching search
      const cities = await City.find({ name: searchRegex }).select("_id");
      const cityIds = cities.map((c) => c._id);

      query.$or = [
        { fullName: searchRegex },
        { email: searchRegex },
        { phone: searchRegex },
        { franchiseName: searchRegex },
        { franchiseCode: searchRegex },

        // city search
        { city: { $in: cityIds } },

        // managed cities search
        { managedCities: { $in: cityIds } },
      ];
    }

    // ---------------------------
    // PAGINATION
    // ---------------------------
    const skip = (Number(page) - 1) * Number(limit);

    // ---------------------------
    // FETCH DATA
    // ---------------------------
    const franchises = await Franchise.find(query)
      .populate({ path: "state", select: "name" })
      .populate({ path: "city", select: "name" })
      .populate({ path: "managedCities", select: "name" })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Franchise.countDocuments(query);

    // ---------------------------
    // RESPONSE
    // ---------------------------
    return res.status(200).json({
      success: true,
      message: "Franchises fetched successfully",
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / limit),
      },
      data: franchises,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while fetching franchises",
      error: error.message,
    });
  }
};

export const getFranchiseNamesOnly = async (req, res) => {
  try {
    const { search = "" } = req.query;
    let query = {};
 
    if (search.trim() !== "") {
      query.franchiseName = { $regex: search, $options: "i" };
    }
 
    const franchises = await Franchise.find(query)
      .select("franchiseName")
       .populate({
        path: "managedCities",
        select: "name" // Sirf city ka naam chahiye
      })
      .limit(20); // Search mein sirf top 20 dikhana kafi hota hai
 
    return res.status(200).json({
      success: true,
      data: franchises,
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
 
// ===================================================
//      UPDATE : FRANCHISE DETAILS (ADMIN)
// ===================================================  
// export const updateFranchise = async (req, res) => {
//   let newProfileImageUrl = null;
//   let newKycDocumentUrls = [];

//   try {
//     const { id } = req.params;

//     const franchise = await Franchise.findById(id);
//     if (!franchise) {
//       return res.status(404).json({ message: "Franchise not found" });
//     }

//     const {
//       fullName,
//       email,
//       phone,
//       franchiseName,
//       franchiseCode,
//       gstNumber,
//       address,
//       pincode,
//       country,
//       state,
//       city,
//       bankAccountNumber,
//       ifscCode,
//       commissionPercent,
//       assignedDealers
//     } = req.body;

//     // 🔁 EMAIL DUPLICATE CHECK (except current)
//     if (email && email !== franchise.email) {
//       const emailExist = await Franchise.findOne({ email });
//       if (emailExist) {
//         return res.status(400).json({ message: "Email already in use" });
//       }
//       franchise.email = email;
//     }

//     // 🔁 PINCODE DUPLICATE CHECK (except current)
//     if (pincode && pincode !== franchise.pincode) {
//       const pincodeExist = await Franchise.findOne({ pincode });
//       if (pincodeExist) {
//         return res.status(400).json({
//           message: `Franchise already exists for PINCODE: ${pincode}`,
//         });
//       }
//       franchise.pincode = pincode;
//     }

//     // ================= FILE UPDATE LOGIC =================

//     // 🖼️ PROFILE IMAGE UPDATE
//     if (req.files?.profileImage?.length > 0) {
//       newProfileImageUrl = await uploadFileToSpaces(
//         req.files.profileImage[0],
//         "franchise-profiles"
//       );

//       // Old image delete
//       if (franchise.profileImage) {
//         await deleteFileFromSpaces(franchise.profileImage);
//       }

//       franchise.profileImage = newProfileImageUrl;
//     }

//     // 📄 KYC DOCUMENTS UPDATE (replace)
//     if (req.files?.kycDocuments?.length > 0) {
//       newKycDocumentUrls = await uploadMultipleFilesToSpaces(
//         req.files.kycDocuments,
//         "franchise-kyc"
//       );

//       // Old KYC delete
//       if (franchise.kycDocuments?.length > 0) {
//         for (const url of franchise.kycDocuments) {
//           await deleteFileFromSpaces(url);
//         }
//       }

//       franchise.kycDocuments = newKycDocumentUrls;
//     }

//     // ================= FIELD UPDATE =================

//     if (fullName) franchise.fullName = fullName;
//     if (phone) franchise.phone = phone;
//     if (franchiseName) franchise.franchiseName = franchiseName;
//     if (franchiseCode) franchise.franchiseCode = franchiseCode;
//     if (gstNumber) franchise.gstNumber = gstNumber;
//     if (address) franchise.address = address;
//     if (country) franchise.country = country;
//     if (state) franchise.state = state;
//     if (city) franchise.city = city;
//     if (bankAccountNumber) franchise.bankAccountNumber = bankAccountNumber;
//     if (ifscCode) franchise.ifscCode = ifscCode;
//     if (commissionPercent !== undefined) franchise.commissionPercent = commissionPercent;
//     if (assignedDealers) franchise.assignedDealers = assignedDealers;

//     await franchise.save();

//     res.status(200).json({
//       success: true,
//       message: "Franchise updated successfully",
//       franchise,
//     });

//   } catch (error) {
//     console.error("Error updating franchise:", error);

//     // Rollback new uploads
//     if (newProfileImageUrl) await deleteFileFromSpaces(newProfileImageUrl);
//     if (newKycDocumentUrls.length > 0) {
//       for (const url of newKycDocumentUrls) {
//         await deleteFileFromSpaces(url);
//       }
//     }

//     res.status(500).json({ message: "Server Error", error: error.message });
//   }
// };
export const updateFranchise = async (req, res) => {
  let newProfileImageUrl = null;
  let newKycDocumentUrls = [];

  try {
    const { id } = req.params;

    const franchise = await Franchise.findById(id);
    if (!franchise) {
      return res.status(404).json({ message: "Franchise not found" });
    }

    let {
      fullName,
      email,
      phone,
      franchiseName,
      franchiseCode,
      gstNumber,
      address,
      pincode,
      country,
      state,
      city,
      bankAccountNumber,
      ifscCode,
      commissionPercent,
      assignedDealers
    } = req.body;

    // ================= DATA SANITIZATION (FIX) =================

    // 1. Fix State/City/Country (If they are coming as strings like "[object Object]")
    const sanitizeObjectId = (val) => {
      if (!val || val === "[object Object]") return null;
      if (mongoose.Types.ObjectId.isValid(val)) return val;
      return null;
    };

    // 2. Fix assignedDealers (Handle stringified array from FormData)
    let processedDealers = [];
    if (assignedDealers) {
      if (typeof assignedDealers === "string") {
        // Cleaning string: "[ 'id1,id2' ]" -> "id1,id2"
        processedDealers = assignedDealers
          .replace(/[\[\]'"]/g, "") // Brackets aur quotes hatao
          .split(",")               // Comma se split karo
          .map(id => id.trim())     // Spaces hatao
          .filter(id => mongoose.Types.ObjectId.isValid(id)); // Sirf valid IDs rakho
      } else if (Array.isArray(assignedDealers)) {
        processedDealers = assignedDealers.filter(id => mongoose.Types.ObjectId.isValid(id));
      }
    }

    // ================= VALIDATION & UPDATES =================

    if (email && email !== franchise.email) {
      const emailExist = await Franchise.findOne({ email });
      if (emailExist) return res.status(400).json({ message: "Email already in use" });
      franchise.email = email;
    }

    if (pincode && pincode !== franchise.pincode) {
      const pincodeExist = await Franchise.findOne({ pincode });
      if (pincodeExist) return res.status(400).json({ message: `Franchise exists for PINCODE: ${pincode}` });
      franchise.pincode = pincode;
    }

    // Files Logic (Same as your code)
    if (req.files?.profileImage?.length > 0) {
      newProfileImageUrl = await uploadFileToSpaces(req.files.profileImage[0], "franchise-profiles");
      if (franchise.profileImage) await deleteFileFromSpaces(franchise.profileImage);
      franchise.profileImage = newProfileImageUrl;
    }

    if (req.files?.kycDocuments?.length > 0) {
      newKycDocumentUrls = await uploadMultipleFilesToSpaces(req.files.kycDocuments, "franchise-kyc");
      if (franchise.kycDocuments?.length > 0) {
        for (const url of franchise.kycDocuments) await deleteFileFromSpaces(url);
      }
      franchise.kycDocuments = newKycDocumentUrls;
    }

    // ================= FIELD UPDATE WITH FIXES =================

    if (fullName) franchise.fullName = fullName;
    if (phone) franchise.phone = phone;
    if (franchiseName) franchise.franchiseName = franchiseName;
    if (franchiseCode) franchise.franchiseCode = franchiseCode;
    if (gstNumber) franchise.gstNumber = gstNumber;
    if (address) franchise.address = address;
    if (bankAccountNumber) franchise.bankAccountNumber = bankAccountNumber;
    if (ifscCode) franchise.ifscCode = ifscCode;
    if (commissionPercent !== undefined) franchise.commissionPercent = commissionPercent;

    // Apply Sanitized IDs
    if (country) franchise.country = sanitizeObjectId(country) || franchise.country;
    if (state) franchise.state = sanitizeObjectId(state) || franchise.state;
    if (city) franchise.city = sanitizeObjectId(city) || franchise.city;
    
    // Set Processed Array
    if (assignedDealers) franchise.assignedDealers = processedDealers;

    await franchise.save();

    res.status(200).json({
      success: true,
      message: "Franchise updated successfully",
      franchise,
    });

  } catch (error) {
    console.error("Error updating franchise:", error);
    // Rollback (Same as your code)
    if (newProfileImageUrl) await deleteFileFromSpaces(newProfileImageUrl);
    if (newKycDocumentUrls.length > 0) {
      for (const url of newKycDocumentUrls) await deleteFileFromSpaces(url);
    }
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// ===================================================
//      SUSPEND / ACTIVATE FRANCHISE (ADMIN)
// ===================================================
export const suspendFranchise = async (req, res) => {
  try {
    const { id } = req.params;
    const { suspend } = req.body; // true / false

    const franchise = await Franchise.findById(id);
    if (!franchise) {
      return res.status(404).json({ message: "Franchise not found" });
    }

    // ❌ Agar blacklisted hai to suspend/activate allow nahi
    if (franchise.isBlacklisted) {
      return res.status(403).json({
        message: "Blacklisted franchise cannot be suspended or activated",
      });
    }

    franchise.isSuspended = suspend;
    franchise.status = suspend ? "inactive" : "active";

    await franchise.save();

    // 🔔 Franchise notification: admin ne suspend / activate kiya
    if (franchise.owner) {
      await notify({
        role: "franchise",
        userId: franchise.owner,
        title: suspend ? "Account Suspended" : "Account Activated",
        message: suspend
          ? "Admin ne aapka franchise account suspend kar diya hai"
          : "Aapka franchise account dobara active kar diya gaya hai",
        type: "account",
        link: "/franchise/dashboard",
      });
    }


    // WHATSAPP: Franchise ko "franchise_status"
    // Aapki franchise {{1}} {{2}} kar di gayi hai.
    if (franchise.phone) {
      sendMessage(
        franchise.phone,
        "franchise_status",
        {
          field_1: String(franchise.franchiseName || "Franchise"), // {{1}} franchise
          field_2: suspend ? "suspend" : "activate",               // {{2}} suspend / activate
        },
        franchise.owner ? String(franchise.owner) : null
      ).catch((e) => console.error("franchise_status WhatsApp error:", e.message));
    } else {
      console.warn("franchise_status: franchise phone number not found");
    }


    return res.status(200).json({
      success: true,
      message: suspend
        ? "Franchise suspended successfully"
        : "Franchise activated successfully",
      data: {
        isSuspended: franchise.isSuspended,
        status: franchise.status,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


// ===================================================
//      BLACKLIST FRANCHISE (ADMIN)
// ===================================================
export const blacklistFranchise = async (req, res) => {
  try {
    const { id } = req.params;
    const { blacklist } = req.body; // true

    const franchise = await Franchise.findById(id);
    if (!franchise) {
      return res.status(404).json({ message: "Franchise not found" });
    }

    if (!blacklist) {
      return res.status(400).json({
        message: "Blacklist flag must be true",
      });
    }

    franchise.isBlacklisted = true;
    franchise.isSuspended = true;
    franchise.status = "inactive";

    await franchise.save();

    // 🔔 Franchise notification: admin ne blacklist kiya
    if (franchise.owner) {
      await notify({
        role: "franchise",
        userId: franchise.owner,
        title: "Account Blacklisted",
        message: "Admin ne aapka franchise account blacklist kar diya hai",
        type: "account",
        link: "/franchise/dashboard",
      });
    }


    // WHATSAPP: Franchise ko "franchise_blacklisted"
    if (franchise.phone) {
      const blReason = String(req.body.reason || "Policy violation")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 100);

      sendMessage(
        franchise.phone,
        "franchise_blacklisted",
        {
          field_1: String(franchise.franchiseName || "Franchise"), // {{1}} franchise
          field_2: blReason,                                       // {{2}} reason
        },
        franchise.owner ? String(franchise.owner) : null
      ).catch((e) => console.error("franchise_blacklisted WhatsApp error:", e.message));
    } else {
      console.warn("franchise_blacklisted: franchise phone number not found");
    }

    return res.status(200).json({
      success: true,
      message: "Franchise blacklisted permanently",
      data: {
        isBlacklisted: true,
        isSuspended: true,
        status: "inactive",
      },
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


export const unblacklistFranchise = async (req, res) => {
  try {
    const { id } = req.params;

    const franchise = await Franchise.findById(id);
    if (!franchise) {
      return res.status(404).json({ message: "Franchise not found" });
    }

    if (!franchise.isBlacklisted) {
      return res.status(400).json({ message: "Franchise is not blacklisted" });
    }

    franchise.isBlacklisted = false;
    franchise.isSuspended = false;
    franchise.status = "active";

    await franchise.save();

    if (franchise.owner) {
      await notify({
        role: "franchise",
        userId: franchise.owner,
        title: "Account Reactivated",
        message: "Admin ne aapka franchise account dobara activate kar diya hai",
        type: "account",
        link: "/franchise/dashboard",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Franchise reactivated successfully",
      data: {
        isBlacklisted: false,
        isSuspended: false,
        status: "active",
      },
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};



export const getPendingListings = async (req, res, next) => {
  try {
    // 🔐 token se direct franchise id
    const franchiseId = req.user?.franchiseId;

    if (!franchiseId) {
      return next(new ApiError(403, "Franchise ID missing in token"));
    }

    const franchise = await Franchise.findById(franchiseId);
    if (!franchise) {
      return next(new ApiError(404, "Franchise not found"));
    }

const listings = await carModel
  .find({
    pincode: { $in: franchise.managedCities },
    status: "pending_verification",
  })
  .select(
    "-approvedBy -approvalDate -rejectedBy -rejectionReason -rejectionDate -liveBy -liveDate -soldBy -soldDate -inquiries"
  );


    res.status(200).json({
      success: true,
      count: listings.length,
      data: listings,
    });
  } catch (err) {
    next(err);
  }
};



// ✅ Approve Listing with Comments
export const approveCarListing = async (req, res, next) => {
  try {
    const { carId } = req.params;
    const { comment } = req.body;

    const franchiseUserId = req.franchiseId; // same as reject ✅

    // ✅ comment mandatory
    if (!comment || comment.trim() === "") {
      return next(
        new ApiError(400, "Approval comment is required.")
      );
    }

    const car = await carModel.findById(carId);

    if (!car || car.status !== "pending_verification") {
      return next(
        new ApiError(404, "Car listing not found or not pending verification.")
      );
    }

    // ✅ approve logic
    car.status = "approved"; // ya "live" agar direct live karna ho
    car.approvalRemarks = comment;
    car.approvedBy = franchiseUserId;
    car.approvalDate = new Date();

    await car.save();

    res.status(200).json({
      success: true,
      message: "Car listing approved successfully.",
      data: car,
    });

  } catch (err) {
    next(err);
  }
};

// ✅ Edit Minor Info Only (SAFE)
export const editListingByFranchise = async (req, res, next) => {
  try {
    const { carId } = req.params;

    // ✅ allowed fields only
    const allowedFields = [
      "make",
      "model",
      "variant",
      "year",
      "kmDriven",
      "color",
      "expectedPrice",
      "negotiable",
      "description",
      "fuelType",
      "transmission"
    ];

    const updateData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    // ❌ empty update protection
    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update",
      });
    }

    const car = await carModel.findOneAndUpdate(
      {
        _id: carId,
        status: "pending_verification", // ✅ rule: only pending editable
      },
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!car) {
      return res.status(404).json({
        success: false,
        message: "Car not found or cannot be edited",
      });
    }

    res.status(200).json({
      success: true,
      message: "Listing updated successfully",
      data: car,
    });

  } catch (err) {
    next(err);
  }
};


export const getFranchiseListings = async (req, res, next) => {
  try {
    // 🔐 टोकन से फ्रेंचाइजी की ID निकालें
    const franchiseId = req.user?.franchiseId;

    if (!franchiseId) {
      return next(new ApiError(403, "Franchise ID missing in token"));
    }

    // 🎯 क्वेरी से स्टेटस लें
    const { status } = req.query;

    const allowedStatuses = [
      "pending_verification",
      "approved",
      "live",
      "sold",
      "rejected",
    ];

    // 🏎️ सीधा फ़िल्टर: कार के अंदर 'franchise' फ़ील्ड में इस फ्रेंचाइजी की ID होनी चाहिए
    // यह आपके पिछले Pincode या City वाले लॉजिक से बहुत तेज़ है
    const filter = {
      franchise: franchiseId,
    };

    // अगर स्टेटस भेजा गया है तो उसे फ़िल्टर में जोड़ें
    if (status) {
      if (!allowedStatuses.includes(status)) {
        return next(
          new ApiError(
            400,
            `Invalid status. Allowed: ${allowedStatuses.join(", ")}`
          )
        );
      }
      filter.status = status;
    }

    const listings = await carModel
      .find(filter)
      .populate("state", "name") // स्टेट का नाम देखने के लिए (नया)
      .populate("city", "name")  // शहर का नाम देखने के लिए
      .populate("model", "name") // मॉडल का नाम देखने के लिए
      .populate("brand", "name")  // ब्रांड का नाम देखने के लिए
      .select(
        "-approvedBy -approvalDate -rejectedBy -rejectionDate -liveBy -liveDate -soldBy  -inquiries"
      )
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      status: status || "all",
      count: listings.length,
      data: listings,
    });
  } catch (err) {
    next(err);
  }
};



export const rejectCarListing = async (req, res, next) => {
  try {
    const { carId } = req.params;
    const { reason } = req.body;

    const franchiseUserId = req.franchiseId; // ✅ FIX

    if (!reason) {
      return next(new ApiError(400, "A reason for rejection is required."));
    }

    const car = await carModel.findById(carId);

    if (!car || car.status !== "pending_verification") {
      return next(
        new ApiError(404, "Car listing not found or not pending verification.")
      );
    }

    car.status = "rejected";
    car.rejectionReason = reason;
    car.rejectedBy = franchiseUserId;
    car.rejectionDate = new Date();

    await car.save();

    // WHATSAPP: Seller ko "car_rejected"
    // {{1}} reject hui. Reason: {{2}}
    try {
      if (car.sellerMobile) {
        const [brandDoc, modelDoc] = await Promise.all([
          Brand.findById(car.brand).select("name").lean(),
          CarModel.findById(car.model).select("name").lean(),
        ]);

        const rejCarName =
          [car.year, brandDoc?.name, modelDoc?.name, car.variant].filter(Boolean).join(" ") ||
          car.make ||
          "Car";

        const cleanReason = String(reason).replace(/\s+/g, " ").trim().slice(0, 100);

        sendMessage(
          car.sellerMobile,
          "car_rejected",
          {
            field_1: rejCarName,  // {{1}} car
            field_2: cleanReason, // {{2}} reason (single line)
          },
          car.listedBy ? String(car.listedBy) : null
        ).catch((e) => console.error("car_rejected WhatsApp error:", e.message));
      } else {
        console.warn("car_rejected: seller phone number not found");
      }
    } catch (e) {
      console.error("car_rejected WhatsApp preparation error:", e.message);
    }


    res.status(200).json({
      success: true,
      message: "Car listing rejected successfully.",
      data: car,
    });

  } catch (err) {
    next(err);
  }
};


export const getMyLeads = async (req, res, next) => {
  try {
    const franchise = await Franchise.findOne({ owner: req.user.id });

    if (!franchise) {
      return res.status(404).json({
        success: false,
        message: "Franchise not found for this user"
      });
    }

    const leads = await inquiryModel.find({
      pincode: { $in: franchise.managedCities }
    })
    .populate("car")
    .populate("buyer");

    res.status(200).json({
      success: true,
      count: leads.length,
      data: leads
    });

  } catch (err) {
    next(err);
  }
};


export const getDashboardReports = async (req, res, next) => {
    try {
        const franchiseId = req.user.id;
        
        // 1. Month-wise Sales & Revenue
        const monthlySales = await Deal.aggregate([
            { $match: { franchiseId: franchiseId, status: 'sold' } },
            {
                $group: {
                    _id: { year: { $year: "$updatedAt" }, month: { $month: "$updatedAt" } },
                    totalSales: { $sum: 1 },
                    totalRevenue: { $sum: "$finalSellingPrice" }
                }
            },
            { $sort: { "_id.year": 1, "_id.month": 1 } }
        ]);

        // 2. Lead Conversion Rate (Example: Sold Deals / Total Deals)
        const totalDeals = await Deal.countDocuments({ franchiseId: franchiseId });
        const soldDeals = await Deal.countDocuments({ franchiseId: franchiseId, status: 'sold' });
        const leadConversionRate = totalDeals > 0 ? (soldDeals / totalDeals) * 100 : 0;

        res.status(200).json({
            success: true,
            data: {
                monthlySales,
                totalRevenueGenerated: monthlySales.reduce((acc, item) => acc + item.totalRevenue, 0),
                leadConversionRate: `${leadConversionRate.toFixed(2)}%`,
            }
        });

    } catch (err) {
        next(err);
    }
};


/* ============================================================
   CREATE PAYMENT ORDER (Franchise Pays)
============================================================ */
export const createFranchisePaymentOrder = async (req, res) => {
  try {
    const {  packageId } = req.body;
      const franchiseId = req.user.franchiseId; 

    const franchise = await Franchise.findById(franchiseId);
    if (!franchise) {
      return res.status(404).json({ message: "Franchise not found" });
    }

    if (franchise.verificationStatus !== "verified") {
      return res.status(400).json({ message: "Franchise not verified yet" });
    }

    const selectedPackage = await Package.findById(packageId);
    if (!selectedPackage || !selectedPackage.isActive) {
      return res.status(404).json({ message: "Invalid package" });
    }

    const order = await razorpayInstance.orders.create({
      amount: selectedPackage.price * 100,
      currency: "INR",
      receipt: `franchise_${franchise._id}`,
      notes: {
        type: "FRANCHISE_ACTIVATION",
        franchiseId: franchise._id.toString(),
        packageId: selectedPackage._id.toString(),
      },
    });

    res.status(200).json({
      success: true,
      order,
      package: selectedPackage
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};





// export const razorpayWebhook = async (req, res) => {
//   try {
//     const secret = process.env.RZP_WEBHOOK_SECRET;

//     const shasum = crypto
//       .createHmac("sha256", secret)
//       .update(JSON.stringify(req.body))
//       .digest("hex");

//     if (shasum !== req.headers["x-razorpay-signature"]) {
//       return res.status(400).json({ message: "Invalid signature" });
//     }

//     const event = req.body;
//     if (event.event !== "payment.captured") {
//       return res.json({ ok: true });
//     }

//     const payment = event.payload.payment.entity;
//     const { type, franchiseId, packageId } = payment.notes || {};

//     // ==============================
//     // 🟢 CAR LISTING PACKAGE
//     // ==============================
//     if (type === "CAR_LISTING_PACKAGE") {
//       const purchase = await PackagePurchase.findOne({
//         razorpayOrderId: payment.order_id,
//       });

//       if (!purchase) return res.json({ ok: true });

//       const pkg = await Package.findById(packageId);
//       if (!pkg) return res.json({ ok: true });

//       await PackagePurchase.findByIdAndUpdate(purchase._id, {
//         status: "SUCCESS",
//         razorpayPaymentId: payment.id,
//       });

//       // 🔥 DIRECT FRANCHISE UPDATE
//       await Franchise.findByIdAndUpdate(franchiseId, {
//         $inc: { listingLimit: pkg.carListingLimit },
//         activePackage: packageId,
//       });

//       return res.json({ ok: true });
//     }

//     // ==============================
//     // 🟢 FRANCHISE ACTIVATION
//     // ==============================
//     if (type === "FRANCHISE_ACTIVATION") {
//       const franchise = await Franchise.findById(franchiseId).select("+password");
//       const selectedPackage = await Package.findById(packageId);

//       if (!franchise || !selectedPackage) return res.json({ ok: true });

//       // 👤 CREATE USER IF NOT EXISTS
//       if (!franchise.owner) {
//         const user = await User.create({
//           fullName: franchise.fullName,
//           email: franchise.email,
//           phone: franchise.phone,
//           password: franchise.password,
//           role: "franchise",
//           franchiseId: franchise._id,
//         });
//         franchise.owner = user._id;
//       }

//       franchise.paymentStatus = "paid";
//       franchise.status = "active";
//       franchise.activePackage = packageId;
//       franchise.commissionPercent = selectedPackage.commissionPercent || 0;

//       await franchise.save();
//       return res.json({ ok: true });
//     }

//     res.json({ ok: true });
//   } catch (err) {
//     console.error("Webhook error:", err);
//     res.status(500).json({ message: "Webhook failed" });
//   }
// };


export const razorpayWebhook = async (req, res) => {
  try {
    const secret = process.env.RZP_WEBHOOK_SECRET;

    const shasum = crypto
      .createHmac("sha256", secret)
      .update(JSON.stringify(req.body))
      .digest("hex");

    if (shasum !== req.headers["x-razorpay-signature"]) {
      return res.status(400).json({ message: "Invalid signature" });
    }

    const event = req.body;
    if (event.event !== "payment.captured") {
      return res.json({ ok: true });
    }

    const payment = event.payload.payment.entity;
    const { type, userId, franchiseId, packageId, discountApplied } = payment.notes || {};

    // ==============================
    // 🟢 CAR LISTING PACKAGE
    // ==============================
    if (type === "CAR_LISTING_PACKAGE") {
      const purchase = await PackagePurchase.findOne({
        razorpayOrderId: payment.order_id,
      });

      if (!purchase) return res.json({ ok: true });
      const alreadyPaid = purchase.status === "SUCCESS"; // webhook retry / verifyPackagePayment duplicate se bachne ke liye

      const pkg = await Package.findById(packageId);
      if (!pkg) return res.json({ ok: true });

      // 🔥 Referral Discount Consumption Logic
      // Agar discount apply hua tha, toh referer ka reward mark kar do
      if (discountApplied === "true") {
        await Referral.findOneAndUpdate(
          { referrer: userId, isRewardUsed: false }, 
          { isRewardUsed: true, status: "completed" }
        );
      }

      await PackagePurchase.findByIdAndUpdate(purchase._id, {
        status: "SUCCESS",
        razorpayPaymentId: payment.id,
      });

      // 🔥 DIRECT FRANCHISE UPDATE
      // (Note: Agar dealer listing khareed raha hai, toh yahan dealer/franchise ka logic check kar lein)
      await Franchise.findByIdAndUpdate(franchiseId, {
        $inc: { listingLimit: pkg.carListingLimit },
        activePackage: packageId,
      });

      // 🔔 Admin notification: package purchased
      if (!alreadyPaid) {
        const fr = await Franchise.findById(purchase.franchise || franchiseId).select("fullName phone owner"); // order notes me franchiseId nahi hota, isliye purchase se lo
        await notify({
          role: "admin",
          title: "Package Purchased",
          message: `${fr?.fullName || "Franchise"} ne "${pkg.name}" package kharida`,
          type: "package",
          link: "/admin/franchises",
        });
                // WHATSAPP: Franchise ko "package_payment_success"
        if (fr?.phone) {
          sendMessage(
            fr.phone,
            "package_payment_success",
            {
              field_1: String(fr.fullName).replace(/\s+/g, " ").trim(),
              field_2: String(pkg.name),
              field_3: String(Math.round(Number(purchase.amount))),
            },
            fr.owner ? String(fr.owner) : null
          ).catch((e) => console.error("package_payment_success WhatsApp error:", e.message));
        } else {
          console.warn("package_payment_success: franchise phone number not found");
        }
      }

      return res.json({ ok: true });
    }

    // ==============================
    // 🟢 FRANCHISE ACTIVATION
    // ==============================
    if (type === "FRANCHISE_ACTIVATION") {
      const franchise = await Franchise.findById(franchiseId).select("+password");
      const selectedPackage = await Package.findById(packageId);

      if (!franchise || !selectedPackage) return res.json({ ok: true });

      // 👤 CREATE USER IF NOT EXISTS
      if (!franchise.owner) {
        const user = await User.create({
          fullName: franchise.fullName,
          email: franchise.email,
          phone: franchise.phone,
          password: franchise.password,
          role: "franchise",
          franchiseId: franchise._id,
        });
        franchise.owner = user._id;
      }

      const alreadyActive = franchise.status === "active" && franchise.paymentStatus === "paid";

      franchise.paymentStatus = "paid";
      franchise.status = "active";
      franchise.activePackage = packageId;
      franchise.commissionPercent = selectedPackage.commissionPercent || 0;

      await franchise.save();

      // 🔔 Admin notification: new franchise active
      if (!alreadyActive) {
        await notify({
          role: "admin",
          title: "New Franchise Active",
          message: `${franchise.fullName} ka payment hua, franchise active ho gaya`,
          type: "franchise",
          link: "/admin/franchises",
        });
      }

      return res.json({ ok: true });
    }

    res.json({ ok: true });
  } catch (err) {
    console.error("Webhook error:", err);
    res.status(500).json({ message: "Webhook failed" });
  }
};


export const createFranchiseCar = async (req, res, next) => {

  const uploadedImages = [];
  const uploadedDocs = [];

  try {

    const { id: userId, role, franchiseId } = req.user;

    if (role !== "franchise") {
      throw new ApiError(403, "Only franchise can self list cars");
    }

    const franchise = await Franchise.findById(franchiseId);

    if (!franchise) {
      throw new ApiError(404, "Franchise profile not found");
    }

    if (franchise.usedListings >= franchise.listingLimit) {
      throw new ApiError(
        403,
        "Free listing limit exhausted. Please purchase a package."
      );
    }

    const {
      brand,
      model,
      variant,
      year,
      kmDriven,
      fuelType,
      transmission,
      expectedPrice,
      description,
      registrationCity,
      registrationState,
      registrationNumber,
      noOfOwners,
      color,
      negotiable,
      rcAvailable,
      insuranceType,
      insuranceExpiry,
      duplicateKey,
      insuranceMismatch,
      roadTaxPaid,
      roadTaxValidity,
      cngLpgFitmentInRC
    } = req.body;

  

    if (!req.files?.images?.length) {
      throw new ApiError(400, "At least one car image is required");
    }

    // ================================
    // UPLOAD IMAGES
    // ================================

    const images = await Promise.all(
      req.files.images.map(async (file) => {
        const url = await uploadFileToSpaces(file, "car-images");
        uploadedImages.push(url); // track uploaded file
        return url;
      })
    );

    // ================================
    // UPLOAD DOCUMENTS
    // ================================

    const documents = req.files?.documents
      ? await Promise.all(
          req.files.documents.map(async (file) => {
            const url = await uploadFileToSpaces(file, "car-documents");
            uploadedDocs.push(url);
            return url;
          })
        )
      : [];

    // ================================
    // CREATE CAR
    // ================================

    const car = await carModel.create({

      sellerType: "franchise",

      sellerName: franchise.fullName,
      sellerMobile: franchise.phone,
      sellerEmail: franchise.email,

     state: franchise.state,
     city: franchise.managedCities[0] || franchise.city,
     
      brand,
      model,
      variant,
      year,
      kmDriven,
      fuelType,
      transmission,
      expectedPrice,
      description,

      registrationCity,
      registrationState,
      registrationNumber,
      noOfOwners,
      color,
      negotiable: negotiable === "true" || negotiable === true,

      images,
      documents,

      rcAvailable: rcAvailable === "true" || rcAvailable === true,
      insuranceType,
      insuranceExpiry: insuranceExpiry ? new Date(insuranceExpiry) : null,
      duplicateKey: duplicateKey === "true" || duplicateKey === true,
      insuranceMismatch,
      roadTaxPaid,
      roadTaxValidity: roadTaxValidity ? new Date(roadTaxValidity) : null,
      cngLpgFitmentInRC: cngLpgFitmentInRC === "true" || cngLpgFitmentInRC === true,

      listedBy: userId,
      franchise: franchiseId,
      isFranchiseListing: true,
      listingType: "self",

      status: "live",
      inspectionStatus: "completed",

      liveBy: userId,
      liveDate: new Date()

    });

    franchise.usedListings += 1;
    await franchise.save();

    res.status(201).json({
      success: true,
      message: "Franchise car listed successfully",
      remainingLimit: franchise.listingLimit - franchise.usedListings,
      data: car
    });

  } catch (err) {

    // ================================
    // 🔥 ROLLBACK FILES
    // ================================

    const allFiles = [...uploadedImages, ...uploadedDocs];

    await Promise.all(
      allFiles.map(async (fileUrl) => {
        try {
          await deleteFileFromSpaces(fileUrl);
        } catch (e) {
          console.error("Rollback delete failed:", fileUrl);
        }
      })
    );

    next(err);
  }
};
 


export const getFranchiseCars = async (req, res, next) => {
  try {
    if (req.user.role !== "franchise") {
      throw new ApiError(403, "Only franchise can access this");
    }

    const franchiseId = req.user.franchiseId;

    const cars = await carModel.find({
      franchise: franchiseId,
      isFranchiseListing: true
    })
      .sort({ createdAt: -1 })
      .populate("brand", "name")
      .populate("model", "name")
      .select(`
        sellerType
        brand
        model
        variant
        year
        registrationCity
        registrationState
        registrationNumber
        kmDriven
        fuelType
        transmission
        noOfOwners
        color
        expectedPrice
        negotiable
        rcAvailable
        insuranceType
        insuranceExpiry
        roadTaxPaid
        duplicateKey
        cngLpgFitmentInRC
        images
        description
        documents
        createdAt
        status
        inspectionStatus
      `);

    res.status(200).json({
      success: true,
      total: cars.length,
      data: cars
    });

  } catch (err) {
    next(err);
  }
};



export const editFranchiseCar = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { role, franchiseId } = req.user;

    if (role !== "franchise") {
      throw new ApiError(403, "Only franchise can edit listings");
    }

    const car = await carModel.findOne({
      _id: id,
      franchise: franchiseId,
      isFranchiseListing: true
    });

    if (!car) {
      throw new ApiError(404, "Car listing not found");
    }

    // 🔥 UPDATED ALLOWED FIELDS
    const allowedFields = [
      "brand",
      "model",
      "variant",
      "year",
      "kmDriven",
      "fuelType",
      "transmission",
      "expectedPrice",
      "description",
      "registrationCity",
      "registrationState",
      "registrationNumber",
      "noOfOwners",
      "color",
      "negotiable",

      // 🔥 NEW
      "rcAvailable",
      "insuranceType",
      "insuranceExpiry",
      "insuranceMismatch",
      "duplicateKey",
      "roadTaxPaid",
      "roadTaxValidity",
      "cngLpgFitmentInRC"
    ];

    const updateData = {};

    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    // 🖼️ IMAGES
    if (req.files?.images) {
      const newImages = await Promise.all(
        req.files.images.map(file =>
          uploadFileToSpaces(file, "car-images")
        )
      );
      updateData.images = [...car.images, ...newImages];
    }

    // 📄 DOCUMENTS
    if (req.files?.documents) {
      const newDocs = await Promise.all(
        req.files.documents.map(file =>
          uploadFileToSpaces(file, "car-documents")
        )
      );
      updateData.documents = [...car.documents, ...newDocs];
    }

    const updatedCar = await carModel.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: "Car listing updated successfully",
      data: updatedCar
    });

  } catch (err) {
    next(err);
  }
};

export const deleteFranchiseCar = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { role, franchiseId } = req.user;

    if (role !== "franchise") {
      throw new ApiError(403, "Only franchise can delete listings");
    }

    const car = await carModel.findOne({
      _id: id,
      franchise: franchiseId,
      isFranchiseListing: true
    });

    if (!car) {
      throw new ApiError(404, "Car not found or unauthorized");
    }

    // 🗑️ DELETE IMAGES
    if (car.images?.length) {
      await Promise.all(
        car.images.map(imageUrl => deleteFileFromSpaces(imageUrl))
      );
    }

    // 🗑️ DELETE DOCUMENTS
    if (car.documents?.length) {
      await Promise.all(
        car.documents.map(docUrl => deleteFileFromSpaces(docUrl))
      );
    }

    await carModel.deleteOne({ _id: id });

    // ➖ RESTORE LISTING SLOT (SAFE)
    await Franchise.findByIdAndUpdate(franchiseId, {
      $inc: { usedListings: -1 }
    });

    res.status(200).json({
      success: true,
      message: "Car deleted successfully"
    });

  } catch (err) {
    next(err);
  }
};




// export const createPackageOrder = async (req, res, next) => {
//   try {
//     // const { franchiseId, packageId } = req.body;

//      const franchiseId = req.user.franchiseId;
//     const { packageId } = req.body;
 

//     const pkg = await Package.findById(packageId);
//     if (!pkg || pkg.packageType !== "CAR_LISTING") {
//       throw new ApiError(404, "Invalid package selected");
//     }

//     const order = await razorpayInstance.orders.create({
//       amount: pkg.price * 100,
//       currency: "INR",
//       receipt: `pkg_${Date.now()}`,

//    notes: {
//   type: "CAR_LISTING_PACKAGE", // 🔥 SAME AS WEBHOOK
//   franchiseId,
//   packageId
// }
//     });

//     // Save pending purchase
//     await PackagePurchase.create({
//       franchise: franchiseId,
//       package: packageId,
//       amount: pkg.price,
//       razorpayOrderId: order.id,
//       status: "PENDING",
//     });

//     res.status(200).json({
//       success: true,
//       order
//     });

//   } catch (err) {
//     next(err);
//   }
// };

///////////////////////// optonl banya hai bhai /////////////////////////
export const createPackageOrder = async (req, res, next) => {
  try {
    const userId = req.user.id; // Dealer/Franchise ID
    const { packageId } = req.body;

    const pkg = await Package.findById(packageId);
    if (!pkg || pkg.packageType !== "CAR_LISTING") {
      throw new ApiError(404, "Invalid package selected");
    }

    let finalPrice = pkg.price;
    let discountApplied = false;

    // 1. Check for valid referral reward (10% discount)
    // Hum "Referral" model check kar rahe hain
    const referral = await Referral.findOne({ referrer: userId, isRewardUsed: false });
    
    if (referral) {
        finalPrice = pkg.price * 0.9; // 10% discount
        discountApplied = true;
    }

    // 2. Razorpay Order Create (Discounted Price par)
    const order = await razorpayInstance.orders.create({
      amount: Math.round(finalPrice * 100),
      currency: "INR",
      receipt: `pkg_${Date.now()}`,
      notes: {
        type: "CAR_LISTING_PACKAGE",
        userId: userId,
        packageId: packageId,
        discountApplied: discountApplied ? "true" : "false" // Webhook ke liye flag
      }
    });

    // 3. Save pending purchase with final price
    await PackagePurchase.create({
      franchise: req.user.franchiseId, // ya dealerId depend karta hai kya store kar rahe hain
      package: packageId,
      amount: finalPrice,
      razorpayOrderId: order.id,
      status: "PENDING",
    });

    res.status(200).json({
      success: true,
      order,
      discountApplied,
      finalPrice
    });

  } catch (err) {
    next(err);
  }
};




export const verifyPackagePayment = async (req, res, next) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      throw new ApiError(400, "Payment verification failed");
    }

    const purchase = await PackagePurchase.findOne({
      razorpayOrderId: razorpay_order_id
    }).populate("package franchise");

    if (!purchase) {
      throw new ApiError(404, "Purchase record not found");
    }

    const alreadyPaid = purchase.status === "SUCCESS"; // webhook pehle process kar chuka ho to dobara notify nahi

    // ✅ Update purchase
    purchase.status = "SUCCESS";
    purchase.razorpayPaymentId = razorpay_payment_id;
    purchase.razorpaySignature = razorpay_signature;
    await purchase.save();

    // 🔥 INCREASE FRANCHISE LIMIT
    purchase.franchise.listingLimit += purchase.package.carListingLimit;
    await purchase.franchise.save();

    // 🔔 Admin notification: package purchased
    if (!alreadyPaid) {
      await notify({
        role: "admin",
        title: "Package Purchased",
        message: `${purchase.franchise.fullName} ne "${purchase.package.name}" package kharida`,
        type: "package",
        link: "/admin/franchises",
      });
    }

      // WHATSAPP: Franchise ko "package_payment_success"
      if (purchase.franchise?.phone) {
        sendMessage(
          purchase.franchise.phone,
          "package_payment_success",
          {
            field_1: String(purchase.franchise.fullName).replace(/\s+/g, " ").trim(), // {{1}} naam
            field_2: String(purchase.package.name),                                   // {{2}} package
            field_3: String(Math.round(Number(purchase.amount))),                     // {{3}} amount
          },
          purchase.franchise.owner ? String(purchase.franchise.owner) : null
        ).catch((e) => console.error("package_payment_success WhatsApp error:", e.message));
      } else {
        console.warn("package_payment_success: franchise phone number not found");
      }

    res.status(200).json({
      success: true,
      message: "Payment successful & package activated"
    });

  } catch (err) {
    next(err);
  }
};




// export const getFranchiseDashboardReports = async (req, res) => {
//   try {
//     if (!req.user?.franchiseId) {
//       return res.status(401).json({
//         success: false,
//         message: "Franchise not authorized"
//       });
//     }

//     const franchiseId = req.user.franchiseId;

//     const [
//       pendingListings,
//       approvedListings,
//       rejectedListings,
//       myListings,
//       activeLeads,
//       dealsInProgress,
//       carsSold // 👈 NEW
//     ] = await Promise.all([

//       Car.countDocuments({
//         franchise: franchiseId,
//         status: "pending_verification"
//       }),

//       Car.countDocuments({
//         franchise: franchiseId,
//         status: "approved"
//       }),

//       Car.countDocuments({
//         franchise: franchiseId,
//         status: "rejected"
//       }),

//       Car.countDocuments({
//         franchise: franchiseId
//       }),

//       Inquiry.countDocuments({
//         assignedFranchise: franchiseId,
//         status: { $in: ["pending", "contacted", "new"] }
//       }),

//       Deal.countDocuments({
//         franchise: franchiseId,
//         status: { $in: ["negotiating", "accepted"] }
//       }),

//       // ✅ SOLD CARS COUNT
//       Car.countDocuments({
//         franchise: franchiseId,
//         status: "sold"
//       })
//     ]);

//     return res.json({
//       success: true,
//       stats: {
//         pendingListings,
//         approvedListings,
//         rejectedListings,
//         myListings,
//         activeLeads,
//         dealsInProgress,
//         carsSold // 👈 RESPONSE ME ADD
//       }
//     });

//   } catch (error) {
//     console.error("Franchise Dashboard Error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal server error"
//     });
//   }
// };

// ============================================================
//  getFranchiseDashboardReports  —  UPGRADED VERSION
//  Yeh API franchise dashboard ke liye saara data deti hai:
//  Cars, Inspections, Dealers, Inquiries, Revenue aur Activity
// ============================================================

// export const getFranchiseDashboardReports = async (req, res) => {
//   try {
//     if (!req.user?.franchiseId) {
//       return res.status(401).json({
//         success: false,
//         message: "Franchise not authorized",
//       });
//     }

//     const franchiseId = req.user.franchiseId;

//     // ─── Date ranges for trends ────────────────────────────
//     const now = new Date();

//     const startOfToday = new Date(now);
//     startOfToday.setHours(0, 0, 0, 0);

//     const startOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
//     const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
//     const endOfLastMonth   = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);

//     const last7Days  = new Date(now - 7  * 24 * 60 * 60 * 1000);
//     const last30Days = new Date(now - 30 * 24 * 60 * 60 * 1000);

//     // ─── All queries parallel mein chalao ─────────────────
//     const [
//       // ── Car / Listing stats ──────────────────────────────
//       pendingListings,
//       approvedListings,
//       liveListings,
//       rejectedListings,
//       soldListings,
//       totalListings,
//       newListingsToday,
//       newListingsThisMonth,
//       newListingsLastMonth,

//       // ── Franchise ka khud ka listings (isFranchiseListing) ─
//       selfListingsTotal,
//       selfListingsLive,
//       selfListingsSold,

//       // ── Inspection stats ──────────────────────────────────
//       totalInspectors,
//       pendingInspections,
//       scheduledInspections,
//       completedInspections,
//       rejectedInspections,

//       // ── Dealer stats ──────────────────────────────────────
//       totalDealers,
//       activeDealers,

//       // ── Inquiry stats ─────────────────────────────────────
//       totalInquiries,
//       pendingInquiries,
//       contactedInquiries,
//       closedInquiries,
//       newInquiriesToday,
//       newInquiriesThisMonth,

//       // ── Deal stats ────────────────────────────────────────
//       totalDeals,
//       negotiatingDeals,
//       acceptedDeals,
//       completedDeals,
//       cancelledDeals,

//       // ── Revenue / sold car data ───────────────────────────
//       soldCarsThisMonth,
//       soldCarsLastMonth,
//       revenueAggregation,
//       revenueThisMonth,
//       revenueLastMonth,

//       // ── Recent activity for feed ──────────────────────────
//       recentListings,
//       recentInquiries,
//       recentDeals,

//     ] = await Promise.all([

//       // ── Car status counts ──────────────────────────────────
//       Car.countDocuments({ franchise: franchiseId, status: "pending_verification" }),
//       Car.countDocuments({ franchise: franchiseId, status: "approved" }),
//       Car.countDocuments({ franchise: franchiseId, status: "live" }),
//       Car.countDocuments({ franchise: franchiseId, status: "rejected" }),
//       Car.countDocuments({ franchise: franchiseId, status: "sold" }),
//       Car.countDocuments({ franchise: franchiseId }),
//       Car.countDocuments({ franchise: franchiseId, createdAt: { $gte: startOfToday } }),
//       Car.countDocuments({ franchise: franchiseId, createdAt: { $gte: startOfThisMonth } }),
//       Car.countDocuments({ franchise: franchiseId, createdAt: { $gte: startOfLastMonth, $lte: endOfLastMonth } }),

//       // ── Franchise self-listings ────────────────────────────
//       Car.countDocuments({ franchise: franchiseId, isFranchiseListing: true }),
//       Car.countDocuments({ franchise: franchiseId, isFranchiseListing: true, status: "live" }),
//       Car.countDocuments({ franchise: franchiseId, isFranchiseListing: true, status: "sold" }),

//       // ── Inspector counts ──────────────────────────────────
//       User.countDocuments({ role: "inspection", franchiseId }),
//       Car.countDocuments({ franchise: franchiseId, inspectionStatus: "pending" }),
//       Car.countDocuments({ franchise: franchiseId, inspectionStatus: "scheduled" }),
//       Car.countDocuments({ franchise: franchiseId, inspectionStatus: "completed" }),
//       Car.countDocuments({ franchise: franchiseId, inspectionStatus: "rejected" }),

//       // ── Dealer counts ─────────────────────────────────────
//       User.countDocuments({ franchiseId, role: "dealer" }),
//       User.countDocuments({ franchiseId, role: "dealer", isActive: true }),

//       // ── Inquiry counts ────────────────────────────────────
//       Inquiry.countDocuments({ assignedFranchise: franchiseId }),
//       Inquiry.countDocuments({ assignedFranchise: franchiseId, status: { $in: ["pending", "new"] } }),
//       Inquiry.countDocuments({ assignedFranchise: franchiseId, status: "contacted" }),
//       Inquiry.countDocuments({ assignedFranchise: franchiseId, status: "closed" }),
//       Inquiry.countDocuments({ assignedFranchise: franchiseId, createdAt: { $gte: startOfToday } }),
//       Inquiry.countDocuments({ assignedFranchise: franchiseId, createdAt: { $gte: startOfThisMonth } }),

//       // ── Deal counts ───────────────────────────────────────
//       Deal.countDocuments({ franchise: franchiseId }),
//       Deal.countDocuments({ franchise: franchiseId, status: "negotiating" }),
//       Deal.countDocuments({ franchise: franchiseId, status: "accepted" }),
//       Deal.countDocuments({ franchise: franchiseId, status: "completed" }),
//       Deal.countDocuments({ franchise: franchiseId, status: "cancelled" }),

//       // ── Sold car trend ────────────────────────────────────
//       Car.countDocuments({ franchise: franchiseId, status: "sold", soldDate: { $gte: startOfThisMonth } }),
//       Car.countDocuments({ franchise: franchiseId, status: "sold", soldDate: { $gte: startOfLastMonth, $lte: endOfLastMonth } }),

//       // ── Revenue aggregation (total) ───────────────────────
//       Car.aggregate([
//         { $match: { franchise: franchiseId, status: "sold", soldPrice: { $exists: true, $gt: 0 } } },
//         { $group: { _id: null, total: { $sum: "$soldPrice" }, avg: { $avg: "$soldPrice" }, count: { $sum: 1 } } },
//       ]),

//       // ── Revenue this month ────────────────────────────────
//       Car.aggregate([
//         {
//           $match: {
//             franchise: franchiseId,
//             status: "sold",
//             soldPrice: { $exists: true, $gt: 0 },
//             soldDate: { $gte: startOfThisMonth },
//           },
//         },
//         { $group: { _id: null, total: { $sum: "$soldPrice" } } },
//       ]),

//       // ── Revenue last month ────────────────────────────────
//       Car.aggregate([
//         {
//           $match: {
//             franchise: franchiseId,
//             status: "sold",
//             soldPrice: { $exists: true, $gt: 0 },
//             soldDate: { $gte: startOfLastMonth, $lte: endOfLastMonth },
//           },
//         },
//         { $group: { _id: null, total: { $sum: "$soldPrice" } } },
//       ]),

//       // ── Recent activity feeds ─────────────────────────────
//      Car.find({ franchise: franchiseId })
//   .sort({ createdAt: -1 })
//   .limit(5)
//   .populate("brand", "name")
//   .populate("model", "name")
//   .populate("state", "name")
//   .populate("city", "name")
//   .select("brand model year status createdAt sellerName expectedPrice images"),

//      Inquiry.find({ assignedFranchise: franchiseId })
//   .sort({ createdAt: -1 })
//   .limit(5)
//   .populate({
//     path: "car",
//     select: "make model year",
//     populate: {
//       path: "model",
//       select: "name",
//     },
//   })
//   .populate("buyer", "fullName phone")
//   .select("status createdAt"),

//       Deal.find({ franchise: franchiseId })
//         .sort({ createdAt: -1 })
//         .limit(5)
//         .select("status createdAt dealAmount"),
//     ]);

//     // ─── Last 7 days listing trend (bar chart ke liye) ──────
//     const listingTrend = await Car.aggregate([
//       {
//         $match: {
//           franchise: franchiseId,
//           createdAt: { $gte: last7Days },
//         },
//       },
//       {
//         $group: {
//           _id: {
//             $dateToString: { format: "%Y-%m-%d", date: "$createdAt" },
//           },
//           count: { $sum: 1 },
//         },
//       },
//       { $sort: { _id: 1 } },
//     ]);

//     // ─── Last 6 months sold trend (monthly) ─────────────────
//     const start6Months = new Date(now.getFullYear(), now.getMonth() - 5, 1);
//     const soldTrend = await Car.aggregate([
//       {
//         $match: {
//           franchise: franchiseId,
//           status: "sold",
//           soldDate: { $gte: start6Months },
//         },
//       },
//       {
//         $group: {
//           _id: {
//             $dateToString: { format: "%Y-%m", date: "$soldDate" },
//           },
//           count:   { $sum: 1 },
//           revenue: { $sum: "$soldPrice" },
//         },
//       },
//       { $sort: { _id: 1 } },
//     ]);

//     // ─── Fuel type breakdown (pie chart ke liye) ────────────
//     const fuelBreakdown = await Car.aggregate([
//       { $match: { franchise: franchiseId } },
//       { $group: { _id: "$fuelType", count: { $sum: 1 } } },
//       { $sort: { count: -1 } },
//     ]);

//     // ─── Inquiry status breakdown ───────────────────────────
//     const inquiryBreakdown = await Inquiry.aggregate([
//       { $match: { assignedFranchise: franchiseId } },
//       { $group: { _id: "$status", count: { $sum: 1 } } },
//     ]);

//     // ─── Revenue calculations ───────────────────────────────
//     const revTotal     = revenueAggregation[0]?.total   ?? 0;
//     const revAvg       = revenueAggregation[0]?.avg     ?? 0;
//     const revThisMonth = revenueThisMonth[0]?.total     ?? 0;
//     const revLastMonth = revenueLastMonth[0]?.total     ?? 0;

//     // MoM % change (listings)
//     const listingsMoMChange =
//       newListingsLastMonth > 0
//         ? (((newListingsThisMonth - newListingsLastMonth) / newListingsLastMonth) * 100).toFixed(1)
//         : null;

//     // MoM % change (sold cars)
//     const soldMoMChange =
//       soldCarsLastMonth > 0
//         ? (((soldCarsThisMonth - soldCarsLastMonth) / soldCarsLastMonth) * 100).toFixed(1)
//         : null;

//     // MoM % change (revenue)
//     const revenueMoMChange =
//       revLastMonth > 0
//         ? (((revThisMonth - revLastMonth) / revLastMonth) * 100).toFixed(1)
//         : null;

//     // ─── Build response ─────────────────────────────────────
//     return res.status(200).json({
//       success: true,

//       // ── 1. Car / Listing stats ─────────────────────────────
//       listings: {
//         total:         totalListings,
//         pending:       pendingListings,
//         approved:      approvedListings,
//         live:          liveListings,
//         sold:          soldListings,
//         rejected:      rejectedListings,
//         newToday:      newListingsToday,
//         thisMonth:     newListingsThisMonth,
//         lastMonth:     newListingsLastMonth,
//         moMChange:     listingsMoMChange,   // e.g. "+12.5" ya "-8.3" (%)
//       },

//       // ── 2. Self-listing stats (franchise ne khud daali) ────
//       selfListings: {
//         total: selfListingsTotal,
//         live:  selfListingsLive,
//         sold:  selfListingsSold,
//       },

//       // ── 3. Inspection stats ─────────────────────────────────
//       inspections: {
//         totalInspectors,
//         pending:   pendingInspections,
//         scheduled: scheduledInspections,
//         completed: completedInspections,
//         rejected:  rejectedInspections,
//       },

//       // ── 4. Dealer stats ────────────────────────────────────
//       dealers: {
//         total:  totalDealers,
//         active: activeDealers,
//       },

//       // ── 5. Inquiry stats ───────────────────────────────────
//       inquiries: {
//         total:      totalInquiries,
//         pending:    pendingInquiries,
//         contacted:  contactedInquiries,
//         closed:     closedInquiries,
//         newToday:   newInquiriesToday,
//         thisMonth:  newInquiriesThisMonth,
//         breakdown:  inquiryBreakdown,       // [{_id: "pending", count: 5}, ...]
//       },

//       // ── 6. Deal stats ──────────────────────────────────────
//       deals: {
//         total:       totalDeals,
//         negotiating: negotiatingDeals,
//         accepted:    acceptedDeals,
//         completed:   completedDeals,
//         cancelled:   cancelledDeals,
//       },

//       // ── 7. Revenue / sold data ─────────────────────────────
//       revenue: {
//         totalAllTime:  revTotal,
//         avgPerCar:     Math.round(revAvg),
//         thisMonth:     revThisMonth,
//         lastMonth:     revLastMonth,
//         moMChange:     revenueMoMChange,
//         soldThisMonth: soldCarsThisMonth,
//         soldLastMonth: soldCarsLastMonth,
//         soldMoMChange: soldMoMChange,
//       },

//       // ── 8. Chart data ──────────────────────────────────────
//       charts: {
//         listingTrend,   // last 7 days: [{_id: "2025-04-01", count: 3}, ...]
//         soldTrend,      // last 6 months: [{_id: "2025-04", count: 5, revenue: 950000}, ...]
//         fuelBreakdown,  // [{_id: "Petrol", count: 12}, {_id: "Diesel", count: 8}, ...]
//       },

//       // ── 9. Recent activity feed ────────────────────────────
//       recentActivity: {
//         listings:  recentListings,
//         inquiries: recentInquiries,
//         deals:     recentDeals,
//       },
//     });

//   } catch (error) {
//     console.error("Franchise Dashboard Error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Internal server error",
//     });
//   }
// };



// ================================================================
//  getFranchiseDashboardReports  —  FIXED & OPTIMIZED
//
//  Root causes of revenue/charts not working:
//  1. soldPrice: { $ne: null } instead of { $gt: 0 } — fixed
//  2. Charts return raw aggregation (empty if no data) — now padded
//  3. Date range from query param was ignored — now used
//  4. inspectionStatus enum mismatch ('reject' vs 'rejected') — fixed
//  5. recentListings: brand/model not populated — fixed
// ================================================================

// export const getFranchiseDashboardReports = async (req, res) => {
//   try {
//     if (!req.user?.franchiseId) {
//       return res.status(401).json({ success: false, message: "Franchise not authorized" });
//     }

//     const franchiseId = req.user.franchiseId;

//     // ── Accept date range from query (default: "month") ─────────
//     // Frontend sends: ?range=today|7days|month|3months|6months
//     const range = req.query.range || "month";

//     const now  = new Date();
//     const year = now.getFullYear();
//     const mon  = now.getMonth();

//     // ── Range → startDate mapping ─────────────────────────────
//     const RANGE_MAP = {
//       today:    new Date(year, mon, now.getDate(), 0, 0, 0),
//       "7days":  new Date(now - 7  * 864e5),
//       month:    new Date(year, mon, 1),
//       "3months": new Date(year, mon - 3, 1),
//       "6months": new Date(year, mon - 6, 1),
//     };
//     const rangeStart = RANGE_MAP[range] || new Date(year, mon, 1);

//     // ── Fixed date helpers ────────────────────────────────────
//     const startOfToday     = new Date(year, mon, now.getDate(), 0, 0, 0);
//     const startOfThisMonth = new Date(year, mon, 1);
//     const startOfLastMonth = new Date(year, mon - 1, 1);
//     const endOfLastMonth   = new Date(year, mon, 0, 23, 59, 59);
//     const last7Days        = new Date(now - 7 * 864e5);
//     const last6Months      = new Date(year, mon - 5, 1);   // for sold trend chart

//     const franchiseObjId = new mongoose.Types.ObjectId(franchiseId);

//     // ================================================================
//     //  PARALLEL QUERIES — all at once
//     // ================================================================
//     const [
//       // Listing status counts
//       totalListings, pendingListings, approvedListings,
//       liveListings, soldListings, rejectedListings,
//       newListingsToday, newListingsThisMonth, newListingsLastMonth,

//       // Self-listings (franchise ne khud daale)
//       selfListingsTotal, selfListingsLive, selfListingsSold,

//       // Inspection counts — NOTE: enum in Car schema uses 'reject' not 'rejected'
//       totalInspectors,
//       pendingInspections, scheduledInspections,
//       completedInspections, failedInspections,

//       // Dealer counts
//       totalDealers, activeDealers,

//       // Inquiry counts
//       totalInquiries, pendingInquiries, contactedInquiries,
//       closedInquiries, newInquiriesToday, newInquiriesThisMonth,

//       // Deal counts
//       totalDeals, negotiatingDeals, acceptedDeals,
//       completedDeals, cancelledDeals,

//       // Revenue (KEY FIX: soldPrice check + soldDate for time filters)
//       soldCarsThisMonth, soldCarsLastMonth,
//       revenueAllTimeAgg, revenueThisMonthAgg, revenueLastMonthAgg,

//       // Recent feeds
//       recentListings, recentInquiries, recentDeals,

//     ] = await Promise.all([

//       // ── Listing status ───────────────────────────────────────
//       Car.countDocuments({ franchise: franchiseObjId }),
//       Car.countDocuments({ franchise: franchiseObjId, status: "pending_verification" }),
//       Car.countDocuments({ franchise: franchiseObjId, status: "approved" }),
//       Car.countDocuments({ franchise: franchiseObjId, status: "live" }),
//       Car.countDocuments({ franchise: franchiseObjId, status: "sold" }),
//       Car.countDocuments({ franchise: franchiseObjId, status: "rejected" }),
//       Car.countDocuments({ franchise: franchiseObjId, createdAt: { $gte: startOfToday } }),
//       Car.countDocuments({ franchise: franchiseObjId, createdAt: { $gte: startOfThisMonth } }),
//       Car.countDocuments({ franchise: franchiseObjId, createdAt: { $gte: startOfLastMonth, $lte: endOfLastMonth } }),

//       // ── Self-listings ────────────────────────────────────────
//       Car.countDocuments({ franchise: franchiseObjId, isFranchiseListing: true }),
//       Car.countDocuments({ franchise: franchiseObjId, isFranchiseListing: true, status: "live" }),
//       Car.countDocuments({ franchise: franchiseObjId, isFranchiseListing: true, status: "sold" }),

//       // ── Inspectors (role="inspection" + franchiseId) ─────────
//       User.countDocuments({ role: "inspection", franchiseId: franchiseObjId }),

//       // ── Inspection status on Car documents ──────────────────
//       // Car.inspectionStatus enum: 'pending','reject','scheduled','user_accepted','assigned','completed','failed'
//       Car.countDocuments({ franchise: franchiseObjId, inspectionStatus: "pending" }),
//       Car.countDocuments({ franchise: franchiseObjId, inspectionStatus: "scheduled" }),
//       Car.countDocuments({ franchise: franchiseObjId, inspectionStatus: "completed" }),
//       Car.countDocuments({ franchise: franchiseObjId, inspectionStatus: "failed" }),

//       // ── Dealers ──────────────────────────────────────────────
//       User.countDocuments({ franchiseId: franchiseObjId, role: "dealer" }),
//       User.countDocuments({ franchiseId: franchiseObjId, role: "dealer", isActive: true }),

//       // ── Inquiries ────────────────────────────────────────────
//       Inquiry.countDocuments({ assignedFranchise: franchiseObjId }),
//       Inquiry.countDocuments({ assignedFranchise: franchiseObjId, status: { $in: ["pending", "new"] } }),
//       Inquiry.countDocuments({ assignedFranchise: franchiseObjId, status: "contacted" }),
//       Inquiry.countDocuments({ assignedFranchise: franchiseObjId, status: "closed" }),
//       Inquiry.countDocuments({ assignedFranchise: franchiseObjId, createdAt: { $gte: startOfToday } }),
//       Inquiry.countDocuments({ assignedFranchise: franchiseObjId, createdAt: { $gte: startOfThisMonth } }),

//       // ── Deals ────────────────────────────────────────────────
//       Deal.countDocuments({ franchise: franchiseObjId }),
//       Deal.countDocuments({ franchise: franchiseObjId, status: "negotiating" }),
//       Deal.countDocuments({ franchise: franchiseObjId, status: "accepted" }),
//       Deal.countDocuments({ franchise: franchiseObjId, status: "completed" }),
//       Deal.countDocuments({ franchise: franchiseObjId, status: "cancelled" }),

//       // ── Sold car counts (for MoM trend) ─────────────────────
//       Car.countDocuments({ franchise: franchiseObjId, status: "sold", soldDate: { $gte: startOfThisMonth } }),
//       Car.countDocuments({ franchise: franchiseObjId, status: "sold", soldDate: { $gte: startOfLastMonth, $lte: endOfLastMonth } }),

//       // ── Revenue aggregations ──────────────────────────────────
//       // KEY FIX: use soldPrice: { $gt: 0 } not { $ne: null }
//       Car.aggregate([
//         { $match: { franchise: franchiseObjId, status: "sold", soldPrice: { $gt: 0 } } },
//         { $group: { _id: null, total: { $sum: "$soldPrice" }, avg: { $avg: "$soldPrice" }, count: { $sum: 1 } } },
//       ]),
//       Car.aggregate([
//         { $match: { franchise: franchiseObjId, status: "sold", soldPrice: { $gt: 0 }, soldDate: { $gte: startOfThisMonth } } },
//         { $group: { _id: null, total: { $sum: "$soldPrice" } } },
//       ]),
//       Car.aggregate([
//         { $match: { franchise: franchiseObjId, status: "sold", soldPrice: { $gt: 0 }, soldDate: { $gte: startOfLastMonth, $lte: endOfLastMonth } } },
//         { $group: { _id: null, total: { $sum: "$soldPrice" } } },
//       ]),

//       // ── Recent listings (KEY FIX: populate brand + model) ────
//       Car.find({ franchise: franchiseObjId })
//         .sort({ createdAt: -1 })
//         .limit(6)
//         .populate("brand", "name")
//         .populate("model", "name")
//         .populate("state", "name")
//         .populate("city",  "name")
//         .select("brand model year status createdAt sellerName expectedPrice soldPrice images fuelType kmDriven"),

//       // ── Recent inquiries ─────────────────────────────────────
//       Inquiry.find({ assignedFranchise: franchiseObjId })
//         .sort({ createdAt: -1 })
//         .limit(5)
//         .populate({
//           path: "car",
//           select: "expectedPrice",
//           populate: [
//             { path: "brand", select: "name" },
//             { path: "model", select: "name" },
//           ],
//         })
//         .populate("buyer", "fullName phone")
//         .select("status createdAt buyerName buyerPhone"),

//       // ── Recent deals ─────────────────────────────────────────
//       Deal.find({ franchise: franchiseObjId })
//         .sort({ createdAt: -1 })
//         .limit(5)
//         .select("status createdAt dealAmount"),
//     ]);

//     // ================================================================
//     //  CHARTS  (KEY FIX: pad arrays so UI always gets 7 / 6 items)
//     // ================================================================

//     // ── Chart 1: Listing trend — last 7 days (padded) ─────────────
//     const listingTrendRaw = await Car.aggregate([
//       { $match: { franchise: franchiseObjId, createdAt: { $gte: last7Days } } },
//       { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, count: { $sum: 1 } } },
//       { $sort: { _id: 1 } },
//     ]);
//     const listingTrendMap = {};
//     listingTrendRaw.forEach(d => (listingTrendMap[d._id] = d.count));
//     const listingTrend = Array.from({ length: 7 }, (_, i) => {
//       const d   = new Date(last7Days);
//       d.setDate(last7Days.getDate() + i);
//       const key = d.toISOString().split("T")[0];
//       return {
//         date:  d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric" }),
//         count: listingTrendMap[key] || 0,
//       };
//     });

//     // ── Chart 2: Sold trend — last 6 months (padded) ─────────────
//     const soldTrendRaw = await Car.aggregate([
//       {
//         $match: {
//           franchise: franchiseObjId,
//           status:    "sold",
//           soldDate:  { $gte: last6Months },
//           soldPrice: { $gt: 0 },          // KEY FIX: ensures revenue > 0
//         },
//       },
//       {
//         $group: {
//           _id:     { $dateToString: { format: "%Y-%m", date: "$soldDate" } },
//           count:   { $sum: 1 },
//           revenue: { $sum: "$soldPrice" },
//         },
//       },
//       { $sort: { _id: 1 } },
//     ]);
//     const soldTrendMap = {};
//     soldTrendRaw.forEach(d => (soldTrendMap[d._id] = { count: d.count, revenue: d.revenue }));
//     const soldTrend = Array.from({ length: 6 }, (_, i) => {
//       const d     = new Date(year, mon - 5 + i, 1);
//       const key   = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
//       const label = d.toLocaleDateString("en-IN", { month: "short", year: "2-digit" });
//       return {
//         month:   label,
//         count:   soldTrendMap[key]?.count   || 0,
//         revenue: soldTrendMap[key]?.revenue || 0,
//       };
//     });

//     // ── Chart 3: Fuel breakdown ───────────────────────────────────
//     const fuelBreakdown = await Car.aggregate([
//       { $match: { franchise: franchiseObjId, fuelType: { $exists: true, $ne: null } } },
//       { $group: { _id: "$fuelType", count: { $sum: 1 } } },
//       { $sort: { count: -1 } },
//     ]);

//     // ── Chart 4: Inquiry status breakdown ────────────────────────
//     const inquiryBreakdown = await Inquiry.aggregate([
//       { $match: { assignedFranchise: franchiseObjId } },
//       { $group: { _id: "$status", count: { $sum: 1 } } },
//     ]);

//     // ── Chart 5: Monthly revenue — current year (12 months padded) ──
//     const monthlyRevRaw = await Car.aggregate([
//       {
//         $match: {
//           franchise: franchiseObjId,
//           status:    "sold",
//           soldPrice: { $gt: 0 },
//           soldDate:  { $gte: new Date(year, 0, 1) },
//         },
//       },
//       {
//         $group: {
//           _id:     { $month: "$soldDate" },
//           revenue: { $sum: "$soldPrice" },
//           sold:    { $sum: 1 },
//         },
//       },
//     ]);
//     const monthlyRevMap = {};
//     monthlyRevRaw.forEach(d => (monthlyRevMap[d._id] = { revenue: d.revenue, sold: d.sold }));
//     const monthlyRevenue = Array.from({ length: 12 }, (_, i) => ({
//       month:   new Date(0, i).toLocaleString("en", { month: "short" }),
//       revenue: monthlyRevMap[i + 1]?.revenue || 0,
//       sold:    monthlyRevMap[i + 1]?.sold    || 0,
//     }));

//     // ================================================================
//     //  REVENUE CALCULATIONS
//     // ================================================================
//     const revTotal     = revenueAllTimeAgg[0]?.total || 0;
//     const revAvg       = revenueAllTimeAgg[0]?.avg   || 0;
//     const revThisMonth = revenueThisMonthAgg[0]?.total || 0;
//     const revLastMonth = revenueLastMonthAgg[0]?.total || 0;

//     const moMPercent = (curr, prev) =>
//       prev > 0 ? (((curr - prev) / prev) * 100).toFixed(1) : null;

//     const listingsMoMChange = moMPercent(newListingsThisMonth, newListingsLastMonth);
//     const soldMoMChange     = moMPercent(soldCarsThisMonth,    soldCarsLastMonth);
//     const revenueMoMChange  = moMPercent(revThisMonth,         revLastMonth);

//     // ================================================================
//     //  RESPONSE
//     // ================================================================
//     return res.status(200).json({
//       success: true,

//       listings: {
//         total:     totalListings,
//         pending:   pendingListings,
//         approved:  approvedListings,
//         live:      liveListings,
//         sold:      soldListings,
//         rejected:  rejectedListings,
//         newToday:  newListingsToday,
//         thisMonth: newListingsThisMonth,
//         lastMonth: newListingsLastMonth,
//         moMChange: listingsMoMChange,
//       },

//       selfListings: {
//         total: selfListingsTotal,
//         live:  selfListingsLive,
//         sold:  selfListingsSold,
//       },

//       inspections: {
//         totalInspectors,
//         pending:   pendingInspections,
//         scheduled: scheduledInspections,
//         completed: completedInspections,
//         failed:    failedInspections,     // renamed from 'rejected' to match Car schema
//       },

//       dealers: {
//         total:  totalDealers,
//         active: activeDealers,
//       },

//       inquiries: {
//         total:     totalInquiries,
//         pending:   pendingInquiries,
//         contacted: contactedInquiries,
//         closed:    closedInquiries,
//         newToday:  newInquiriesToday,
//         thisMonth: newInquiriesThisMonth,
//         breakdown: inquiryBreakdown,
//       },

//       deals: {
//         total:       totalDeals,
//         negotiating: negotiatingDeals,
//         accepted:    acceptedDeals,
//         completed:   completedDeals,
//         cancelled:   cancelledDeals,
//       },

//       revenue: {
//         totalAllTime:  revTotal,
//         avgPerCar:     Math.round(revAvg),
//         thisMonth:     revThisMonth,
//         lastMonth:     revLastMonth,
//         moMChange:     revenueMoMChange,
//         soldThisMonth: soldCarsThisMonth,
//         soldLastMonth: soldCarsLastMonth,
//         soldMoMChange: soldMoMChange,
//       },

//       charts: {
//         listingTrend,    // [{date: "Mon 14", count: 3}, ...] — 7 items always
//         soldTrend,       // [{month: "Nov 24", count: 2, revenue: 580000}, ...] — 6 items always
//         fuelBreakdown,   // [{_id: "Petrol", count: 10}, ...]
//         inquiryBreakdown,
//         monthlyRevenue,  // [{month: "Jan", revenue: 0, sold: 0}, ...] — 12 items always
//       },

//       recentActivity: {
//         listings:  recentListings,
//         inquiries: recentInquiries,
//         deals:     recentDeals,
//       },
//     });

//   } catch (error) {
//     console.error("❌ Franchise Dashboard Error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Internal server error",
//       error:   process.env.NODE_ENV === "development" ? error.message : undefined,
//     });
//   }
// };


export const getFranchiseDashboardReports = async (req, res) => {
  try {
    if (!req.user?.franchiseId) {
      return res.status(401).json({ success: false, message: "Franchise not authorized" });
    }

    const franchiseId = req.user.franchiseId;
    const range = req.query.range || "month";

    const now  = new Date();
    const year = now.getFullYear();
    const mon  = now.getMonth();

    // ── Range → startDate mapping ─────────────────────────────
    const RANGE_MAP = {
      today:    new Date(year, mon, now.getDate(), 0, 0, 0),
      "7days":  new Date(now - 7 * 864e5),
      month:    new Date(year, mon, 1),
      "3months": new Date(year, mon - 3, 1),
      "6months": new Date(year, mon - 6, 1),
    };
    
    // YE VARIABLE USE HONA CHAHIYE QUERIES ME
    const rangeStart = RANGE_MAP[range] || new Date(year, mon, 1);

    // ── Fixed date helpers (For specific fixed calculations) ──
    const startOfToday     = new Date(year, mon, now.getDate(), 0, 0, 0);
    const startOfThisMonth = new Date(year, mon, 1);
    const startOfLastMonth = new Date(year, mon - 1, 1);
    const endOfLastMonth   = new Date(year, mon, 0, 23, 59, 59);
    const last7Days        = new Date(now - 7 * 864e5);
    const last6Months      = new Date(year, mon - 5, 1);

    const franchiseObjId = new mongoose.Types.ObjectId(franchiseId);

    // ================================================================
    //  PARALLEL QUERIES (FIXED: Added createdAt: { $gte: rangeStart })
    // ================================================================
    const [
      totalListings, pendingListings, approvedListings,
      liveListings, soldListings, rejectedListings,
      newListingsToday, newListingsThisMonth, newListingsLastMonth,

      selfListingsTotal, selfListingsLive, selfListingsSold,

      totalInspectors,
      pendingInspections, scheduledInspections,
      completedInspections, failedInspections,

      totalDealers, activeDealers,

      totalInquiries, pendingInquiries, contactedInquiries,
      closedInquiries, newInquiriesToday, newInquiriesThisMonth,

      totalDeals, negotiatingDeals, acceptedDeals,
      completedDeals, cancelledDeals,

      soldCarsThisMonth, soldCarsLastMonth,
      revenueAllTimeAgg, revenueThisMonthAgg, revenueLastMonthAgg,

      recentListings, recentInquiries, recentDeals,

    ] = await Promise.all([

      // ── Listing status (FILTERED BY rangeStart) ───────────
      Car.countDocuments({ franchise: franchiseObjId, createdAt: { $gte: rangeStart } }),
      Car.countDocuments({ franchise: franchiseObjId, status: "pending_verification", createdAt: { $gte: rangeStart } }),
      Car.countDocuments({ franchise: franchiseObjId, status: "approved", createdAt: { $gte: rangeStart } }),
      Car.countDocuments({ franchise: franchiseObjId, status: "live", createdAt: { $gte: rangeStart } }),
      Car.countDocuments({ franchise: franchiseObjId, status: "sold", createdAt: { $gte: rangeStart } }),
      Car.countDocuments({ franchise: franchiseObjId, status: "rejected", createdAt: { $gte: rangeStart } }),
      
      // Fixed for badge stats
      Car.countDocuments({ franchise: franchiseObjId, createdAt: { $gte: startOfToday } }),
      Car.countDocuments({ franchise: franchiseObjId, createdAt: { $gte: startOfThisMonth } }),
      Car.countDocuments({ franchise: franchiseObjId, createdAt: { $gte: startOfLastMonth, $lte: endOfLastMonth } }),

      
      // ── Self-listings ────────────────────────────────────────
      Car.countDocuments({ franchise: franchiseObjId, isFranchiseListing: true, createdAt: { $gte: rangeStart } }),
      Car.countDocuments({ franchise: franchiseObjId, isFranchiseListing: true, status: "live", createdAt: { $gte: rangeStart } }),
      Car.countDocuments({ franchise: franchiseObjId, isFranchiseListing: true, status: "sold", createdAt: { $gte: rangeStart } }),


      // ── Inspectors ───────────────────────────────────────────
      User.countDocuments({ role: "inspection", franchiseId: franchiseObjId }),

      
      // ── Inspection status (FILTERED BY rangeStart) ───────────
      Car.countDocuments({ franchise: franchiseObjId, inspectionStatus: "pending", createdAt: { $gte: rangeStart } }),
      Car.countDocuments({ franchise: franchiseObjId, inspectionStatus: "scheduled", createdAt: { $gte: rangeStart } }),
      Car.countDocuments({ franchise: franchiseObjId, inspectionStatus: "completed", createdAt: { $gte: rangeStart } }),
      Car.countDocuments({ franchise: franchiseObjId, inspectionStatus: "failed", createdAt: { $gte: rangeStart } }),

      
      // ── Dealers ──────────────────────────────────────────────
      User.countDocuments({ franchiseId: franchiseObjId, role: "dealer", createdAt: { $gte: rangeStart } }),
      User.countDocuments({ franchiseId: franchiseObjId, role: "dealer", isActive: true, createdAt: { $gte: rangeStart } }),


      // ── Inquiries (FILTERED BY rangeStart) ───────────────────
      Inquiry.countDocuments({ assignedFranchise: franchiseObjId, createdAt: { $gte: rangeStart } }),
      Inquiry.countDocuments({ assignedFranchise: franchiseObjId, status: { $in: ["pending", "new"] }, createdAt: { $gte: rangeStart } }),
      Inquiry.countDocuments({ assignedFranchise: franchiseObjId, status: "contacted", createdAt: { $gte: rangeStart } }),
      Inquiry.countDocuments({ assignedFranchise: franchiseObjId, status: "closed", createdAt: { $gte: rangeStart } }),
      Inquiry.countDocuments({ assignedFranchise: franchiseObjId, createdAt: { $gte: startOfToday } }),
      Inquiry.countDocuments({ assignedFranchise: franchiseObjId, createdAt: { $gte: startOfThisMonth } }),

      // ── Deals ────────────────────────────────────────────────
      Deal.countDocuments({ franchise: franchiseObjId, createdAt: { $gte: rangeStart } }),
      Deal.countDocuments({ franchise: franchiseObjId, status: "negotiating", createdAt: { $gte: rangeStart } }),
      Deal.countDocuments({ franchise: franchiseObjId, status: "accepted", createdAt: { $gte: rangeStart } }),
      Deal.countDocuments({ franchise: franchiseObjId, status: "completed", createdAt: { $gte: rangeStart } }),
      Deal.countDocuments({ franchise: franchiseObjId, status: "cancelled", createdAt: { $gte: rangeStart } }),


      // ── Sold car counts ──────────────────────────────────────
      Car.countDocuments({ franchise: franchiseObjId, status: "sold", soldDate: { $gte: startOfThisMonth } }),
      Car.countDocuments({ franchise: franchiseObjId, status: "sold", soldDate: { $gte: startOfLastMonth, $lte: endOfLastMonth } }),

      // ── Revenue aggregations ─────────────────────────────────
      Car.aggregate([
        { $match: { franchise: franchiseObjId, status: "sold", soldPrice: { $gt: 0 }, soldDate: { $gte: rangeStart } } },
        { $group: { _id: null, total: { $sum: "$soldPrice" }, avg: { $avg: "$soldPrice" }, count: { $sum: 1 } } },
      ]),
      Car.aggregate([
        { $match: { franchise: franchiseObjId, status: "sold", soldPrice: { $gt: 0 }, soldDate: { $gte: startOfThisMonth } } },
        { $group: { _id: null, total: { $sum: "$soldPrice" } } },
      ]),
      Car.aggregate([
        { $match: { franchise: franchiseObjId, status: "sold", soldPrice: { $gt: 0 }, soldDate: { $gte: startOfLastMonth, $lte: endOfLastMonth } } },
        { $group: { _id: null, total: { $sum: "$soldPrice" } } },
      ]),

      // ── Recent listings ──────────────────────────────────────
      Car.find({ franchise: franchiseObjId, createdAt: { $gte: rangeStart } })
        .sort({ createdAt: -1 })
        .limit(6)
        .populate("brand", "name")
        .populate("model", "name")
        .populate("state", "name")
        .populate("city",  "name")
        .select("brand model year status createdAt sellerName expectedPrice soldPrice images fuelType kmDriven"),

      // ── Recent inquiries ─────────────────────────────────────
      Inquiry.find({ assignedFranchise: franchiseObjId, createdAt: { $gte: rangeStart } })
        .sort({ createdAt: -1 })
        .limit(5)
        .populate({
          path: "car",
          select: "expectedPrice brand model",
          populate: [
            { path: "brand", select: "name" },
            { path: "model", select: "name" },
          ],
        })
        .populate("buyer", "fullName phone")
        .select("status createdAt buyerName buyerPhone"),

      // ── Recent deals ─────────────────────────────────────────
      Deal.find({ franchise: franchiseObjId, createdAt: { $gte: rangeStart } })
        .sort({ createdAt: -1 })
        .limit(5)
        .select("status createdAt dealAmount"),
    ]);

    // CHARTS aur aage ka pura code same rahega...
    // Chart 1
    const listingTrendRaw = await Car.aggregate([
      { $match: { franchise: franchiseObjId, createdAt: { $gte: last7Days } } },
      { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);
    const listingTrendMap = {};
    listingTrendRaw.forEach(d => (listingTrendMap[d._id] = d.count));
    const listingTrend = Array.from({ length: 7 }, (_, i) => {
      const d   = new Date(last7Days);
      d.setDate(last7Days.getDate() + i);
      const key = d.toISOString().split("T")[0];
      return {
        date:  d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric" }),
        count: listingTrendMap[key] || 0,
      };
    });

    // Chart 2
    const soldTrendRaw = await Car.aggregate([
      { $match: { franchise: franchiseObjId, status: "sold", soldDate: { $gte: last6Months }, soldPrice: { $gt: 0 } } },
      { $group: { _id: { $dateToString: { format: "%Y-%m", date: "$soldDate" } }, count: { $sum: 1 }, revenue: { $sum: "$soldPrice" } } },
      { $sort: { _id: 1 } },
    ]);
    const soldTrendMap = {};
    soldTrendRaw.forEach(d => (soldTrendMap[d._id] = { count: d.count, revenue: d.revenue }));
    const soldTrend = Array.from({ length: 6 }, (_, i) => {
      const d     = new Date(year, mon - 5 + i, 1);
      const key   = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      const label = d.toLocaleDateString("en-IN", { month: "short", year: "2-digit" });
      return { month: label, count: soldTrendMap[key]?.count || 0, revenue: soldTrendMap[key]?.revenue || 0 };
    });

    // Chart 3
    const fuelBreakdown = await Car.aggregate([
      { $match: { franchise: franchiseObjId, fuelType: { $exists: true, $ne: null }, createdAt: { $gte: rangeStart } } },
      { $group: { _id: "$fuelType", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    // Chart 4
    const inquiryBreakdown = await Inquiry.aggregate([
      { $match: { assignedFranchise: franchiseObjId, createdAt: { $gte: rangeStart } } },
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    // Chart 5
    const monthlyRevRaw = await Car.aggregate([
      { $match: { franchise: franchiseObjId, status: "sold", soldPrice: { $gt: 0 }, soldDate: { $gte: new Date(year, 0, 1) } } },
      { $group: { _id: { $month: "$soldDate" }, revenue: { $sum: "$soldPrice" }, sold: { $sum: 1 } } },
    ]);
    const monthlyRevMap = {};
    monthlyRevRaw.forEach(d => (monthlyRevMap[d._id] = { revenue: d.revenue, sold: d.sold }));
    const monthlyRevenue = Array.from({ length: 12 }, (_, i) => ({
      month:   new Date(0, i).toLocaleString("en", { month: "short" }),
      revenue: monthlyRevMap[i + 1]?.revenue || 0,
      sold:    monthlyRevMap[i + 1]?.sold    || 0,
    }));

    const revTotal     = revenueAllTimeAgg[0]?.total || 0;
    const revAvg       = revenueAllTimeAgg[0]?.avg   || 0;
    const revThisMonth = revenueThisMonthAgg[0]?.total || 0;
    const revLastMonth = revenueLastMonthAgg[0]?.total || 0;

    const moMPercent = (curr, prev) => prev > 0 ? (((curr - prev) / prev) * 100).toFixed(1) : null;
    const listingsMoMChange = moMPercent(newListingsThisMonth, newListingsLastMonth);
    const soldMoMChange     = moMPercent(soldCarsThisMonth,    soldCarsLastMonth);
    const revenueMoMChange  = moMPercent(revThisMonth,         revLastMonth);

    return res.status(200).json({
      success: true,
      listings: {
        total:     totalListings,
        pending:   pendingListings,
        approved:  approvedListings,
        live:      liveListings,
        sold:      soldListings,
        rejected:  rejectedListings,
        newToday:  newListingsToday,
        thisMonth: newListingsThisMonth,
        lastMonth: newListingsLastMonth,
        moMChange: listingsMoMChange,
      },
      selfListings: { total: selfListingsTotal, live: selfListingsLive, sold: selfListingsSold },
      inspections: { totalInspectors, pending: pendingInspections, scheduled: scheduledInspections, completed: completedInspections, failed: failedInspections },
      dealers: { total: totalDealers, active: activeDealers },
      inquiries: { total: totalInquiries, pending: pendingInquiries, contacted: contactedInquiries, closed: closedInquiries, newToday: newInquiriesToday, thisMonth: newInquiriesThisMonth, breakdown: inquiryBreakdown },
      deals: { total: totalDeals, negotiating: negotiatingDeals, accepted: acceptedDeals, completed: completedDeals, cancelled: cancelledDeals },
      revenue: { totalAllTime: revTotal, avgPerCar: Math.round(revAvg), thisMonth: revThisMonth, lastMonth: revLastMonth, moMChange: revenueMoMChange, soldThisMonth: soldCarsThisMonth, soldLastMonth: soldCarsLastMonth, soldMoMChange: soldMoMChange },
      charts: { listingTrend, soldTrend, fuelBreakdown, inquiryBreakdown, monthlyRevenue },
      recentActivity: { listings: recentListings, inquiries: recentInquiries, deals: recentDeals },
    });

  } catch (error) {
    console.error("❌ Franchise Dashboard Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error:   process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};


 
export const getFranchiseListingStats = async (req, res, next) => {
  try {
    const { role, franchiseId } = req.user;
 
    // 🔐 Role Check
    if (role !== "franchise") {
      throw new ApiError(403, "Only franchise can access listing stats");
    }
 
    // 🧠 Franchise Fetch
    const franchise = await Franchise.findById(franchiseId)
      .select("listingLimit usedListings activePackage");
 
    if (!franchise) {
      throw new ApiError(404, "Franchise not found");
    }
 
    const remainingListings =
      franchise.listingLimit - franchise.usedListings;
 
    res.status(200).json({
      success: true,
      message: "Franchise listing stats fetched successfully",
      data: {
        totalLimit: franchise.listingLimit,
        usedListings: franchise.usedListings,
        remainingListings:
          remainingListings > 0 ? remainingListings : 0,
        hasActivePackage: !!franchise.activePackage,
        activePackage: franchise.activePackage,
      },
    });
  } catch (error) {
    next(error);
  }
};
 
 

// ===================================================
//      TERRITORY UPDATE REQUESTS
// ===================================================
// --- 1. REQUEST TERRITORY UPDATE ---
export const requestTerritoryUpdate = async (req, res) => {
  try {
    const { requestedPincodes, reason } = req.body; // Frontend se aayega

    // Franchise Details nikalo current pincodes ke liye
    const franchiseData = await Franchise.findOne({ owner: req.user.id });
    if (!franchiseData) return res.status(404).json({ message: "Franchise profile not found" });

    // Check karo koi request already pending to nahi hai
    const existingRequest = await TerritoryRequest.findOne({ 
        franchise: req.user.id, 
        status: "pending" 
    });

    if (existingRequest) {
        return res.status(400).json({ success: false, message: "You already have a pending request. Please wait for admin approval." });
    }

    // New Request Create karo
    const newRequest = await TerritoryRequest.create({
        franchise: req.user.id,
        currentPincodes: franchiseData.managedCities,
        requestedPincodes: requestedPincodes, // Array of strings e.g. ["452010", "452012"]
        reason: reason
    });

    // 🔔 Admin notification: territory request
    await notify({
      role: "admin",
      title: "Territory Request",
      message: `${franchiseData.fullName} ne naye pincodes maange (${(requestedPincodes || []).length} pincodes)`,
      type: "territory",
      link: "/admin/franchises",
    });

    res.status(201).json({ success: true, message: "Request sent to Admin", data: newRequest });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// --- 2. GET MY REQUEST HISTORY ---
export const getTerritoryRequests = async (req, res) => {
  try {
    const requests = await TerritoryRequest.find({ franchise: req.user.id })
                                           .sort({ createdAt: -1 }); // Latest upar
    res.json({ success: true, data: requests });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};    



// export const markCarAsSold = async (req, res, next) => {
//   try {
//     const { carId, soldPrice, soldTo } = req.body;
 
//     if (!carId || !soldPrice) {
//       return res.status(400).json({
//         success: false,
//         message: "carId and soldPrice are required"
//       });
//     }
 
//     if (soldPrice <= 0) {
//       return res.status(400).json({
//         success: false,
//         message: "soldPrice must be greater than 0"
//       });
//     }
 
//     const car = await Car.findById(carId);
 
//     if (!car) {
//       return res.status(404).json({
//         success: false,
//         message: "Car not found"
//       });
//     }
 
//     if (car.status !== "live") {
//       return res.status(400).json({
//         success: false,
//         message: "Only LIVE cars can be sold"
//       });
//     }
 
//     // Optional: buyer validation
//     if (soldTo) {
//       const buyerExists = await User.exists({ _id: soldTo });
//       if (!buyerExists) {
//         return res.status(404).json({
//           success: false,
//           message: "Buyer (soldTo) user not found"
//         });
//       }
//     }
 
//     car.status = "sold";
//     car.soldPrice = soldPrice;
//     car.soldTo = soldTo || null;
//     car.soldBy = req.user.userId;
//     car.soldDate = new Date();
 
//     await car.save();
 
//     res.status(200).json({
//       success: true,
//       message: "Car successfully marked as SOLD",
//       data: {
//         carId: car._id,
//         soldPrice,
//         soldDate: car.soldDate
//       }
//     });
 
//   } catch (err) {
//     next(err);
//   }
// };


export const markCarAsSold = async (req, res, next) => {
  try {
    const {
      carId,
      soldPrice,
      soldTo,
      buyerName,
      buyerContact,
      buyerIdProofType,
      paymentMethod,
      paymentReference,
      remarks,
    } = req.body;

    // ── 1. Validation ──────────────────────────────────────────────
    if (!carId || !soldPrice || !buyerName || !buyerContact || !buyerIdProofType || !paymentMethod) {
      return res.status(400).json({
        success: false,
        message: "carId, soldPrice, buyerName, buyerContact, buyerIdProofType, and paymentMethod are required"
      });
    }

    if (soldPrice <= 0) {
      return res.status(400).json({ success: false, message: "soldPrice must be greater than 0" });
    }

    const VALID_ID_PROOFS = ['Aadhaar', 'Driving Licence', 'Passport', 'Voter ID', 'PAN Card'];
    if (!VALID_ID_PROOFS.includes(buyerIdProofType)) {
      return res.status(400).json({
        success: false,
        message: `buyerIdProofType must be one of: ${VALID_ID_PROOFS.join(', ')}`
      });
    }

    const VALID_PAYMENT_METHODS = ['Cash', 'Finance/Loan', 'Walk-in Deal', 'Bank Transfer', 'UPI', 'Cheque', 'DD (Demand Draft)'];
    if (!VALID_PAYMENT_METHODS.includes(paymentMethod)) {
      return res.status(400).json({
        success: false,
        message: `paymentMethod must be one of: ${VALID_PAYMENT_METHODS.join(', ')}`
      });
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(buyerContact)) {
      return res.status(400).json({ success: false, message: "Invalid buyer contact number" });
    }

    // ── 2. Car Check ────────────────────────────────────────────────
    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({ success: false, message: "Car not found" });
    }

    if (car.status !== 'live') {
      return res.status(400).json({
        success: false,
        message: `Only LIVE cars can be marked as sold. Current status: ${car.status}`
      });
    }

    // ── 3. Optional Buyer User Validation ──────────────────────────
    if (soldTo) {
      const buyerExists = await User.exists({ _id: soldTo });
      if (!buyerExists) {
        return res.status(404).json({ success: false, message: "Buyer user not found" });
      }
    }

    // ── 4. ID Proof Image Upload (multer se aaya file) ─────────────
    let buyerIdProofImageUrl = null;
    if (req.file) {
      buyerIdProofImageUrl = await uploadFileToSpaces(req.file, 'buyer-id-proofs');
    }

    // ── 5. Save to Car ─────────────────────────────────────────────
    const soldAt = new Date();

    car.status    = 'sold';
    car.soldPrice = soldPrice;
    car.soldTo    = soldTo || null;
    car.soldBy    = req.user.userId;
    car.soldDate  = soldAt;

    car.buyerDetails = {
      name:         buyerName,
      contact:      buyerContact,
      idProofType:  buyerIdProofType,
      idProofImage: buyerIdProofImageUrl,
    };

    car.paymentDetails = {
      method:    paymentMethod,
      reference: paymentReference || null,
    };

    if (remarks) car.soldRemarks = remarks;

    await car.save();

    // 🔔 Admin notification: car sold
    const sellerFranchise = await Franchise.findById(car.franchise || req.user.franchiseId).select("fullName"); // car.franchise = Franchise _id
    await notify({
      role: "admin",
      title: "Car Sold",
      message: `${[car.year, car.make, car.variant].filter(Boolean).join(" ") || "Car"} ₹${soldPrice} me bik gayi (${sellerFranchise?.fullName || "Franchise"})`,
      type: "car_sold",
      link: "/admin/listings",
    });

    // WHATSAPP: Buyer aur Seller ko "deal_closed" messages
    try {
      const [brandDoc, modelDoc] = await Promise.all([
        Brand.findById(car.brand).select("name").lean(),
        CarModel.findById(car.model).select("name").lean(),
      ]);

      const soldCarName =
        [car.year, brandDoc?.name, modelDoc?.name, car.variant].filter(Boolean).join(" ") ||
        car.make ||
        "Car";
      const priceText = String(Number(soldPrice));

      // 1) Buyer ko: Badhai {{1}}! {{2}} ₹{{3}} me aapki hui.
      sendMessage(
        buyerContact,
        "deal_closed_buyer",
        {
          field_1: String(buyerName).replace(/\s+/g, " ").trim(), // {{1}} naam
          field_2: soldCarName,                                   // {{2}} car
          field_3: priceText,                                     // {{3}} price
        },
        soldTo ? String(soldTo) : null
      ).catch((e) => console.error("deal_closed_buyer WhatsApp error:", e.message));

      // 2) Seller ko: Aapki {{1}} ₹{{2}} me sold ho gayi hai.
      if (car.sellerMobile) {
        sendMessage(
          car.sellerMobile,
          "deal_closed_seller",
          {
            field_1: soldCarName, // {{1}} car
            field_2: priceText,   // {{2}} price
          },
          car.listedBy ? String(car.listedBy) : null
        ).catch((e) => console.error("deal_closed_seller WhatsApp error:", e.message));
      } else {
        console.warn("deal_closed_seller: seller phone number not found");
      }
    } catch (e) {
      console.error("deal_closed WhatsApp preparation error:", e.message);
    }

    return res.status(200).json({
      success: true,
      message: "Car successfully marked as SOLD 🎉",
      data: {
        carId:    car._id,
        soldPrice,
        soldDate: soldAt,
        soldTime: soldAt.toLocaleTimeString('en-IN', { hour12: true }),
        buyer: {
          name:         buyerName,
          contact:      buyerContact,
          idProofType:  buyerIdProofType,
          idProofImage: buyerIdProofImageUrl,
        },
        paymentMethod,
        soldBy: req.user.userId,
      }
    });

  } catch (err) {
    next(err);
  }
};



export const getCarInvoiceDetails = async (req, res, next) => {
  try {
    const { carId } = req.params;

    // 1. Database se car find karein aur saare links (Brand, Model, etc.) populate karein
    const car = await Car.findById(carId)
      .populate("brand", "name")           // Brand name
      .populate("model", "name")           // Model name
      .populate("state", "name")           // State name
      .populate("city", "name")            // City name
      .populate("franchise", "franchiseName fullName email phone") // Franchise details
      .populate("soldBy", "fullName email") // Jisne sell kiya
      .populate("listedBy", "fullName email phone"); // Jisne list kiya

    // 2. Check agar gaadi exist karti hai
    if (!car) {
      return res.status(404).json({ success: false, message: "Car not found" });
    }

    // 3. Check agar gaadi sold hai (Invoice sirf sold cars ki banti hai)
    if (car.status !== 'sold') {
      return res.status(400).json({ 
        success: false, 
        message: `Invoice is not available. Current status: ${car.status}` 
      });
    }

    // 4. Return data (Exactly as per your schema)
    return res.status(200).json({
      success: true,
      message: "Invoice data fetched successfully",
      data: {
        // --- Seller Information ---
        seller: {
          name: car.sellerName,
          mobile: car.sellerMobile,
          email: car.sellerEmail,
          city: car.registrationCity
        },
        // --- Car Specification ---
        vehicle: {
          id: car._id,
          brand: car.brand?.name,
          model: car.model?.name,
          variant: car.variant,
          year: car.year,
          regNumber: car.registrationNumber,
          kmDriven: car.kmDriven,
          fuelType: car.fuelType,
          transmission: car.transmission,
          color: car.color,
          registrationYear: car.registrationYear || car.year
        },
        // --- Buyer Information (From markCarAsSold) ---
        buyer: car.buyerDetails, 
        // --- Payment & Transaction ---
        transaction: {
          soldPrice: car.soldPrice,
          soldDate: car.soldDate,
          paymentMethod: car.paymentDetails?.method,
          paymentReference: car.paymentDetails?.reference,
          soldRemarks: car.soldRemarks
        },
        // --- Franchise Info ---
        franchise: car.franchise
      }
    });

  } catch (err) {
    next(err);
  }
};



// ===================================================
//      FRANCHISE ACCOUNT STATUS UPDATE NEW
// ===================================================


export const updateFranchiseAccountStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // "active" | "inactive" | "suspended"

    if (!["active", "inactive", "suspended"].includes(status)) {
      return res.status(400).json({ message: "Status must be active, inactive or suspended" });
    }

    const franchise = await Franchise.findById(id);
    if (!franchise) {
      return res.status(404).json({ message: "Franchise not found" });
    }

    if (franchise.isBlacklisted) {
      return res.status(403).json({ message: "Blacklisted franchise: use Reactivate first" });
    }

    franchise.status = status === "active" ? "active" : "inactive";
    franchise.isSuspended = status === "suspended";
    await franchise.save();

    // Login control: sirf Active franchise login kar paaye
    if (franchise.owner) {
      await User.findByIdAndUpdate(franchise.owner, { isActive: status === "active" });
    }

    // In-app notification
    if (franchise.owner) {
      const titles = { active: "Account Activated", inactive: "Account Deactivated", suspended: "Account Suspended" };
 const messages = {
  active: "Your franchise account has been activated.",
  inactive: "Your franchise account has been deactivated.",
  suspended: "Your franchise account has been suspended by the admin.",
};
      await notify({
        role: "franchise",
        userId: franchise.owner,
        title: titles[status],
        message: messages[status],
        type: "account",
        link: "/franchise/dashboard",
      });
    }

    // WhatsApp sirf suspend / activate par
    if (franchise.phone && (status === "suspended" || status === "active")) {
      sendMessage(
        franchise.phone,
        "franchise_status",
        {
          field_1: String(franchise.franchiseName || "Franchise"),
          field_2: status === "suspended" ? "suspend" : "activate",
        },
        franchise.owner ? String(franchise.owner) : null
      ).catch((e) => console.error("franchise_status WhatsApp error:", e.message));
    }

    return res.status(200).json({
      success: true,
      message: `Franchise ${status} successfully`,
      data: { status: franchise.status, isSuspended: franchise.isSuspended },
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
