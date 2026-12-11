

// // ============================================================================
// //                  TESTING FOR NOTIFICATIONS 2ND
// // ============================================================================

import carModel from "../Models/car.model.js";
import User from "../Models/user.model.js";
import notify, { notifyFranchise } from "../Utils/notify.js";
import { uploadFileToSpaces, deleteFileFromSpaces } from "../Services/s3Service.js";
import { ApiError } from "../Utils/apiError.js";
import { STATUS_CODES } from "../Utils/status.codes.messages.js";
import mongoose from 'mongoose'
import Franchise from "../Models/franchise.model.js";
import axios from "axios";
import Wishlist from "../Models/Wishlist.model.js";
import { State, City } from "../Models/lookupData.model.js";
import ViewModel from "../Models/View.model.js"
import Inspection from "../Models/inspection.model.js";
import {Brand, CarModel} from "../Models/brand.model.js";
import Inquiry from "../Models/inquiry.model.js";



export const getUserProfile = async (req, res, next) => {
  try {
    // 1. User Data layein (Login, Name, Phone)
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 2. Franchise Data layein (Business Name, Bank, Address)
    // Hum 'owner' field se dhoondhenge kyunki Franchise model me 'owner' User ID store karta hai
    const franchise = await Franchise.findOne({ owner: req.user.id });

    // 3. Response me dono data bhejein
    res.status(200).json({
      success: true,
      message: "User profile fetched successfully",
      data: {
        user: user,           // Frontend isse user info nikalega
        franchise: franchise  // Frontend isse business info nikalega
      },
    });

  } catch (err) {
    next(err);
  }
};


// export const updateUserProfile = async (req, res, next) => {
//   try {

//     const userId = req.user.id;

//     // body se data lo
//     const {
//       fullName,
//       email,
//       phone,
//       franchiseName,
//       address,
//       bankAccountNumber,
//       bankName,
//       ifscCode,
//       upiId,
//       workingHours
//     } = req.body;

//     // ================= USER UPDATE =================
//     const userUpdateData = {};

//     if (fullName) userUpdateData.fullName = fullName;
//     if (email) userUpdateData.email = email;
//     if (phone) userUpdateData.phone = phone;

//     const updatedUser = await User.findByIdAndUpdate(
//       userId,
//       userUpdateData,
//       { new: true, runValidators: true }
//     ).select("-password");

//     if (!updatedUser) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found"
//       });
//     }

//     // ================= FRANCHISE UPDATE =================
//     const franchiseUpdateData = {};

//     if (franchiseName) franchiseUpdateData.franchiseName = franchiseName;
//     if (address) franchiseUpdateData.address = address;
//     if (bankAccountNumber) franchiseUpdateData.bankAccountNumber = bankAccountNumber;
//     if (bankName) franchiseUpdateData.bankName = bankName;
//     if (ifscCode) franchiseUpdateData.ifscCode = ifscCode;
//     if (upiId) franchiseUpdateData.upiId = upiId;
//     if (workingHours) franchiseUpdateData.workingHours = workingHours;

//     const updatedFranchise = await Franchise.findOneAndUpdate(
//       { owner: userId },
//       franchiseUpdateData,
//       { new: true }
//     );

//     // ================= RESPONSE =================
//     res.status(200).json({
//       success: true,
//       message: "Profile updated successfully",
//       data: {
//         user: updatedUser,
//         franchise: updatedFranchise
//       }
//     });

//   } catch (error) {
//     next(error);
//   }
// };


export const updateUserProfile = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const {
      fullName,
      email,
      phone,
      franchiseName,
      address,
      bankAccountNumber,
      bankName,
      ifscCode,
      upiId,
      workingHours
    } = req.body;

    const userUpdateData = {};

    // ================= IMAGE UPLOAD LOGIC =================
    // Check karein ki user ne koi file upload ki hai ya nahi (yeh 'req.file' multer se aayega)
    if (req.file) {
      console.log("Image file received. Attempting to upload...");

      // (Optional lekin Zaroori): Purani image ko delete karein
      // Pehle database se user ki current details nikalein
      const currentUser = await User.findById(userId);
      if (currentUser && currentUser.profileImage) {
        // Agar purani image ka URL hai, to use Spaces se delete kar dein
        await deleteFileFromSpaces(currentUser.profileImage);
      }

      // Nai image ko 'profile-images' folder mein upload karein
      const imageUrl = await uploadFileToSpaces(req.file, 'profile-images');
      
      // Image URL ko update data mein shaamil karein
      // Aapke User model mein 'profileImage' naam ki field honi chahiye
      userUpdateData.profileImage = imageUrl;
    }

    // ================= USER UPDATE (TEXT DATA) =================
    if (fullName) userUpdateData.fullName = fullName;
    if (email) userUpdateData.email = email;
    if (phone) userUpdateData.phone = phone;

    // Ab user ko update karein (text data + naya image URL, agar hai to)
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      userUpdateData,
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // ================= FRANCHISE UPDATE =================
    const franchiseUpdateData = {};
    if (franchiseName) franchiseUpdateData.franchiseName = franchiseName;
    if (address) franchiseUpdateData.address = address;
    if (bankAccountNumber) franchiseUpdateData.bankAccountNumber = bankAccountNumber;
    if (bankName) franchiseUpdateData.bankName = bankName;
    if (ifscCode) franchiseUpdateData.ifscCode = ifscCode;
    if (upiId) franchiseUpdateData.upiId = upiId;
    if (workingHours) franchiseUpdateData.workingHours = workingHours;

    const updatedFranchise = await Franchise.findOneAndUpdate(
      { owner: userId },
      franchiseUpdateData,
      { new: true }
    );

    // ================= RESPONSE =================
    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: {
        user: updatedUser,
        franchise: updatedFranchise
      }
    });

  } catch (error) {
    console.error("Error updating profile:", error); // Error ko console par log karein
    next(error);
  }
};




