
// import Franchise from "../Models/franchise.model.js";
// import User from "../Models/user.model.js";
// import { uploadFileToSpaces, deleteFileFromSpaces } from "../Services/s3Service.js";
// import { ApiError } from "../Utils/apiError.js";
// import { STATUS_CODES } from "../Utils/status.codes.messages.js";



// // ================= REGISTER =================
// export const registerUser = async (req, res, next) => {

//   let imageUrl = null;

//   try {

//     const { fullName, email, phone, password, city } = req.body;

//     // ✅ Validation
//     if (!fullName || !email || !phone || !password || !city) {
//       throw new ApiError(
//         STATUS_CODES.BAD_REQUEST,
//         "All required fields must be filled"
//       );
//     }

//     // ✅ Check existing email
//     const existingUser = await User.findOne({ email: email.toLowerCase() });

//     if (existingUser) {
//       throw new ApiError(
//         STATUS_CODES.CONFLICT,
//         MESSAGES.EMAIL_ALREADY_EXISTS
//       );
//     }

//     // ✅ Upload image
//     if (req.file) {
//       imageUrl = await uploadFileToSpaces(req.file, "profile-images");
//     }

//     // ✅ Create user
//     const user = await User.create({
//       fullName,
//       email: email.toLowerCase(),
//       phone,
//       password,
//       city,
//       profileImage: imageUrl
//     });

//     // ✅ Generate token
//     const token = user.getSignedJwtToken();

//     res.status(STATUS_CODES.CREATED).json({
//       success: true,
//       message: MESSAGES.REGISTRATION_SUCCESS,
//       token,
//       user
//     });

//   } catch (err) {

//     // rollback image if error
//     if (imageUrl) {
//       await deleteFileFromSpaces(imageUrl);
//     }

//     next(err);
//   }
// };

// const MESSAGES = {
//   INVALID_CREDENTIALS: "Invalid email or password",
//   LOGIN_SUCCESS: "Login successful",
// };

// // ================= LOGIN =================
// export const loginUser = async (req, res, next) => {

//   try {

//     const { email, password } = req.body;

//     // ✅ Validation
//     if (!email || !password) {
//       throw new ApiError(
//         STATUS_CODES.BAD_REQUEST,
//         "Email and password are required"
//       );
//     }

//     // ✅ Find user
//     const user = await User.findOne({ email: email.toLowerCase() })
//       .select("+password");

//     if (!user) {
//       throw new ApiError(
//         STATUS_CODES.UNAUTHORIZED,
//         MESSAGES.INVALID_CREDENTIALS
//       );
//     }

//     // ✅ Check password
//     const isMatch = await user.comparePassword(password);

//     if (!isMatch) {
//       throw new ApiError(
//         STATUS_CODES.UNAUTHORIZED,
//         MESSAGES.INVALID_CREDENTIALS
//       );
//     }

//     // ✅ Generate token
//     const token = user.getSignedJwtToken();

//     res.status(STATUS_CODES.SUCCESS).json({
//       success: true,
//       message: MESSAGES.LOGIN_SUCCESS,
//       token,
//       user
//     });

//   } catch (err) {
//     next(err);
//   }
// };


// export const commonLogin = async (req, res, next) => {
//   try {
//     const { email, password } = req.body;

//     if (!email || !password) {
//       throw new ApiError(400, "Email and password required");
//     }

//     // 1️⃣ Find user
//     const user = await User.findOne({ email: email.toLowerCase() })
//       .select("+password");

//     if (!user) {
//       throw new ApiError(401, "Invalid email or password");
//     }

//     // 2️⃣ Password check
//     const isMatch = await user.comparePassword(password);
//     if (!isMatch) {
//       throw new ApiError(401, "Invalid email or password");
//     }

//     // ================= ROLE BASED LOGIC =================
//     let franchiseId = null;
//     let dealerId = null;

//     // 🟢 FRANCHISE
//     if (user.role === "franchise") {
//       const franchise = await Franchise.findOne({ owner: user._id });

//       // if (!franchise)
//       //   throw new ApiError(403, "Franchise profile not linked");
//       if (!user.isActive)
//   throw new ApiError(403, "Franchise account inactive");

//       // if (franchise.status !== "active")
//       //   throw new ApiError(403, "Franchise account inactive");

//       franchiseId = franchise._id;
//     }

