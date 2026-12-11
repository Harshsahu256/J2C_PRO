
import Coupon from "../Models/coupon.model.js";
import User from "../Models/user.model.js";
import { ApiError } from "../Utils/apiError.js";
import notify from "../Utils/notify.js";
import { sendMessage } from "../Utils/otpUtils.js";
// ============================================================
// 1. ADMIN: CREATE & ASSIGN COUPON TO A DEALER
// ============================================================
export const createAndAssignCoupon = async (req, res, next) => {
  try {
    const { code, discountPercent, dealerId } = req.body;

    if (!code || !discountPercent || !dealerId) {
      throw new ApiError(400, "Code, discount percent, and dealer ID are required");
    }

    // Check if dealer exists and is actually a dealer
    const dealer = await User.findOne({ _id: dealerId, role: "dealer" });
    if (!dealer) {
      throw new ApiError(404, "Dealer not found");
    }

    // Check if coupon code already exists
    const existingCoupon = await Coupon.findOne({ code: code.toUpperCase() });
    if (existingCoupon) {
      throw new ApiError(409, "Coupon code already exists");
    }

    const coupon = await Coupon.create({
      code: code.toUpperCase(),
      discountPercent: Number(discountPercent),
      assignedTo: dealerId,
      status: "active",
      assignedDate: new Date(),
    });

    // 🔔 Dealer notification: admin ne coupon assign kiya
    await notify({
      role: "dealer",
      userId: dealer._id,
      title: "New Coupon Received",
      message: `Aapko ${coupon.discountPercent}% bonus ka coupon ${coupon.code} mila hai, wallet recharge par use karo`,
      type: "coupon",
      link: "/wallet",
    });


        // 📲 WHATSAPP: Dealer ko "coupon_assigned"
    // Aapko coupon {{1}} mila hai ({{2}}% bonus). Wallet recharge me use karein.
    try {
      if (dealer.phone) {
        sendMessage(
          dealer.phone,
          "coupon_assigned",
          {
            field_1: String(coupon.code),            // {{1}} coupon code
            field_2: String(coupon.discountPercent), // {{2}} percent (no % symbol)
          },
          String(dealer._id)
        ).catch((e) => console.error("coupon_assigned WhatsApp error:", e.message));
      } else {
        console.warn("coupon_assigned: dealer phone number not found");
      }
    } catch (e) {
      console.error("coupon_assigned WhatsApp preparation error:", e.message);
    }



    return res.status(201).json({
      success: true,
      message: `Coupon created and assigned to ${dealer.fullName} successfully`,
      data: coupon,
    });
  } catch (err) {
    next(err);
  }
};

// ============================================================
// 2. ADMIN: GET ALL COUPONS (With History & Status)
// ============================================================
export const getAllCouponsAdmin = async (req, res, next) => {
  try {
    const coupons = await Coupon.find()
      .populate("assignedTo", "fullName email phone")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: coupons.length,
      data: coupons,
    });
  } catch (err) {
    next(err);
  }
};

// ============================================================
// 3. ADMIN: DELETE / EXPIRE COUPON
// ============================================================
export const deleteCoupon = async (req, res, next) => {
  try {
    const { id } = req.params;
    const coupon = await Coupon.findById(id);

    if (!coupon) {
      throw new ApiError(404, "Coupon not found");
    }

    await coupon.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Coupon deleted successfully",
    });
  } catch (err) {
    next(err);
  }
};

// ============================================================
// 4. DEALER: VALIDATE / APPLY COUPON
// ============================================================
export const validateCoupon = async (req, res, next) => {
  try {
    const { code } = req.body;
    const dealerId = req.user.id;

    if (!code) {
      throw new ApiError(400, "Coupon code is required");
    }

    const coupon = await Coupon.findOne({ code: code.toUpperCase() });

    if (!coupon) {
      throw new ApiError(404, "Invalid coupon code");
    }

    // Check if coupon belongs to this dealer
    if (coupon.assignedTo.toString() !== dealerId.toString()) {
      throw new ApiError(403, "This coupon is not assigned to you");
    }

    // Check if already used
    if (coupon.status === "used") {
      throw new ApiError(400, "This coupon has already been used");
    }

    if (coupon.status === "expired") {
      throw new ApiError(400, "This coupon has expired");
    }

    return res.status(200).json({
      success: true,
      message: "Coupon applied successfully",
      discountPercent: coupon.discountPercent,
      couponId: coupon._id,
    });
  } catch (err) {
    next(err);
  }
};





// ============================================================
// 5. DEALER: GET MY AVAILABLE / ACTIVE COUPONS
// ============================================================
export const getMyCoupons = async (req, res, next) => {
  try {
    const dealerId = req.user.id;

    // सिर्फ वही कूपन लाओ जो इस डीलर को असाइन हैं और "active" हैं
    const coupons = await Coupon.find({
      assignedTo: dealerId,
      status: "active",
    }).select("code discountPercent status createdAt");

    return res.status(200).json({
      success: true,
      data: coupons,
    });
  } catch (err) {
    next(err);
  }
};