export const updateUserPassword = async (req, res, next) => {
  try {

    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        message: "Current password and new password are required"
      });
    }

    const user = await User.findById(req.user.id).select("+password");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const isMatch = await user.comparePassword(currentPassword);

    if (!isMatch) {
      return res.status(400).json({
        message: "Current password is incorrect"
      });
    }

    if (currentPassword === newPassword) {
      return res.status(400).json({
        message: "New password cannot be same as current password"
      });
    }

    user.password = newPassword;
    await user.save();

    // WHATSAPP: password_changed (koi variable nahi)
    console.log("password_changed -> user.phone:", user.phone);
    if (user.phone) {
      sendMessage(user.phone, "password_changed", {}, String(user._id))
        .catch((e) => console.error("password_changed WhatsApp error:", e.message));
    }

    res.status(200).json({
      success: true,
      message: "Password updated successfully"
    });

  } catch (err) {
    next(err);
  }
};

export const deleteUserProfile = async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.user.id);

    res.status(200).json({
      message: "User profile deleted successfully",
    });
  } catch (err) {
    next(err);
  }
};


// export const createUserCarListing = async (req, res, next) => {
//       const uploadedFiles = [];
//     try {
 
//       const {
//         sellerName,
//         sellerMobile,
//         sellerEmail,
//         // city,
//         // pincode,
//           state, // Selected State ID
//         city,  // Selected City ID
//           address,
//          brand,      
//         model,      
//         make,
   
//         variant,
//         year,
//         kmDriven,
//         fuelType,
//         transmission,
//         expectedPrice,
//         description,
 
//         registrationCity,
//         registrationState,
//         registrationNumber,
//         noOfOwners,
//         color,
//         negotiable,
 
//         // 🔥 Insurance / RC Fields
//         rcAvailable,
//         insuranceType,
//         insuranceExpiry,
//         duplicateKey,
//         insuranceMismatch,
//         roadTaxPaid,
//         roadTaxValidity,
//         cngLpgFitmentInRC,
//         features
 
//       } = req.body;
 
//       // ===========================
//       // REQUIRED VALIDATION
//       // // ===========================
//       // if (
//       //   !sellerName ||
//       //   !sellerMobile ||
//       //   // !city ||
//       //   // !pincode ||
//       //    !address ||  
//       //   !make ||
//       //   !model ||
//       //   !year ||
//       //   !kmDriven ||
//       //   !fuelType ||
//       //   !transmission ||
//       //   !registrationCity ||
//       //   !expectedPrice
//       // ) {
//       //   throw new ApiError(400, "All required fields must be filled.");
//       // }
 
 
//       // 1. Validation for State and City IDs
//     if (!brand || !model || !state || !city) {
//       throw new ApiError(400, "Brand, Model, State, and City are required.");
//     }
 
//       // ===========================
//       // IMAGE VALIDATION
//       // ===========================
//       // if (!req.files?.images?.length) {
//       //   throw new ApiError(400, "At least one car image is required.");
//       // }
 
//       // if (!req.files?.documents?.length) {
//       //   throw new ApiError(400, "Car documents are required.");
//       // }
 
//       // // ===========================
//       // // UPLOAD FILES
//       // // ===========================
//       // const imageUrls = await Promise.all(
//       //   req.files.images.map(file =>
//       //     uploadFileToSpaces(file, "car-images")
         
//       //   )
//       // );
 
//       // const docUrls = await Promise.all(
//       //   req.files.documents.map(file =>
//       //     uploadFileToSpaces(file, "car-documents")
//       //   )
//       // );
 
//       // let videoUrl = null;
//       // if (req.files?.inspectionVideo && req.files.inspectionVideo.length > 0) {
//       //   videoUrl = await uploadFileToSpaces(req.files.inspectionVideo[0], "car-videos");
//       // }
 
 
 
//       let imageUrls = [];
 
//     if (req.files?.images) {
//       imageUrls = await Promise.all(
//         req.files.images.map(async (file) => {
//           const url = await uploadFileToSpaces(file, "car-images");
//           uploadedFiles.push(url); // track for rollback
//           return url;
//         })
//       );
//     }
 
//     // ==========================
//     // DOCUMENT UPLOAD
//     // ==========================
//     let docUrls = [];
 
//     if (req.files?.documents) {
//       docUrls = await Promise.all(
//         req.files.documents.map(async (file) => {
//           const url = await uploadFileToSpaces(file, "car-documents");
//           uploadedFiles.push(url);
//           return url;
//         })
//       );
//     }
 
//     // ==========================
//     // VIDEO UPLOAD
//     // ==========================
//     let videoUrl = null;
 