//     // 🟢 DEALER
//     if (user.role === "dealer") {
//       const dealer = await Dealer.findOne({ owner: user._id });

//       if (!dealer)
//         throw new ApiError(403, "Dealer profile not linked");

//       if (dealer.status !== "active")
//         throw new ApiError(403, "Dealer account inactive");

//       dealerId = dealer._id;
//     }

//     // 🟢 ADMIN & USER → no extra check

//     // 3️⃣ Generate token
//     const token = user.getSignedJwtToken({
//       franchiseId,
//       dealerId,
//     });

//     // 4️⃣ Response
//     res.status(200).json({
//       success: true,
//       message: "Login successful",
//       token,
//       user: {
//         id: user._id,
//         fullName: user.fullName,
//         email: user.email,
//         role: user.role,
//       },
//       meta: {
//         franchiseId,
//         dealerId,
//       },
//     });

//   } catch (err) {
//     next(err);
//   }
// };


import mongoose from "mongoose";
import Franchise from "../Models/franchise.model.js";
import User from "../Models/user.model.js";
import Otp from "../Models/otp.model.js";
import { uploadFileToSpaces, deleteFileFromSpaces } from "../Services/s3Service.js";
import { ApiError } from "../Utils/apiError.js";
import { STATUS_CODES } from "../Utils/status.codes.messages.js";
import { 
  generateOtp, 
  hashOtp, 
  sendOtpOnWhatsApp, 
  verifyOtpHelper ,
  sendMessage
} from "../Utils/otpUtils.js";
import { City } from "../Models/lookupData.model.js";
const MESSAGES = {
  INVALID_CREDENTIALS: "Invalid email or password",
  LOGIN_SUCCESS: "Login successful",
  EMAIL_ALREADY_EXISTS: "Email already exists",
  REGISTRATION_SUCCESS: "User registered successfully",
};

// ================= 1. REGISTER (EXISTING) =================
export const registerUser = async (req, res, next) => {
  let imageUrl = null;
  try {
    const { fullName, email, phone, password, city } = req.body;

    if (!fullName || !email || !phone || !password || !city) {
      throw new ApiError(STATUS_CODES.BAD_REQUEST, "All required fields must be filled");
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      throw new ApiError(STATUS_CODES.CONFLICT, MESSAGES.EMAIL_ALREADY_EXISTS);
    }

    if (req.file) {
      imageUrl = await uploadFileToSpaces(req.file, "profile-images");
    }

    const user = await User.create({
      fullName,
      email: email.toLowerCase(),
      phone,
      password,
      city,
      profileImage: imageUrl
    });

    const token = user.getSignedJwtToken();

    res.status(STATUS_CODES.CREATED).json({
      success: true,
      message: MESSAGES.REGISTRATION_SUCCESS,
      token,
      user
    });
  } catch (err) {
    if (imageUrl) {
      await deleteFileFromSpaces(imageUrl);
    }
    next(err);
  }
};

// ================= 2. LOGIN (EXISTING) =================
export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new ApiError(STATUS_CODES.BAD_REQUEST, "Email and password are required");
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
    if (!user) {
      throw new ApiError(STATUS_CODES.UNAUTHORIZED, MESSAGES.INVALID_CREDENTIALS);
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw new ApiError(STATUS_CODES.UNAUTHORIZED, MESSAGES.INVALID_CREDENTIALS);
    }

    const token = user.getSignedJwtToken();

    res.status(STATUS_CODES.SUCCESS).json({
      success: true,
      message: MESSAGES.LOGIN_SUCCESS,
      token,
      user
    });
  } catch (err) {
    next(err);
  }
};

// ================= 3. COMMON LOGIN (EXISTING) =================
export const commonLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new ApiError(400, "Email and password required");
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
    if (!user) {
      throw new ApiError(401, "Invalid email or password");
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw new ApiError(401, "Invalid email or password");
    }

    let franchiseId = null;
    let dealerId = null;

    // if (user.role === "franchise") {
    //   const franchise = await Franchise.findOne({ owner: user._id });
    //   if (!user.isActive) throw new ApiError(403, "Franchise account inactive");
    //   franchiseId = franchise ? franchise._id : null;
    // }

        if (user.role === "franchise") {
      const franchise = await Franchise.findOne({ owner: user._id });

      // Suspended ho to "suspended" ka message, "inactive" se pehle check hoga
      if (franchise?.isSuspended) {
        throw new ApiError(403, "Your franchise account is suspended. Contact admin.");
      }

      if (!user.isActive) throw new ApiError(403, "Franchise account inactive");
      franchiseId = franchise ? franchise._id : null;
    }

    if (user.role === "dealer") {
      if (!user.isActive) throw new ApiError(403, "Dealer account inactive");
      dealerId = user._id;
    }

    const token = user.getSignedJwtToken({ franchiseId, dealerId });

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
      meta: { franchiseId, dealerId },
    });
  } catch (err) {
    next(err);
  }
};

