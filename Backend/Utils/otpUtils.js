
import bcrypt from "bcryptjs";
import crypto from "crypto";
import axios from "axios";
import Otp from "../Models/otp.model.js";
import MessageLog from "../Models/messageLog.model.js";
import { ApiError } from "./apiError.js";

// ================= 1. OTP GENERATOR & HASH =================
export const generateOtp = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const hashOtp = async (otp) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(otp, salt);
};

export const compareOtp = async (plainOtp, hashedOtp) => {
  return bcrypt.compare(plainOtp, hashedOtp);
};

// ================= 2. WHATSAPP LOGGING =================
export const logMessage = async (guestId, phone, templateName, status, response) => {
  try {
    if (MessageLog) {
      await MessageLog.create({
        guestId,
        phone,
        templateName,
        status,
        response,
      });
    }
  } catch (err) {
    console.error("Error logging WhatsApp message:", err.message);
  }
};

// ================= 3. SEND MESSAGE FUNCTION =================
export const sendMessage = async (to, templateName, components = {}, guestId = null) => {
  const API_ENDPOINT = process.env.WACHATSENDER_API_ENDPOINT;
  const API_TOKEN = process.env.WACHATSENDER_API_TOKEN;

  if (!API_ENDPOINT || !API_TOKEN) {
    console.warn("⚠️ WhatsApp API credentials missing in .env");
    return { success: false, message: "WhatsApp API credentials missing" };
  }

  // Country Code Fix (91 format)
  const cleanPhone = String(to).replace(/\D/g, "");
  const formattedPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;

  const data = {
    token: API_TOKEN,
    phone_number: formattedPhone,
    template_name: templateName, // ✅ fixed: ab hardcoded nahi hai
    template_language: "en",
    ...components,
  };

  console.log(`\n🚀 Sending WhatsApp (${templateName}) to: ${formattedPhone}`);
  console.log(`📦 Payload Data:`, components);

  try {
    const response = await axios.post(API_ENDPOINT, data, {
      headers: { "Content-Type": "application/json" },
    });

    console.log("✅ WaChatSender Response:", JSON.stringify(response.data, null, 2));

    const isSuccess =
      response.data &&
      (response.data.result === "success" ||
        response.data.status === "success" ||
        response.data.status === true);

    if (isSuccess) {
      await logMessage(guestId, formattedPhone, templateName, "success", JSON.stringify(response.data));
      return { success: true, data: response.data };
    }

    await logMessage(guestId, formattedPhone, templateName, "failure", JSON.stringify(response.data));
    return {
      success: false,
      error: response.data?.message || "WhatsApp provider ne message reject kar diya",
      data: response.data,
    };
  } catch (error) {
    const errData = error?.response?.data;
    console.error("❌ WaChatSender Error:", errData || error.message);
    await logMessage(
      guestId,
      formattedPhone,
      templateName,
      "failure",
      JSON.stringify(errData || error.message)
    );
    return {
      success: false,
      error: errData?.message || error.message,
      data: errData,
    };
  }
};

// ================= 4. SEND OTP VIA WHATSAPP =================
export const sendOtpOnWhatsApp = async (phone, otp, templateName = "otp_verify") => {
  const cleanOtp = String(otp);

  console.log(`\n========================================`);
  console.log(`📱 Target Phone: ${phone}`);
  console.log(`📄 Template Name: ${templateName}`);
  console.log(`🔑 OTP (field_1 & button_0): 👉 ${cleanOtp} 👈`);
  console.log(`========================================\n`);

  // field_1 = Body ka OTP
  // button_0 = Copy Code Button ka OTP
  const components = {
    field_1: cleanOtp,
    button_0: cleanOtp,
  };

  const result = await sendMessage(phone, templateName, components, phone);

  // ✅ Ab failure par throw hoga, controller ka catch chalega
  // if (!result.success) {
  //   throw new ApiError(
  //     502,
  //     `WhatsApp OTP send nahi ho paya: ${result.error || result.message || "Unknown error"}`
  //   );
  // }
if (!result.success) {
  throw new ApiError(
    502,
    "Unable to send OTP. Please try again in a few minutes."
  );
}
  return result;
};

// ================= 5. VERIFY OTP HELPER =================
export const verifyOtpHelper = async ({ phone, otp, purpose }) => {
  const cleanPhone = phone.replace(/\D/g, "");

  const record = await Otp.findOne({
    phone: cleanPhone,
    purpose,
  }).sort({ createdAt: -1 });

  if (!record) {
    throw new ApiError(400, "OTP expired or not found. Please request a new OTP.");
  }

  // Max 5 attempts
  if (record.attempts >= 5) {
    await Otp.deleteOne({ _id: record._id });
    throw new ApiError(400, "Too many incorrect attempts. Please request a new OTP.");
  }

  const isMatch = await compareOtp(String(otp), record.otp);

  if (!isMatch) {
    record.attempts += 1;
    await record.save();
    throw new ApiError(400, "Invalid OTP. Please try again.");
  }

  // Forgot password flow
  if (purpose === "forgot_password") {
    const resetToken = crypto.randomBytes(32).toString("hex");
    record.resetToken = resetToken;
    record.attempts = 0;
    await record.save();
    return { record, resetToken };
  }

  // Register & Login flow ke liye OTP delete
  await Otp.deleteOne({ _id: record._id });
  return { record };
};