//     if (req.files?.inspectionVideo?.length > 0) {
//       videoUrl = await uploadFileToSpaces(
//         req.files.inspectionVideo[0],
//         "car-videos"
//       );
 
//       uploadedFiles.push(videoUrl);
//     }
 
//       // ===========================
//       // ASSIGN FRANCHISE
//       // ===========================
//       const assignedFranchise = await Franchise.findOne({
//         managedCities: city ,
//         status: "active",
//         verificationStatus: "verified"
//       });
 
//       if (!assignedFranchise) {
//         throw new ApiError(404,  "Our services are not yet available in the selected city. No active franchise found.");
//       }
 
//       // ===========================
//       // CREATE CAR
//       // ===========================
//       const newCar = await carModel.create({
 
//           // ✅ YE ADD KARO — live hone par 30 din baad expire
//     listingExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),

    
//         // 🔹 Seller & Listing Info
//         sellerType: "individual",
//         sellerName,
//         sellerMobile,
//         sellerEmail,
//         // city,
//         // pincode,
//         state, // Selected State ID
//         city,  // Selected City ID
//          address,
//         listedBy: req.user.id,
//         franchise: assignedFranchise._id,
//         isFranchiseListing: false,
//         listingType: "assisted",
 
//         status: "pending_verification",
//         inspectionStatus: "pending",
 
//         // 🔹 Basic Car Details
//         make,
//         brand,
//         model,
//         variant,
//         year,
//         kmDriven,
//         fuelType,
//         features: features || [],
//         transmission,
//         expectedPrice,
//         description,
 
//         registrationCity,
//         registrationState,
//         registrationNumber,
//         noOfOwners,
//         color,
//         negotiable: negotiable === "true" || negotiable === true,
 
//         // 🔹 Media
//         images: imageUrls,
//         documents: docUrls,
//         inspectionVideo: videoUrl,
 
//         // 🔹 Insurance / RC Related
//         rcAvailable: rcAvailable === "true" || rcAvailable === true,
//         insuranceType,
//         insuranceExpiry: insuranceExpiry ? new Date(insuranceExpiry) : null,
//         duplicateKey: duplicateKey === "true" || duplicateKey === true,
//         insuranceMismatch,
//         roadTaxPaid,
//         roadTaxValidity: roadTaxValidity ? new Date(roadTaxValidity) : null,
//         cngLpgFitmentInRC: cngLpgFitmentInRC === "true" || cngLpgFitmentInRC === true
//       });
 
//       return res.status(201).json({
//         success: true,
//         message: "Car listing submitted successfully! Pending verification.",
//         car: newCar
//       });
 
//     } catch (error) {
 
//         if (uploadedFiles.length > 0) {
//       await Promise.all(
//         uploadedFiles.map((file) => deleteFileFromSpaces(file))
//       );
//     }
//       next(error);

//     }
//   };
// ===== userController.js ke top par yeh import add karo =====
import { sendMessage } from "../Utils/otpUtils.js";