// ================= 4. REGISTER VIA WHATSAPP OTP =================
// export const sendRegisterOtp = async (req, res, next) => {
//   let imageUrl = null;
//   try {
//     const { fullName, email, phone, password, city, role, referralCode } = req.body;

//     if (!fullName || !email || !phone || !password || !city) {
//       throw new ApiError(STATUS_CODES.BAD_REQUEST, "All required fields must be filled");
//     }

//     const cleanPhone = phone.replace(/\D/g, "");

//     const existingUser = await User.findOne({
//       $or: [{ email: email.toLowerCase() }, { phone: cleanPhone }]
//     });

//     if (existingUser) {
//       throw new ApiError(STATUS_CODES.CONFLICT, "Email or Phone number is already registered");
//     }

//     if (req.file) {
//       imageUrl = await uploadFileToSpaces(req.file, "profile-images");
//     }

//     const otp = generateOtp();
//     const hashedOtp = await hashOtp(otp);

//     await Otp.deleteMany({ phone: cleanPhone, purpose: "register" });

//     await Otp.create({
//       phone: cleanPhone,
//       otp: hashedOtp,
//       purpose: "register",
//       payload: {
//         fullName,
//         email: email.toLowerCase(),
//         phone: cleanPhone,
//         password,
//         city,
//         role: role || "user",
//         profileImage: imageUrl,
//         referralCode
//       }
//     });

//     // 🎯 Template: otp_verify
//     await sendOtpOnWhatsApp(cleanPhone, otp, "otp_verify");

//     res.status(STATUS_CODES.SUCCESS || 200).json({
//       success: true,
//       message: "OTP sent successfully to your WhatsApp number.",
//       otp: otp // For testing purposes; remove in production 
//     });
//   } catch (err) {
//     if (imageUrl) {
//       await deleteFileFromSpaces(imageUrl);
//     }
//     next(err);
//   }
// };

const isObjectId = (value) =>
  mongoose.Types.ObjectId.isValid(value) && /^[0-9a-fA-F]{24}$/.test(String(value));
export const sendRegisterOtp = async (req, res, next) => {
  let imageUrl = null;
  try {
    const { fullName, email, phone, password, city, role, referralCode } = req.body;

    if (!fullName || !email || !phone || !password || !city) {
      throw new ApiError(STATUS_CODES.BAD_REQUEST, "All required fields must be filled");
    }

    const cleanPhone = phone.replace(/\D/g, "");

    const existingUser = await User.findOne({
      $or: [{ email: email.toLowerCase() }, { phone: cleanPhone }],
    });

    if (existingUser) {
      throw new ApiError(STATUS_CODES.CONFLICT, "Email or Phone number is already registered");
    }

    // ===== CITY RESOLVE (naam ya _id dono chalega) =====
    let cityDoc;
    if (isObjectId(city)) {
      cityDoc = await City.findById(city).populate("state");
    } else {
      const escaped = String(city).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      cityDoc = await City.findOne({
        name: new RegExp(`^${escaped}$`, "i"),
      }).populate("state");
    }

    if (!cityDoc) {
      throw new ApiError(STATUS_CODES.BAD_REQUEST, `Invalid city: ${city}`);
    }

    // city se state aur country bhi mil jayenge
    const stateId = cityDoc.state?._id || null;
    const countryId = cityDoc.state?.country || null;
    // ===================================================

    if (req.file) {
      imageUrl = await uploadFileToSpaces(req.file, "profile-images");
    }

    const otp = generateOtp();
    const hashedOtp = await hashOtp(otp);

    await Otp.deleteMany({ phone: cleanPhone, purpose: "register" });

    await Otp.create({
      phone: cleanPhone,
      otp: hashedOtp,
      purpose: "register",
      payload: {
        fullName,
        email: email.toLowerCase(),
        phone: cleanPhone,
        password,
        city: cityDoc._id,      // ObjectId save hogi
        state: stateId,
        country: countryId,
        role: role || "user",
        profileImage: imageUrl,
        referralCode,
      },
    });

    await sendOtpOnWhatsApp(cleanPhone, otp, "otp_verify");

    res.status(STATUS_CODES.SUCCESS || 200).json({
      success: true,
      message: "OTP sent successfully to your WhatsApp number.",
      otp: otp, // production me hata dena
    });
  } catch (err) {
    if (imageUrl) {
      await deleteFileFromSpaces(imageUrl);
    }
    next(err);
  }
};