// ===== Updated controller =====
export const createUserCarListing = async (req, res, next) => {
  const uploadedFiles = [];

  try {
    const {
      sellerName,
      sellerMobile,
      sellerEmail,
      state,   // Selected State ID
      city,    // Selected City ID
      address,
      brand,
      model,
      make,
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

      // Insurance / RC Fields
      rcAvailable,
      insuranceType,
      insuranceExpiry,
      duplicateKey,
      insuranceMismatch,
      roadTaxPaid,
      roadTaxValidity,
      cngLpgFitmentInRC,
      features,
    } = req.body;

    // ===========================
    // VALIDATION
    // ===========================
    if (!brand || !model || !state || !city) {
      throw new ApiError(400, "Brand, Model, State, and City are required.");
    }

    // ===========================
    // IMAGE UPLOAD
    // ===========================
    let imageUrls = [];
    if (req.files?.images) {
      imageUrls = await Promise.all(
        req.files.images.map(async (file) => {
          const url = await uploadFileToSpaces(file, "car-images");
          uploadedFiles.push(url); // rollback ke liye track
          return url;
        })
      );
    }

    // ===========================
    // DOCUMENT UPLOAD
    // ===========================
    let docUrls = [];
    if (req.files?.documents) {
      docUrls = await Promise.all(
        req.files.documents.map(async (file) => {
          const url = await uploadFileToSpaces(file, "car-documents");
          uploadedFiles.push(url);
          return url;
        })
      );
    }

    // ===========================
    // VIDEO UPLOAD
    // ===========================
    let videoUrl = null;
    if (req.files?.inspectionVideo?.length > 0) {
      videoUrl = await uploadFileToSpaces(
        req.files.inspectionVideo[0],
        "car-videos"
      );
      uploadedFiles.push(videoUrl);
    }

    // ===========================
    // ASSIGN FRANCHISE
    // ===========================
    const assignedFranchise = await Franchise.findOne({
      managedCities: city,
      status: "active",
      verificationStatus: "verified",
    });

    if (!assignedFranchise) {
      throw new ApiError(
        404,
        "Our services are not yet available in the selected city. No active franchise found."
      );
    }

    // ===========================
    // CREATE CAR
    // ===========================
    const newCar = await carModel.create({
      listingExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),

      // Seller & Listing Info
      sellerType: "individual",
      sellerName,
      sellerMobile,
      sellerEmail,
      state,
      city,
      address,
      listedBy: req.user.id,
      franchise: assignedFranchise._id,
      isFranchiseListing: false,
      listingType: "assisted",

      status: "pending_verification",
      inspectionStatus: "pending",

      // Basic Car Details
      make,
      brand,
      model,
      variant,
      year,
      kmDriven,
      fuelType,
      features: features || [],
      transmission,
      expectedPrice,
      description,

      registrationCity,
      registrationState,
      registrationNumber,
      noOfOwners,
      color,
      negotiable: negotiable === "true" || negotiable === true,

      // Media
      images: imageUrls,
      documents: docUrls,
      inspectionVideo: videoUrl,

      // Insurance / RC Related
      rcAvailable: rcAvailable === "true" || rcAvailable === true,
      insuranceType,
      insuranceExpiry: insuranceExpiry ? new Date(insuranceExpiry) : null,
      duplicateKey: duplicateKey === "true" || duplicateKey === true,
      insuranceMismatch,
      roadTaxPaid,
      roadTaxValidity: roadTaxValidity ? new Date(roadTaxValidity) : null,
      cngLpgFitmentInRC: cngLpgFitmentInRC === "true" || cngLpgFitmentInRC === true,
    });

    // 🔔 Admin notification: new user listing
    await notify({
      role: "admin",
      title: "New Listing",
      message: `${sellerName || "User"} ne ${[year, make, variant].filter(Boolean).join(" ") || "car"} submit ki`,
      type: "listing",
      link: "/admin/listings",
    });

    // 🔔 Franchise notification: apne area me nayi listing
    await notifyFranchise({
      franchiseId: assignedFranchise._id,
      title: "New Listing",
      message: `${sellerName || "User"} ne ${[year, make, variant].filter(Boolean).join(" ") || "car"} submit ki, verify karo`,
      type: "listing",
      link: "/franchise/listings",
    });

    // ===========================
    // WHATSAPP: SELLER KO "car_submitted" MESSAGE
    // Template: Hi {{1}}, aapki {{2}} listing submit ho gayi hai...
    // Fail hone par bhi listing response nahi rukega
    // ===========================
      try {
      const [brandDoc, modelDoc, cityDoc, franchiseOwner] = await Promise.all([
        Brand.findById(brand).select("name").lean(),
        CarModel.findById(model).select("name").lean(),
        City.findById(city).select("name").lean(),
        User.findById(assignedFranchise.owner).select("phone").lean(),
      ]);

      const carName =
        [year, brandDoc?.name, modelDoc?.name, variant]
          .filter(Boolean)
          .join(" ") ||
        make ||
        "Car";

      // 1) Seller ko: car_submitted (await nahi lagaya, fire and forget)
      sendMessage(
        sellerMobile,
        "car_submitted",
        {
          field_1: sellerName || "Customer", // {{1}} = naam
          field_2: carName,                  // {{2}} = car
        },
        String(req.user.id)
      ).catch((e) => console.error("car_submitted WhatsApp error:", e.message));

      // 2) Franchise owner ko: fr_new_listing
      if (franchiseOwner?.phone) {
        sendMessage(
          franchiseOwner.phone,
          "fr_new_listing",
          {
            field_1: carName,                  // {{1}} = car
            field_2: cityDoc?.name || "N/A",   // {{2}} = city
            field_3: sellerName || "Customer", // {{3}} = seller
          },
          String(req.user.id)
        ).catch((e) => console.error("fr_new_listing WhatsApp error:", e.message));
      } else {
        console.warn("fr_new_listing: franchise owner phone number not found");
      }
    } catch (e) {
      console.error("WhatsApp prep error:", e.message);
    }

    return res.status(201).json({
      success: true,
      message: "Car listing submitted successfully! Pending verification.",
      car: newCar,
    });
  } catch (error) {
    if (uploadedFiles.length > 0) {
      await Promise.all(uploadedFiles.map((file) => deleteFileFromSpaces(file)));
    }
    next(error);
  }
}; 




export const updateUserByAdmin = async (req, res, next) => {
  try {
    const { id } = req.params;

    const allowedFields = [
      "fullName",
      "phone",
      "role",
      "permissions",
      "country",
      "state",
      "city",
      "pincode",
      "franchiseId",
    ];

    // Fields jo ObjectId hone chahiye
    const objectIdFields = ["country", "state", "city", "franchiseId"];

    const updateData = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        // ObjectId fields ke liye validate karo
        if (objectIdFields.includes(field)) {
          const val = req.body[field];
          // null/empty allow karo, but string ObjectId validate karo
          if (val === null || val === "" || val === undefined) {
            updateData[field] = null;
          } else if (mongoose.Types.ObjectId.isValid(val)) {
            updateData[field] = val;
          }
          // Invalid ObjectId silently skip — ya error throw karo (below)
          // else throw new ApiError(400, `Invalid ObjectId for field: ${field}`);
        } else {
          updateData[field] = req.body[field];
        }
      }
    });

    const user = await User.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    }).select("-password");

    if (!user) throw new ApiError(404, "User not found");

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};