export const verifyRegisterOtp = async (req, res, next) => {
  try {
    const { phone, otp } = req.body;

    if (!phone || !otp) {
      throw new ApiError(STATUS_CODES.BAD_REQUEST, "Phone and OTP are required");
    }

    const cleanPhone = phone.replace(/\D/g, "");

    const { record } = await verifyOtpHelper({
      phone: cleanPhone,
      otp,
      purpose: "register"
    });

    const user = await User.create(record.payload);
    const token = user.getSignedJwtToken();

    res.status(STATUS_CODES.CREATED || 201).json({
      success: true,
      message: "Registration successful",
      token,
      user
    });
  } catch (err) {
    next(err);
  }
};

// ================= 5. LOGIN VIA WHATSAPP OTP =================
export const sendLoginOtp = async (req, res, next) => {
  try {
    const { phone } = req.body;

    if (!phone) {
      throw new ApiError(STATUS_CODES.BAD_REQUEST, "Phone number is required");
    }

    const cleanPhone = phone.replace(/\D/g, "");

    const user = await User.findOne({ phone: cleanPhone });
    if (!user) {
      throw new ApiError(STATUS_CODES.NOT_FOUND, "No account found with this phone number");
    }

    if (!user.isActive) {
      throw new ApiError(STATUS_CODES.FORBIDDEN, "Your account is deactivated");
    }

    const otp = generateOtp();
    const hashedOtp = await hashOtp(otp);

    await Otp.deleteMany({ phone: cleanPhone, purpose: "login" });

    await Otp.create({
      phone: cleanPhone,
      otp: hashedOtp,
      purpose: "login",
      payload: { userId: user._id }
    });

    // 🎯 Template: otp_verify
    await sendOtpOnWhatsApp(cleanPhone, otp, "otp_verify");

    res.status(STATUS_CODES.SUCCESS || 200).json({
      success: true,
      message: "Login OTP sent to your WhatsApp successfully.",
      otp: otp // For testing purposes; remove in production
    });
  } catch (err) {
    next(err);
  }
};

export const verifyLoginOtp = async (req, res, next) => {
  try {
    const { phone, otp } = req.body;

    if (!phone || !otp) {
      throw new ApiError(STATUS_CODES.BAD_REQUEST, "Phone and OTP are required");
    }

    const cleanPhone = phone.replace(/\D/g, "");

    const { record } = await verifyOtpHelper({
      phone: cleanPhone,
      otp,
      purpose: "login"
    });

    const user = await User.findById(record.payload.userId);
    if (!user) {
      throw new ApiError(STATUS_CODES.NOT_FOUND, "User not found");
    }

    let franchiseId = null;
    let dealerId = null;

    if (user.role === "franchise") {
      const franchise = await Franchise.findOne({ owner: user._id });
      franchiseId = franchise ? franchise._id : null;
    } else if (user.role === "dealer") {
      dealerId = user._id;
    }

    const token = user.getSignedJwtToken({ franchiseId, dealerId });

    res.status(STATUS_CODES.SUCCESS || 200).json({
      success: true,
      message: "Login successful",
      token,
      user,
      meta: { franchiseId, dealerId }
    });
  } catch (err) {
    next(err);
  }
};