// ============================================================================
//                  ADMIN: DELETE USER BY ADMIN
// ============================================================================
export const deleteUserByAdmin = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await User.findByIdAndDelete(id);

    if (!user) throw new ApiError(404, "User not found");

    res.status(200).json({
      success: true,
      message: "User deleted permanently",
    });
  } catch (error) {
    next(error);
  }
};


// ============================================================================
//                  ADMIN: RESET USER PASSWORD BY ADMIN
// ============================================================================
export const resetUserPasswordByAdmin = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { newPassword } = req.body;

    if (!newPassword) {
      throw new ApiError(400, "New password is required");
    }

    const user = await User.findById(id).select("+password");
    if (!user) throw new ApiError(404, "User not found");

    user.password = newPassword; // pre-save hook hash karega
    await user.save();

    res.status(200).json({
      success: true,
      message: "Password reset successfully",
    });
  } catch (error) {
    next(error);
  }
};


// ============================================================================
//                  ADMIN: BLACKLIST / UNBLACKLIST USER(Without OTP)
// ============================================================================ 
// export const blacklistUser = async (req, res, next) => {
//   try {
//     const { id } = req.params;
//     const { isBlacklisted, reason } = req.body;

//     if (typeof isBlacklisted !== "boolean") {
//       throw new ApiError(400, "isBlacklisted must be true or false");
//     }

//     const user = await User.findByIdAndUpdate(
//       id,
//       {
//         isBlacklisted,
//         blacklistReason: isBlacklisted ? reason || "Violation of rules" : null,
//       },
//       { new: true }
//     ).select("-password");

//     if (!user) throw new ApiError(404, "User not found");

//     res.status(200).json({
//       success: true,
//       message: isBlacklisted
//         ? "User blacklisted successfully"
//         : "User removed from blacklist",
//       data: user,
//     });
//   } catch (error) {
//     next(error);
//   }
// };

//with otp

export const blacklistUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isBlacklisted, reason } = req.body;

    if (typeof isBlacklisted !== "boolean") {
      throw new ApiError(400, "isBlacklisted must be true or false");
    }

    const user = await User.findByIdAndUpdate(
      id,
      {
        isBlacklisted,
        blacklistReason: isBlacklisted ? reason || "Violation of rules" : null,
      },
      { new: true }
    ).select("-password");

    if (!user) throw new ApiError(404, "User not found");

    // WHATSAPP: Notify the user with the "account_blacklisted" template
    // Your account has been blacklisted. Reason: {{1}}
    // Sent only when the user is blacklisted (not on un-blacklist)
    if (isBlacklisted) {
      try {
        if (user.phone) {
          const cleanReason = String(user.blacklistReason || "Violation of rules")
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, 100);

          sendMessage(
            user.phone,
            "account_blacklisted",
            {
              field_1: cleanReason, // {{1}} Reason
            },
            String(user._id)
          ).catch((e) => console.error("account_blacklisted WhatsApp error:", e.message));
        } else {
          console.warn("account_blacklisted: user phone number not found");
        }
      } catch (e) {
        console.error("account_blacklisted WhatsApp preparation error:", e.message);
      }
    }

    res.status(200).json({
      success: true,
      message: isBlacklisted
        ? "User blacklisted successfully"
        : "User removed from blacklist",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};





// ============================================================================
//                  ADMIN: GET SINGLE USER BY ADMIN
// ============================================================================

export const getSingleUserByAdmin = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id).select("-password");

    if (!user) throw new ApiError(404, "User not found");

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};


// ============================================================================
//  export const getAllCars = async (req, res) => {
//   try {
//     const {
//       page = 1,
//       limit = 10,
//       search,
//       brand,        
//       model,        
//       minPrice,
//       maxPrice,
//       fuelType,
//       transmission,
//       city,        
//       state,        
//       features,
//       sortBy = "createdAt",
//       order = "desc"
//     } = req.query;
 
//     let query = { status: "live" };
 
//     // 🔍 SEARCH LOGIC UPDATE (Ab ye Brand Name bhi pehchanega)
//     if (search) {
//       // 1. Brand collection mein check karo ki kya ye kisi brand ka naam hai?
//       const matchingBrands = await Brand.find({
//         name: { $regex: search, $options: "i" }
//       }).select("_id");
//       const brandIds = matchingBrands.map(b => b._id);
 
//       // 2. CarModel collection mein check karo ki kya ye kisi model ka naam hai?
//       const matchingModels = await Brand.find({
//         name: { $regex: search, $options: "i" }
//       }).select("_id");
//       const modelIds = matchingModels.map(m => m._id);
 
//       // 3. Final Search Query
//       query.$or = [
//         { brand: { $in: brandIds } },    // Agar user ne brand name likha ho (e.g. Maruti)
//         { model: { $in: modelIds } },    // Agar user ne model name likha ho (e.g. Swift)
//         { variant: { $regex: search, $options: "i" } },
//         { fuelType: { $regex: search, $options: "i" } },      // ✨ Petrol/Diesel search ke liye
//         { transmission: { $regex: search, $options: "i" } },  // ✨ Manual/Auto search ke liye
//         { sellerName: { $regex: search, $options: "i" } },
//         { registrationNumber: { $regex: search, $options: "i" } }
//       ];
//     }
 