// ================= 6. FORGOT PASSWORD VIA WHATSAPP OTP =================
export const sendForgotPasswordOtp = async (req, res, next) => {
  try {
    const { phone } = req.body;

    if (!phone) {
      throw new ApiError(STATUS_CODES.BAD_REQUEST, "Phone number is required");
    }

    const cleanPhone = phone.replace(/\D/g, "");
    const user = await User.findOne({ phone: cleanPhone });

    if (!user) {
      throw new ApiError(STATUS_CODES.NOT_FOUND, "No account found with this phone number");
    }

    const otp = generateOtp();
    const hashedOtp = await hashOtp(otp);

    await Otp.deleteMany({ phone: cleanPhone, purpose: "forgot_password" });

    await Otp.create({
      phone: cleanPhone,
      otp: hashedOtp,
      purpose: "forgot_password",
      payload: { userId: user._id }
    });

    // 🎯 Template: forget_password
  await sendOtpOnWhatsApp(cleanPhone, otp, "otp_verify");

    res.status(STATUS_CODES.SUCCESS || 200).json({
      success: true,
      message: "Password reset OTP sent to WhatsApp.",
        otp: otp 
    });
  } catch (err) {
    next(err);
  }
};

export const verifyForgotPasswordOtp = async (req, res, next) => {
  try {
    const { phone, otp } = req.body;

    if (!phone || !otp) {
      throw new ApiError(STATUS_CODES.BAD_REQUEST, "Phone and OTP are required");
    }

    const cleanPhone = phone.replace(/\D/g, "");

    const { resetToken } = await verifyOtpHelper({
      phone: cleanPhone,
      otp,
      purpose: "forgot_password"
    });

    res.status(STATUS_CODES.SUCCESS || 200).json({
      success: true,
      message: "OTP verified successfully. Use this resetToken to reset your password.",
      resetToken
    });
  } catch (err) {
    next(err);
  }
};



// ================= 7. RESET PASSWORD + WhatsApp API =================
// export const resetPassword = async (req, res, next) => {
//   try {
//     const { phone, resetToken, newPassword } = req.body;

//     if (!phone || !resetToken || !newPassword) {
//       throw new ApiError(STATUS_CODES.BAD_REQUEST, "Phone, resetToken, and newPassword are required");
//     }

//     const cleanPhone = phone.replace(/\D/g, "");

//     const record = await Otp.findOne({
//       phone: cleanPhone,
//       purpose: "forgot_password",
//       resetToken
//     });

//     if (!record) {
//       throw new ApiError(STATUS_CODES.BAD_REQUEST, "Reset session expired or invalid. Please request a new OTP.");
//     }

//     const user = await User.findOne({ phone: cleanPhone });
//     if (!user) {
//       throw new ApiError(STATUS_CODES.NOT_FOUND, "User not found");
//     }

//     user.password = newPassword;
//     await user.save();

//     await Otp.deleteOne({ _id: record._id });

//     res.status(STATUS_CODES.SUCCESS || 200).json({
//       success: true,
//       message: "Password has been reset successfully. Please login with your new password.",
//     });
//   } catch (err) {
//     next(err);
//   }
//  };


// ================= 7. RESET PASSWORD (WITHOUT WhatsApp API) =================

export const resetPassword = async (req, res, next) => {
  try {
    const { phone, resetToken, newPassword } = req.body;

    if (!phone || !resetToken || !newPassword) {
      throw new ApiError(STATUS_CODES.BAD_REQUEST, "Phone, resetToken, and newPassword are required");
    }

    const cleanPhone = phone.replace(/\D/g, "");

    const record = await Otp.findOne({
      phone: cleanPhone,
      purpose: "forgot_password",
      resetToken
    });

    if (!record) {
      throw new ApiError(STATUS_CODES.BAD_REQUEST, "Reset session expired or invalid. Please request a new OTP.");
    }

    const user = await User.findOne({ phone: cleanPhone });
    if (!user) {
      throw new ApiError(STATUS_CODES.NOT_FOUND, "User not found");
    }

    user.password = newPassword;
    await user.save();

    await Otp.deleteOne({ _id: record._id });

    // ===========================
    // WHATSAPP: "password_changed" (koi variable nahi)
    // Fail hone par bhi response nahi rukega
    // ===========================
    sendMessage(cleanPhone, "password_changed", {}, String(user._id))
      .catch((e) => console.error("password_changed WhatsApp error:", e.message));

    res.status(STATUS_CODES.SUCCESS || 200).json({
      success: true,
      message: "Password has been reset successfully. Please login with your new password.",
    });
  } catch (err) {
    next(err);
  }
};