//     // 🚗 Brand & Model Dropdown Filters (IDs)
//     if (brand) query.brand = brand;
//     if (model) query.model = model;
 
//     // 💰 Price Filter
//     if (minPrice || maxPrice) {
//       query.expectedPrice = {};
//       if (minPrice) query.expectedPrice.$gte = Number(minPrice);
//       if (maxPrice) query.expectedPrice.$lte = Number(maxPrice);
//     }
 
//     // ⛽ Fuel & ⚙️ Transmission
//     if (fuelType) query.fuelType = fuelType;
//     if (transmission) query.transmission = transmission;
 
//     // 📍 Location
//     if (city) query.city = city;
//     if (state) query.state = state;
 
//     // ⭐ Features
//     if (features) {
//       const featuresArray = features.split(",");
//       query.features = { $all: featuresArray };
//     }
 
//     // 📊 Sorting & Pagination
//     const sortOrder = order === "asc" ? 1 : -1;
 
//     const cars = await carModel.find(query)
//       .select("expectedPrice city state address brand model variant year kmDriven images fuelType transmission")
//       .populate("brand", "name")
//       .populate("model", "name")      
//       .populate("city", "name")        
//       .populate("state", "name")      
//       .sort({ [sortBy]: sortOrder })
//       .skip((page - 1) * limit)
//       .limit(Number(limit));
 
//     const total = await carModel.countDocuments(query);
 
//     res.status(200).json({
//       success: true,
//       total,
//       page: Number(page),
//       pages: Math.ceil(total / limit),
//       data: cars
//     });
 
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };
const getCityFromLatLng = async (lat, lng) => {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`;
 
    const res = await axios.get(url, {
   headers: {
  "User-Agent": "car-app (yashwant@gmail.com)"
}
    });
 
    const address = res.data.address;
 
    return {
      city: address.city || address.town || address.village || "",
      state: address.state || ""
    };
 
  } catch (err) {
    console.log("Geo Error:", err.message);
    return { city: "", state: "" };
  }
};
 
 
 
 
 
// ============================================================
// 🛡️ SAFE PARSER — null-safe + ObjectId validated
// ============================================================
const parseIds = (value) => {
  if (!value) return [];
  return value
    .split(",")
    .map((id) => id.trim())
    .filter((id) => mongoose.Types.ObjectId.isValid(id))
    .map((id) => new mongoose.Types.ObjectId(id));
};
 
// ============================================================
// 🧹 ESCAPE regex special chars to prevent ReDoS
// ============================================================
const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
 
// ============================================================
// ✅ ALLOWED SORT FIELDS (injection protection)
// ============================================================
const ALLOWED_SORT_FIELDS = ["createdAt", "expectedPrice", "kmDriven", "year"];
 
// ============================================================
// 🚗 GET ALL CARS
// ============================================================
export const getAllCars = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search,
      brand,
      model,
      minPrice,
      maxPrice,
      fuelType,
      transmission,
      city,
      state,
      features,
      minKm,
      maxKm,
      noOfOwners,
      sortBy = "createdAt", 
      order = "desc",
      lat,
      lng,
    } = req.query;
 
    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(100, Math.max(1, Number(limit) || 10)); // cap at 100
    const loggedInUserId = req.user?.id || null;
 
    let query = { status: "live" };
 
    // ==========================================================
    // 🔥 MULTI SELECT FILTERS
    // ==========================================================
    const brandIds = parseIds(brand);
    const modelIds = parseIds(model);
    const cityIds  = parseIds(city);
    const stateIds = parseIds(state);
 
    if (brandIds.length) query.brand = { $in: brandIds };
    if (modelIds.length) query.model = { $in: modelIds };
    if (cityIds.length)  query.city  = { $in: cityIds };
    if (stateIds.length) query.state = { $in: stateIds };
 
    // ==========================================================
    // 💰 PRICE FILTER
    // ==========================================================
    const minP = minPrice !== undefined ? Number(minPrice) : null;
    const maxP = maxPrice !== undefined ? Number(maxPrice) : null;
 
    if (minP !== null || maxP !== null) {
      query.expectedPrice = {};
      if (minP !== null && !isNaN(minP)) query.expectedPrice.$gte = minP;
      if (maxP !== null && !isNaN(maxP)) query.expectedPrice.$lte = maxP;
    }
 
    // ==========================================================
    // 🚗 KM FILTER
    // ==========================================================
    const minK = minKm !== undefined ? Number(minKm) : null;
    const maxK = maxKm !== undefined ? Number(maxKm) : null;
 
    if (minK !== null || maxK !== null) {
      query.kmDriven = {};
      if (minK !== null && !isNaN(minK)) query.kmDriven.$gte = minK;
      if (maxK !== null && !isNaN(maxK)) query.kmDriven.$lte = maxK;
    }
 
    // ==========================================================
    // 🔢 NUMBER OF OWNERS
    // ==========================================================
    if (noOfOwners) {
      const ownerNums = noOfOwners
        .split(",")
        .map(Number)
        .filter((n) => !isNaN(n));
      if (ownerNums.length) query.noOfOwners = { $in: ownerNums };
    }
 
    // ==========================================================
    // ⚙️ FUEL TYPE & TRANSMISSION (exact, case-insensitive)
    // ==========================================================
    if (fuelType) {
      query.fuelType = new RegExp(`^${escapeRegex(fuelType.trim())}$`, "i");
    }
 
    if (transmission) {
      query.transmission = new RegExp(`^${escapeRegex(transmission.trim())}$`, "i");
    }
 
    // ==========================================================
    // 🎛️ FEATURES
    // ==========================================================
    if (features) {
      const featureList = features
        .split(",")
        .map((f) => f.trim())
        .filter(Boolean);
      if (featureList.length) query.features = { $all: featureList };
    }
 
    // ==========================================================
    // 📍 GEO AUTO-DETECT (only if no manual city/state passed)
    // ==========================================================
    if (lat && lng && !cityIds.length && !stateIds.length) {
      try {
        const { city: detCity, state: detState } = await getCityFromLatLng(
          parseFloat(lat),
          parseFloat(lng)
        );
 
        const [cityData, stateData] = await Promise.all([
          City.findOne({ name: new RegExp(`^${escapeRegex(detCity)}$`, "i") }),
          State.findOne({ name: new RegExp(`^${escapeRegex(detState)}$`, "i") }),
        ]);
 
        if (cityData)  query.city  = cityData._id;
        if (stateData) query.state = stateData._id;
      } catch (err) {
        console.warn("[getAllCars] Geo lookup failed:", err.message);
        // Non-fatal: continue without geo filter
      }
    }
 
    // ==========================================================
    // 🔍 SEARCH  (multi-keyword, each word ANDed)
    // ==========================================================
    if (search && search.trim()) {
      const keywords = search
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map(escapeRegex);
 
      const searchConditions = await Promise.all(
        keywords.map(async (word) => {
          const wordRegex = { $regex: word, $options: "i" };
 
          const [brands, models, cities, states] = await Promise.all([
            Brand.find({ name: wordRegex }).select("_id").lean(),
            CarModel.find({ name: wordRegex }).select("_id").lean(),
            City.find({ name: wordRegex }).select("_id").lean(),
            State.find({ name: wordRegex }).select("_id").lean(),
          ]);
 
          const orClauses = [
            { variant:      wordRegex },
            { fuelType:     wordRegex },
            { transmission: wordRegex },
          ];
 
          if (brands.length)  orClauses.push({ brand: { $in: brands.map((b) => b._id) } });
          if (models.length)  orClauses.push({ model: { $in: models.map((m) => m._id) } });
          if (cities.length)  orClauses.push({ city:  { $in: cities.map((c) => c._id) } });
          if (states.length)  orClauses.push({ state: { $in: states.map((s) => s._id) } });
 
          return { $or: orClauses };
        })
      );
 
      // AND all keyword conditions together
      query.$and = [...(query.$and || []), ...searchConditions];
    }
 
    // ==========================================================
    // 🔒 SAFE SORT
    // ==========================================================
    const finalSortBy = ALLOWED_SORT_FIELDS.includes(sortBy) ? sortBy : "createdAt";
    const sortOrder   = order === "asc" ? 1 : -1;
 
    // ==========================================================
    // 📊 PARALLEL FETCH (cars + total count)
    // ==========================================================
    const [cars, total] = await Promise.all([
      carModel
        .find(query)
        .select(
          "expectedPrice city state address brand model variant year kmDriven images fuelType transmission noOfOwners"
        )
        .populate("brand", "name")
        .populate("model", "name")
        .populate("city",  "name")
        .populate("state", "name")
        .sort({ [finalSortBy]: sortOrder })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum)
        .lean(),
 
      carModel.countDocuments(query),
    ]);
 
    // ==========================================================
    // ❤️ WISHLIST  (only if user is logged in)
    // ==========================================================
    let finalCars;
 
    if (loggedInUserId && cars.length) {
      const carIds = cars.map((c) => c._id);
 
      const wishlistDocs = await Wishlist.find({
        user: loggedInUserId,
        car:  { $in: carIds },
      })
        .select("car")
        .lean();
 
      const wishlistSet = new Set(wishlistDocs.map((w) => w.car.toString()));
 
      finalCars = cars.map((car) => ({
        ...car,
        isWishlisted: wishlistSet.has(car._id.toString()),
      }));
    } else {
      finalCars = cars.map((car) => ({ ...car, isWishlisted: false }));
    }
 
    // ==========================================================
    // ✅ RESPONSE
    // ==========================================================
    return res.status(200).json({
      success: true,
      total,
      page:  pageNum,
      pages: Math.ceil(total / limitNum),
      limit: limitNum,
      data:  finalCars,
    });
 
  } catch (error) {
    console.error("[getAllCars] Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
 
 
export const getCarDetails = async (req, res) => {
  try {
    const { id } = req.params;
 
    // 1. सुरक्षित तरीके से ID और IP निकालें
    const userId = req.user?._id || req.user?.id || null;
   
    // IP को साफ़ करें (अगर multiple IPs हैं तो पहला उठाएं)
    let ipAddress = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    if (ipAddress && ipAddress.includes(',')) {
      ipAddress = ipAddress.split(',')[0].trim();
    }
 
    // 2. Duplicate View Check (सिर्फ ज़रूरी fields के साथ query)
    const orConditions = [{ ipAddress: ipAddress }];
    if (userId) {
      orConditions.push({ userId: userId });
    }
 
    const alreadyViewed = await ViewModel.findOne({
      carId: id,
      $or: orConditions
    });
 
    let car;
    if (!alreadyViewed) {
      // ✅ नया व्यू: काउंट बढ़ाएं
      car = await carModel.findByIdAndUpdate(
        id,
        { $inc: { views: 1 } },
        { new: true }
      ).populate("brand model city state franchise");
 
      // रिकॉर्ड सेव करें
      await ViewModel.create({
        carId: id,
        userId: userId,
        ipAddress: ipAddress
      });
    } else {
      // ✅ पुराना व्यू: सिर्फ डेटा लाएं
      car = await carModel.findById(id).populate("brand model city state franchise");
    }
 
    if (!car) {
      return res.status(404).json({ success: false, message: "Car not found" });
    }
 
let isInquired = false;
if (userId) {
  const inquiry = await Inquiry.findOne({ car: id, buyer: userId });
  isInquired = inquiry?.isInquired || false;
}

    // 3. Inspection fetch (आपका logic सही है)
    const inspection = await Inspection.findOne({
      car: id,
      status: "submitted"
    }).sort({ createdAt: -1 });
 
    const iData = inspection?.inspectionData || {};
 
    // 4. Response structure (आपका logic सही है)
    const response = {
      carId: car._id,
      isInquired: isInquired,   // ✅ ye add karo
      views: car.views || 0,
      carName: `${car.brand?.name || ""} ${car.model?.name || ""} ${car.variant || ""}`,
      price: car.expectedPrice,
      images: car.images,
      rating: car.qualityRating || 4.5,
      overview: {
        registrationYear: car.year,
        fuel: car.fuelType,
        kmDriven: car.kmDriven,
        transmission: car.transmission,
        engineCapacity: iData.displacement?.numericValue || "N/A",
        ownership: car.noOfOwners,
        spareKey: car.duplicateKey ? "Yes" : "No",
        registrationNumber: car.registrationNumber,
      },
      inspectionSummary: {
        accidentHistory: inspection?.accidentHistory || "No",
        odometerTampered: iData.isOdometerTampered?.textValue || "No",
        waterDamaged: iData.isWaterDamaged?.textValue || "No",
        repaintedParts: "This car has no repainted parts. Nice!",
      },
      perfectParts: {
        engineTransmission: iData.engine_core?.status === "ok",
        ac: iData.airConditioner?.status === "ok",
        electricals: iData.electrical_system?.status === "ok",
      },
      features: {
        airbags: iData.airbag_feature?.status === "ok",
        abs: iData.abs?.status === "ok",
        ebd: iData.ebd?.status === "ok",
        ac: iData.airConditioner?.status === "ok",
        isofix: iData.isoFix?.status === "ok",
      },
      tyreCondition: {
        status: inspection?.tyreCondition || "Good",
        lifeRemaining: "approx 50% life"
      },
      specifications: {
        displacement: iData.displacement?.numericValue || "N/A",
        cylinders: iData.cylinders?.numericValue || "N/A",
        maxPower: iData.maxPower?.textValue || "100 bhp",
        seatingCapacity: iData.seatingCapacity?.numericValue || 5,
        groundClearance: iData.groundClearance?.textValue || "165 mm",
        bootSpace: iData.bootSpace?.textValue || "480 Litres",
      }
    };
 
    res.status(200).json({ success: true, data: response });
 
  } catch (error) {
    console.error("GET_CAR_DETAILS_ERROR:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const getMyCars = async (req, res, next) => {
  try {
 
    const userId = req.user.id;
 
    const cars = await carModel
      .find({ listedBy: userId })
        .populate("brand", "name") // Brand ka naam aur image fetch karega
      .populate("model", "name")       // Model ka naam fetch karega
      .populate("state", "name")
      .populate("city", "name")
      .sort({ createdAt: -1 });
 
    return res.status(200).json({
      success: true,
      total: cars.length,
      cars
    });
 
  } catch (error) {
    next(error);
  }
};
 
 
export const deleteMyCar = async (req, res, next) => {
  try {
 
    const userId = req.user.id;
    const carId = req.params.id;
 
    const car = await carModel.findById(carId);
 
    if (!car) {
      return res.status(404).json({
        success: false,
        message: "Car not found"
      });
    }
 
    // ownership check
    if (car.listedBy.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: "Not allowed to delete this car"
      });
    }
 
    // ===============================
    // DELETE IMAGES
    // ===============================
    if (car.images && car.images.length > 0) {
      await Promise.all(
        car.images.map((img) => deleteFileFromSpaces(img))
      );
    }
 
    // ===============================
    // DELETE DOCUMENTS
    // ===============================
    if (car.documents && car.documents.length > 0) {
      await Promise.all(
        car.documents.map((doc) => deleteFileFromSpaces(doc))
      );
    }
 
    // ===============================
    // DELETE VIDEO
    // ===============================
    if (car.inspectionVideo) {
      await deleteFileFromSpaces(car.inspectionVideo);
    }
 
    // ===============================
    // DELETE CAR DOCUMENT
    // ===============================
    await carModel.findByIdAndDelete(carId);
 
    return res.status(200).json({
      success: true,
      message: "Car deleted successfully"
    });
 
  } catch (error) {
    next(error);
  }
};