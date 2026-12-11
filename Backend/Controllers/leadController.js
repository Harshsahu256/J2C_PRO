// // ============================================================
// // TESTING FOR NOTIFCAION 2nd
// // ============================================================
import { sendMessage } from "../Utils/otpUtils.js";
import Lead from "../Models/lead.model.js";
import notify from "../Utils/notify.js";
import User from "../Models/user.model.js";
import WalletTransaction from "../Models/walletTransaction.model.js";
import { ApiError } from "../Utils/apiError.js";
import mongoose from "mongoose";
import XLSX from "xlsx";
import { uploadFileToSpaces, deleteFileFromSpaces } from "../Services/s3Service.js";
import Franchise from "../Models/franchise.model.js";




// WhatsApp: assigned franchises ke owners ko "fr_lead_assigned"
const notifyAssignedFranchises = async (franchiseIds, title, city) => {
  try {
    const ids = (Array.isArray(franchiseIds) ? franchiseIds : [franchiseIds])
      .filter((id) => id && mongoose.Types.ObjectId.isValid(id));
    if (!ids.length) return;

    const franchises = await Franchise.find({ _id: { $in: ids } }).select("owner").lean();
    const ownerIds = franchises.map((f) => f.owner).filter(Boolean);
    const owners = await User.find({ _id: { $in: ownerIds } }).select("phone").lean();

    const cleanTitle = String(title || "Lead").replace(/\s+/g, " ").trim();

    for (const o of owners) {
      if (!o.phone) continue;
      sendMessage(
        o.phone,
        "fr_lead_assigned",
        { field_1: cleanTitle, field_2: String(city || "N/A") },
        String(o._id)
      ).catch((e) => console.error("fr_lead_assigned WhatsApp error:", e.message));
      await new Promise((r) => setTimeout(r, 300)); // thoda gap
    }
  } catch (e) {
    console.error("fr_lead_assigned preparation error:", e.message);
  }
};
// In-memory deal status store — extend with separate model if needed
// We store dealer-specific lead metadata in a simple sub-document approach
// using the existing purchasedBy array + a separate DealStatus collection trick

// Since no separate Purchase/DealStatus model exists, we use a lightweight
// inline approach: store status/notes in a Map within Lead or a new model.
// NOTE: Models nahi badlenge — isliye ek naya DealStatus model banate hain (minimal).

/*
  ============================================================
  DealerLeadMeta Model (Inline — no changes to existing models)
  
  Agar aap ise use karna chahte hain toh ek naya file banayein:
  Models/dealerLeadMeta.model.js

  import mongoose from "mongoose";
  const dealerLeadMetaSchema = new mongoose.Schema({
    dealer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    lead:   { type: mongoose.Schema.Types.ObjectId, ref: "Lead", required: true },
    dealStatus: {
      type: String,
      enum: ["New", "Contacted", "Not Interested", "Deal Closed"],
      default: "New",
    },
    notes: { type: String, default: "" },
    callLogs: [{ calledAt: Date, note: String }],
  }, { timestamps: true });
  dealerLeadMetaSchema.index({ dealer: 1, lead: 1 }, { unique: true });
  export default mongoose.model("DealerLeadMeta", dealerLeadMetaSchema);
  ============================================================
*/

// Dynamic import — works even if model file doesn't exist yet
let DealerLeadMeta;
try {
  DealerLeadMeta = mongoose.model("DealerLeadMeta");
} catch {
  const dealerLeadMetaSchema = new mongoose.Schema(
    {
      dealer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
      lead: { type: mongoose.Schema.Types.ObjectId, ref: "Lead", required: true },
      dealStatus: {
        type: String,
        enum: ["New", "Contacted", "Not Interested", "Deal Closed"],
        default: "New",
      },
      notes: { type: String, default: "" },
      rating: { type: Number, min: 1, max: 5, default: null },
      ratingComment: { type: String, default: "" },
      callLogs: [{ calledAt: { type: Date, default: Date.now }, note: String }],
    },
    { timestamps: true }
  );
  dealerLeadMetaSchema.index({ dealer: 1, lead: 1 }, { unique: true });
  DealerLeadMeta = mongoose.model("DealerLeadMeta", dealerLeadMetaSchema);
}

// ============================================================
// HELPER: Check if dealer has purchased this lead
// ============================================================
const hasPurchased = (lead, dealerId) => {
  return lead.purchasedBy.some(
    (p) => p.dealerId.toString() === dealerId.toString()
  );
};

// ============================================================
// 1. GET AVAILABLE LEADS (with filters + pagination)
// ============================================================
export const getAvailableLeads = async (req, res, next) => {
  try {
    const dealerId = new mongoose.Types.ObjectId(req.user.id);

    const {
      city,
      fuelType,
      interestedBrand,
      interestedModel,
      budgetMin,
      budgetMax,
      leadPriceMin,
      leadPriceMax,
      search,
      sortBy = "newest",
      page = 1,
      limit = 20,
    } = req.query;

    // Build filter
    const filter = {
      isActive: true,
      status: "available",
      // Already purchased leads ko hide karo
      "purchasedBy.dealerId": { $ne: dealerId },
    };

    if (city) filter.city = { $regex: city, $options: "i" };
    if (fuelType) filter.fuelType = fuelType;
    if (interestedBrand) filter.interestedBrand = { $regex: interestedBrand, $options: "i" };
    if (interestedModel) filter.interestedModel = { $regex: interestedModel, $options: "i" };

    if (budgetMin || budgetMax) {
      filter.budgetMin = {};
      if (budgetMin) filter.budgetMin.$gte = Number(budgetMin);
      if (budgetMax) filter.budgetMax = { $lte: Number(budgetMax) };
    }

    if (leadPriceMin || leadPriceMax) {
      filter.price = {};
      if (leadPriceMin) filter.price.$gte = Number(leadPriceMin);
      if (leadPriceMax) filter.price.$lte = Number(leadPriceMax);
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { name: { $regex: search, $options: "i" } },
        { city: { $regex: search, $options: "i" } },
      ];
    }

    // Sort
    const sortOptions = {
      newest: { createdAt: -1 },
      priceAsc: { price: 1 },
      priceDesc: { price: -1 },
    };
    const sort = sortOptions[sortBy] || sortOptions.newest;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [leads, total] = await Promise.all([
      Lead.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(parseInt(limit))
        // Mask sensitive data for preview
        .select("-phone -email -purchasedBy")
        .lean(),
      Lead.countDocuments(filter),
    ]);

    // Add purchasedCount without exposing who bought
    const leadsWithMeta = leads.map((l) => ({
      ...l,
      phone: undefined,
      email: undefined,
    }));

    return res.status(200).json({
      success: true,
      data: {
        leads: leadsWithMeta,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(total / parseInt(limit)),
        },
      },
    });
  } catch (err) {
    next(err);
  }
};

// ============================================================
// 2. GET LEAD PREVIEW (masked — pre purchase)
// ============================================================
export const getLeadPreview = async (req, res, next) => {
  try {
    const dealerId = req.user.id;

    const lead = await Lead.findOne({
      _id: req.params.id,
      isActive: true,
    }).lean();

    if (!lead) throw new ApiError(404, "Lead not found");

    // If already purchased — return full
    if (hasPurchased(lead, dealerId)) {
      const { purchasedBy, ...rest } = lead;
      return res.status(200).json({ success: true, purchased: true, data: rest });
    }

    // Mask contact info
    const preview = {
      _id: lead._id,
      title: lead.title,
      city: lead.city,
      fuelType: lead.fuelType,
      interestedBrand: lead.interestedBrand,
      interestedModel: lead.interestedModel,
      budgetMin: lead.budgetMin,
      budgetMax: lead.budgetMax,
      requirements: lead.requirements,
      price: lead.price,
      status: lead.status,
      maxPurchasers: lead.maxPurchasers,
      purchasedCount: lead.purchasedBy?.length || 0,
      createdAt: lead.createdAt,
      // Masked
      name: lead.name ? lead.name[0] + "****" : "****",
      phone: "XXXXXXXXXX",
      email: lead.email ? "****@****.com" : null,
    };

    return res.status(200).json({ success: true, purchased: false, data: preview });
  } catch (err) {
    next(err);
  }
};

// ============================================================
// 3. PURCHASE LEAD
// ============================================================
export const purchaseLead = async (req, res, next) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const dealerId = req.user.id;

    const lead = await Lead.findById(req.params.id).session(session);
    if (!lead || !lead.isActive) throw new ApiError(404, "Lead not found");

    // Already purchased?
    if (hasPurchased(lead, dealerId)) {
      throw new ApiError(409, "You have already purchased this lead");
    }

    // Sold out?
    if (lead.status === "sold_out") {
      throw new ApiError(410, "This lead is no longer available");
    }

    const dealer = await User.findById(dealerId).session(session);
    if (!dealer) throw new ApiError(404, "Dealer not found");

    // Wallet check
    if (dealer.walletBalance < lead.price) {
      throw new ApiError(400, `Insufficient wallet balance. Required: ₹${lead.price}, Available: ₹${dealer.walletBalance}`);
    }

    // Deduct wallet
    dealer.walletBalance -= lead.price;
    await dealer.save({ session });

    // Add to purchasedBy
    lead.purchasedBy.push({ dealerId, purchaseDate: new Date() });

    // Mark sold_out if max purchasers reached
    if (lead.purchasedBy.length >= lead.maxPurchasers) {
      lead.status = "sold_out";
    }
    await lead.save({ session });

    // Wallet transaction
    const transaction = await WalletTransaction.create(
      [
        {
          dealer: dealerId,
          amount: lead.price,
          type: "debit",
          reason: "lead_purchase",
          description: `Lead Purchase: ${lead.title}`,
          transactionId: `LEAD-${lead._id}-${Date.now()}`,
          balanceAfter: dealer.walletBalance,
        },
      ],
      { session }
    );

    // Create DealerLeadMeta entry
    await DealerLeadMeta.create(
      [{ dealer: dealerId, lead: lead._id, dealStatus: "New" }],
      { session }
    );

    await session.commitTransaction();

  // WHATSAPP: Notify the dealer with "lead_purchased"
    // Lead "{{1}}" ₹{{2}} me kharidi. Balance: ₹{{3}}
    try {
      if (dealer.phone) {
        sendMessage(
          dealer.phone,
          "lead_purchased",
          {
            field_1: String(lead.title || "Lead").replace(/\s+/g, " ").trim(),
            field_2: String(Number(lead.price)),
            field_3: String(dealer.walletBalance),
          },
          String(dealer._id)
        ).catch((e) => console.error("lead_purchased WhatsApp error:", e.message));
      } else {
        console.warn("lead_purchased: dealer phone number not found");
      }
    } catch (e) {
      console.error("lead_purchased WhatsApp preparation error:", e.message);
    }



    // Return full lead details
    const fullLead = lead.toObject();

    return res.status(200).json({
      success: true,
      message: "Lead purchased successfully",
      data: {
        lead: fullLead,
        newWalletBalance: dealer.walletBalance,
        transactionId: transaction[0].transactionId,
      },
    });
  } catch (err) {
    await session.abortTransaction();
    next(err);
  } finally {
    session.endSession();
  }
};

// ============================================================
// 4. LEADS FILTER META (dropdowns ke liye)
// ============================================================
export const getLeadsFilterMeta = async (req, res, next) => {
  try {
    const [cities, brands, fuelTypes] = await Promise.all([
      Lead.distinct("city", { isActive: true }),
      Lead.distinct("interestedBrand", { isActive: true }),
      Lead.distinct("fuelType", { isActive: true }),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        cities: cities.filter(Boolean),
        brands: brands.filter(Boolean),
        fuelTypes: fuelTypes.filter(Boolean),
      },
    });
  } catch (err) {
    next(err);
  }
};

// ============================================================
// 5. MY PURCHASED LEADS LIST
// ============================================================
// export const getMyPurchasedLeads = async (req, res, next) => {
//   try {
//     const dealerId = new mongoose.Types.ObjectId(req.user.id);

//     const {
//       dealStatus,
//       search,
//       page = 1,
//       limit = 20,
//     } = req.query;

//     // Meta filter (dealStatus)
//     const metaFilter = { dealer: dealerId };
//     if (dealStatus) metaFilter.dealStatus = dealStatus;
//     if (search) {
//       // We'll filter after lead populate
//     }

//     const skip = (parseInt(page) - 1) * parseInt(limit);

//     // Get all meta entries for this dealer
//     let metaQuery = DealerLeadMeta.find(metaFilter)
//       .populate({
//         path: "lead",
//         match: search
//           ? {
//               $or: [
//                 { title: { $regex: search, $options: "i" } },
//                 { city: { $regex: search, $options: "i" } },
//               ],
//             }
//           : {},
//         select: "title name phone email city fuelType interestedBrand interestedModel budgetMin budgetMax price createdAt",
//       })
//       .sort({ createdAt: -1 });

//     const allMeta = await metaQuery.lean();

//     // Filter out null leads (search filter)
//     const filtered = allMeta.filter((m) => m.lead !== null);

//     const total = filtered.length;
//     const paginated = filtered.slice(skip, skip + parseInt(limit));

//     return res.status(200).json({
//       success: true,
//       data: {
//         leads: paginated,
//         pagination: {
//           total,
//           page: parseInt(page),
//           limit: parseInt(limit),
//           totalPages: Math.ceil(total / parseInt(limit)),
//         },
//       },
//     });
//   } catch (err) {
//     next(err);
//   }
// };
// ============================================================
// 5. MY PURCHASED LEADS LIST (WITH LEADTYPE & INSPECTION PDF)
// ============================================================
export const getMyPurchasedLeads = async (req, res, next) => {
  try {
    const dealerId = new mongoose.Types.ObjectId(req.user.id);
    const { dealStatus, search, page = 1, limit = 20 } = req.query;

    const metaFilter = { dealer: dealerId };
    if (dealStatus && dealStatus !== "all") metaFilter.dealStatus = dealStatus;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    let metaQuery = DealerLeadMeta.find(metaFilter)
      .populate({
        path: "lead",
        match: search
          ? {
              $or: [
                { title: { $regex: search, $options: "i" } },
                { city: { $regex: search, $options: "i" } },
              ],
            }
          : {},
        // 🔥 YAHAN AAPKE SCHEMA KE SAARE DISPUTE FIELDS SELECT KIYE GAYE HAIN:
        select: "title name phone email city fuelType interestedBrand interestedModel budgetMin budgetMax price createdAt leadType inspectionPdf carDetails isRefundRequested refundReason refundStatus refundAmount adminRemark refundedAt ratings",
      })
      .sort({ createdAt: -1 });

    const allMeta = await metaQuery.lean();
    const filtered = allMeta.filter((m) => m.lead !== null);

    const total = filtered.length;
    const paginated = filtered.slice(skip, skip + parseInt(limit));

    return res.status(200).json({
      success: true,
      data: {
        leads: paginated, // Har lead ke andar ab refundStatus aur adminRemark milega!
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(total / parseInt(limit)),
        },
      },
    });
  } catch (err) {
    next(err);
  }
};



// ============================================================
// 6. MY LEAD DETAIL (full contact info)
// ============================================================
export const getMyLeadDetail = async (req, res, next) => {
  try {
    const dealerId = req.user.id;

    const lead = await Lead.findById(req.params.id).lean();
    if (!lead) throw new ApiError(404, "Lead not found");

    if (!hasPurchased(lead, dealerId)) {
      throw new ApiError(403, "You have not purchased this lead");
    }

    // Get meta (dealStatus, notes, etc.)
    const meta = await DealerLeadMeta.findOne({
      dealer: dealerId,
      lead: req.params.id,
    }).lean();

    return res.status(200).json({
      success: true,
      data: {
        lead,
        meta: meta || { dealStatus: "New", notes: "", callLogs: [] },
      },
    });
  } catch (err) {
    next(err);
  }
};

// ============================================================
// 7. UPDATE DEAL STATUS
// ============================================================
export const updateLeadDealStatus = async (req, res, next) => {
  try {
    const { dealStatus } = req.body;
    const validStatuses = ["New", "Contacted", "Not Interested", "Deal Closed"];

    if (!dealStatus || !validStatuses.includes(dealStatus)) {
      throw new ApiError(400, `Valid statuses: ${validStatuses.join(", ")}`);
    }

    // Verify purchase
    const lead = await Lead.findById(req.params.id).select("purchasedBy").lean();
    if (!lead) throw new ApiError(404, "Lead not found");
    if (!hasPurchased(lead, req.user.id)) {
      throw new ApiError(403, "You have not purchased this lead");
    }

    const meta = await DealerLeadMeta.findOneAndUpdate(
      { dealer: req.user.id, lead: req.params.id },
      { dealStatus },
      { new: true, upsert: true }
    );

    return res.status(200).json({
      success: true,
      message: "Deal status updated",
      data: meta,
    });
  } catch (err) {
    next(err);
  }
};

// ============================================================
// 8. UPDATE NOTES
// ============================================================
export const updateLeadNotes = async (req, res, next) => {
  try {
    const { notes } = req.body;

    const lead = await Lead.findById(req.params.id).select("purchasedBy").lean();
    if (!lead) throw new ApiError(404, "Lead not found");
    if (!hasPurchased(lead, req.user.id)) {
      throw new ApiError(403, "You have not purchased this lead");
    }

    const meta = await DealerLeadMeta.findOneAndUpdate(
      { dealer: req.user.id, lead: req.params.id },
      { notes },
      { new: true, upsert: true }
    );

    return res.status(200).json({
      success: true,
      message: "Notes saved",
      data: meta,
    });
  } catch (err) {
    next(err);
  }
};


// ============================================================
// 1. DEALER: RATE LEAD & REQUEST REFUND (SAVES TO LEAD ROOT)
// ============================================================
export const rateLeadByDealer = async (req, res, next) => {
  try {
    const { rating, comment, requestRefund = false, refundReason = null } = req.body;
    const dealerId = req.user.id;
    const leadId = req.params.id;

    if (!rating || rating < 1 || rating > 5) {
      throw new ApiError(400, "Rating must be between 1 and 5");
    }

    const lead = await Lead.findById(leadId);
    if (!lead) throw new ApiError(404, "Lead not found");

    // 🔒 1. HARD CHECK: Agar pehle se approved ho chuki hai, toh roko
    if (lead.refundStatus === "approved") {
      throw new ApiError(400, "Yeh lead pehle hi refund ho chuki hai!");
    }

    // 2. Rating array update/push karein
    const existingR = lead.ratings.find(r => r.dealerId.toString() === dealerId.toString());
    if (existingR) {
      existingR.rating = rating;
      existingR.comment = comment || "";
    } else {
      lead.ratings.push({ dealerId, rating, comment: comment || "" });
    }

    // 3. 🔥 AAPKE SCHEMA KE ROOT FIELDS UPDATE (Guaranteed Save in MongoDB)
    if (requestRefund) {
      lead.isRefundRequested = true;
      lead.refundReason = refundReason || "Other";
      lead.refundStatus = "pending"; // 👈 Dealer ka status pending ho gaya
      lead.refundAmount = Number(lead.price || 0);
      lead.adminRemark = ""; // Reset old reply if re-filing
    }

    // DealerLeadMeta ko bhi sync kar dein
    try {
      await DealerLeadMeta.findOneAndUpdate(
        { dealer: dealerId, lead: leadId },
        { rating, ratingComment: comment || "" },
        { upsert: true }
      );
    } catch (e) {}

    await lead.save();

    // 🔔 Admin notification: refund request
    if (requestRefund) {
      const dealerUser = await User.findById(dealerId).select("fullName");
      await notify({
        role: "admin",
        title: "Refund Request",
        message: `${dealerUser?.fullName || "Dealer"} ne ₹${lead.refundAmount} ke refund ki request ki. Reason: ${lead.refundReason}`,
        type: "refund",
        link: "/admin/LeadFeedback",
      });
    }

        if (requestRefund) {
      const dealerUser = await User.findById(dealerId).select("fullName phone");
      await notify({
        role: "admin",
        title: "Refund Request",
        message: `${dealerUser?.fullName || "Dealer"} ne ₹${lead.refundAmount} ke refund ki request ki. Reason: ${lead.refundReason}`,
        type: "refund",
        link: "/admin/LeadFeedback",
      });

      // WHATSAPP 1: Dealer ko "dispute_received"
      try {
        if (dealerUser?.phone) {
          sendMessage(
            dealerUser.phone,
            "dispute_received",
            { field_1: String(lead.title || "Lead").replace(/\s+/g, " ").trim() },
            String(dealerId)
          ).catch((e) => console.error("dispute_received WhatsApp error:", e.message));
        } else {
          console.warn("dispute_received: dealer phone number not found");
        }
      } catch (e) {
        console.error("dispute_received WhatsApp preparation error:", e.message);
      }

      // WHATSAPP 2: Admin ko "admin_dispute"
      try {
        const adminPhone = process.env.ADMIN_WHATSAPP_NUMBER;
        if (adminPhone) {
          const cleanReason = String(lead.refundReason || "Other")
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, 100);

          sendMessage(
            adminPhone,
            "admin_dispute",
            {
              field_1: dealerUser?.fullName || "Dealer",
              field_2: String(lead.title || "Lead").replace(/\s+/g, " ").trim(),
              field_3: cleanReason,
            },
            String(dealerId)
          ).catch((e) => console.error("admin_dispute WhatsApp error:", e.message));
        } else {
          console.warn("admin_dispute: ADMIN_WHATSAPP_NUMBER missing in .env");
        }
      } catch (e) {
        console.error("admin_dispute WhatsApp preparation error:", e.message);
      }
    }

    return res.status(200).json({
      success: true,
      message: requestRefund
        ? "Dispute claim submitted successfully! Admin will review and respond."
        : "Rating and feedback submitted successfully.",
      data: lead,
    });
  } catch (err) {
    next(err);
  }
};
// ============================================================
// 10. LOG CALL ATTEMPT
// ============================================================
export const logCallAttempt = async (req, res, next) => {
  try {
    const { note = "" } = req.body;

    const lead = await Lead.findById(req.params.id).select("purchasedBy").lean();
    if (!lead) throw new ApiError(404, "Lead not found");
    if (!hasPurchased(lead, req.user.id)) {
      throw new ApiError(403, "You have not purchased this lead");
    }

    const meta = await DealerLeadMeta.findOneAndUpdate(
      { dealer: req.user.id, lead: req.params.id },
      {
        $push: { callLogs: { calledAt: new Date(), note } },
        // Auto-update dealStatus to Contacted if still New
        $set: {},
      },
      { new: true, upsert: true }
    );

    // If status is still New, move to Contacted
    if (meta.dealStatus === "New") {
      meta.dealStatus = "Contacted";
      await meta.save();
    }

    return res.status(200).json({
      success: true,
      message: "Call logged",
      data: meta,
    });
  } catch (err) {
    next(err);
  }
};

export const adminDeleteLead = async (req, res, next) => {
  try {
 
    const { leadId } = req.params;
 
    const deleted = await Lead.findByIdAndDelete(leadId);
 
    if (!deleted) {
      throw new ApiError(404, "Lead not found");
    }
 
    res.status(200).json({
      success: true,
      message: "Lead deleted"
    });
 
  } catch (err) {
    next(err);
  }
};



export const adminUpdateLead = async (req, res, next) => {
  try {
    const { leadId } = req.params;
 
    // Frontend se 'franchiseIds' aur 'cityName' aa raha hai
    const { franchiseIds, cityName, ...otherData } = req.body;
 
    // Data ko schema ke hisaab se map karein
    const updatePayload = {
      ...otherData,
      assignedFranchises: franchiseIds, // Array update
      city: cityName,                   // Schema mein 'city' field hai
      // Numeric fields ko number mein convert karna safe rehta hai
      price: Number(req.body.price),
      budgetMin: Number(req.body.budgetMin),
      budgetMax: Number(req.body.budgetMax),
      maxPurchasers: Number(req.body.maxPurchasers)
    };
 
    const updatedLead = await Lead.findByIdAndUpdate(
      leadId,
      updatePayload,
      { new: true } // naya data return karega
    ).populate({
      path: "assignedFranchises",
      select: "franchiseName managedCities",
      populate: { path: "managedCities", select: "name" }
    });
 
    if (!updatedLead) {
      return res.status(404).json({ success: false, message: "Lead not found" });
    }
 
    res.status(200).json({
      success: true,
      message: "Lead updated successfully",
      data: updatedLead
    });
 
  } catch (err) {
    console.error("Update Lead Error:", err);
    next(err);
  }
};

// export const createManualLead = async (req, res, next) => {
//   try {
//     const {
//       title,
//       name,
//       phone,
//       email,
//       cityName,
//       budgetMin,
//       budgetMax,
//       interestedBrand,
//       interestedModel,
//       fuelType,
//       requirements,
//       price,
//       maxPurchasers,
//       franchiseIds // <--- PEHLI GALTI: Yahan 'franchiseIds' hona chahiye (Kyuki frontend yahi bhej raha hai)
//     } = req.body;
 
 
//     // Admin Check
//     if (req.user.role !== 'admin') {
//       throw new ApiError(403, "Only Admin can access this route");
//     }
 
//     const lead = await Lead.create({
//       title,
//       name,
//       phone,
//       email,
//       city: cityName,
//       budgetMin: Number(budgetMin),
//       budgetMax: Number(budgetMax),
//       interestedBrand,
//       interestedModel,
//       fuelType,
//       requirements,
//       price: Number(price),
//       maxPurchasers: Number(maxPurchasers || 2),
 
//       uploadedBy: req.user.userId,
     
//       // DOOSRI GALTI: Yahan 'franchiseIds' (jo upar destructure kiya) assign hoga
//       assignedFranchises: franchiseIds,
     
//     });
 
//     res.status(201).json({
//       success: true,
//       message: "Lead created and assigned successfully",
//       data: lead
//     });
 
//   } catch (err) {
//     next(err);
//   }
// };

export const createManualLead = async (req, res, next) => {
  let pdfUrl = null;
  try {
    const {
      title,
      name,
      phone,
      email,
      cityName,
      budgetMin,
      budgetMax,
      interestedBrand,
      interestedModel,
      fuelType,
      requirements,
      price,
      maxPurchasers,
      franchiseIds,
      leadType,           // "Buy" ya "Sell"
      inspectionPdfUrl,   // 🔥 System Dropdown se aane wala URL
      carDetails          // JSON string ya object
    } = req.body;

    // Admin Check
    if (req.user.role !== 'admin') {
      throw new ApiError(403, "Only Admin can access this route");
    }

    // 1. Agar Admin ne naye se PDF file upload ki hai (Manual Upload)
    if (req.file) {
      pdfUrl = await uploadFileToSpaces(req.file, "inspection-reports");
    } 
    // 2. Agar Admin ne dropdown se system ki inspected car select ki hai
    else if (inspectionPdfUrl) {
      pdfUrl = inspectionPdfUrl;
    }

    // Parse carDetails if sent as string from form-data
    let parsedCarDetails = {};
    if (carDetails) {
      try {
        parsedCarDetails = typeof carDetails === "string" ? JSON.parse(carDetails) : carDetails;
      } catch (e) {
        parsedCarDetails = {};
      }
    }

    const lead = await Lead.create({
      title: title || (leadType === "Sell" ? `Sell Lead: ${parsedCarDetails.brand || "Car"}` : `${name} Lead`),
      name,
      phone,
      email,
      city: cityName,
      budgetMin: Number(budgetMin || 0),
      budgetMax: Number(budgetMax || 0),
      interestedBrand,
      interestedModel,
      fuelType,
      requirements,
      price: Number(price || 0),
      maxPurchasers: Number(maxPurchasers || 2),
      uploadedBy: req.user.userId,
      assignedFranchises: franchiseIds ? JSON.parse(franchiseIds) : [],
      leadType: leadType || "Buy",
      inspectionPdf: pdfUrl, // 🔥 Ab yeh null nahi hoga, chahe file upload ho ya dropdown select ho!
      carDetails: parsedCarDetails,
    });

    // 🔔 Dealer notification: nayi lead (sabhi active dealers ko)
    await notify({
      role: "dealer",
      title: "New Lead Available",
      message: `${lead.title}${lead.city ? ` · ${lead.city}` : ""} · ₹${lead.price}`,
      type: "lead",
      link: "/buy-leads",
    });

  notifyAssignedFranchises(lead.assignedFranchises, lead.title, lead.city);

    res.status(201).json({
      success: true,
      message: "Lead created and assigned successfully",
      data: lead
    });

  } catch (err) {
    // Sirf tab delete karo agar nayi file upload hui thi
    if (req.file && pdfUrl) {
      await deleteFileFromSpaces(pdfUrl).catch(e => console.error("Rollback failed:", e));
    }
    next(err);
  }
};




export const getFranchiseLeads = async (req, res, next) => {
  try {
    const { role, franchiseId } = req.user;
 
    let query = {};
 
    // Logic: Agar Admin nahi hai, toh check karo ki franchise ne upload ki ho
    // YA usse assign ki gayi ho (array ke andar check karega)
    if (role !== 'admin') {
      if (!franchiseId) {
        return res.status(403).json({ success: false, message: "Franchise ID missing in token" });
      }
      query = {
        $or: [
          { uploadedBy: franchiseId },
          { assignedFranchises: { $in: [franchiseId] } } // $in array ke liye use hota hai
        ]
      };
    }
 
    // Populate Logic
    const leads = await Lead.find(query)
      // Sirf assignedFranchises (plural) ko populate karein kyunki schema ab array hai
      .populate({
        path: "assignedFranchises",
        select: "franchiseName managedCities",
        populate: {
            path: "managedCities",
            select: "name"
        }
      })
      .populate("purchasedBy.dealerId", "name phone") // Kis dealer ne khareedi
      .sort({ createdAt: -1 });
 
    res.status(200).json({
      success: true,
      total: leads.length,
      data: leads
    });
 
  } catch (err) {
    console.error("Fetch Leads Error:", err);
    next(err);
  }
};




export const importLeadsFromExcel = async (req, res, next) => {
  try {
    if (!req.file) {
      throw new ApiError(400, "Kripya ek Excel file upload karein");
    }
 
    // 1. Determine target franchises (Array parse karein)
    let franchiseIdsRaw = req.body.franchiseIds;
    let targetFranchiseIds = [];
 
    try {
      // Agar JSON string mein aaya hai toh parse karein
      targetFranchiseIds = JSON.parse(franchiseIdsRaw);
    } catch (e) {
      // Agar single ID aayi hai toh use array mein daalein
      targetFranchiseIds = Array.isArray(franchiseIdsRaw) ? franchiseIdsRaw : [franchiseIdsRaw];
    }
 
    if (!targetFranchiseIds || targetFranchiseIds.length === 0) {
      throw new ApiError(400, "Kripya kam se kam ek Franchise select karein");
    }
 
    // 2. Read Excel Buffer
    const workbook = XLSX.read(req.file.buffer, { type: "buffer" });
    const sheetName = workbook.SheetNames[0];
    const rows = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);
 
    if (rows.length === 0) {
      throw new ApiError(400, "Excel file khaali hai!");
    }
 
    // 3. Map Excel Rows to Lead Schema
    const leadsData = rows.map((row) => ({
      title: row.Title || `${row.Name} Lead`,
      name: row.Name,
      phone: row.Phone?.toString(),
      email: row.Email || "",
      city: row.City || "Unknown",
 
      budgetMin: Number(row.BudgetMin || 2),
      budgetMax: Number(row.BudgetMax || 10),
 
      interestedBrand: row.Brand || "",
      interestedModel: row.Model || "",
      fuelType: row.FuelType || "Petrol",
      requirements: row.Requirements || "",
 
      price: Number(row.Price || 0),
      maxPurchasers: Number(row.MaxPurchasers || 2),
 
      // MULTIPLE ASSIGNMENT HERE
      uploadedBy: req.user.userId, // Admin ne upload ki
      assignedFranchises: targetFranchiseIds, // Array of IDs
      status: "available",
      isActive: true
    }));
 
    // 4. Bulk Insert
    await Lead.insertMany(leadsData);

    // 🔔 Dealer notification: Excel se nayi leads (ek hi notification)
    await notify({
      role: "dealer",
      title: "New Leads Available",
      message: `${leadsData.length} nayi leads aayi hain, abhi dekho`,
      type: "lead",
      link: "/buy-leads",
    });
 

    // WhatsApp: har franchise ko ek hi summary message
    const excelCities = [...new Set(leadsData.map((l) => l.city).filter(Boolean))].slice(0, 3).join(", ");
    notifyAssignedFranchises(targetFranchiseIds, `${leadsData.length} nayi leads`, excelCities);
    
    res.status(201).json({
      success: true,
      message: `${leadsData.length} Leads safalta-purvak multiple franchises ko assign kar di gayi hain`,
      totalLeads: leadsData.length
    });
 
  } catch (err) {
    console.error("Excel Import Error:", err);
    next(err);
  }
};



// ============================================================
// ADMIN: GET ALL LEADS FEEDBACKS & RATINGS
// ============================================================
// export const getAllLeadFeedbacksAdmin = async (req, res, next) => {
//   try {
//     // Wo saari leads find karo jinke ratings array mein kam se kam 1 entry ho
//     const leadsWithRatings = await Lead.find({
//       "ratings.0": { $exists: true }
//     })
//       .populate("ratings.dealerId", "fullName email phone firmName")
//       .select("title name phone city leadType price ratings createdAt")
//       .sort({ updatedAt: -1 });

//     // Data ko clean table format mein structure karo
//     const feedbackList = [];

//     leadsWithRatings.forEach((lead) => {
//       lead.ratings.forEach((r) => {
//         feedbackList.push({
//           leadId: lead._id,
//           leadTitle: lead.title,
//           customerName: lead.name,
//           customerPhone: lead.phone,
//           city: lead.city,
//           leadType: lead.leadType || "Buy",
//           price: lead.price,
//           dealerName: r.dealerId?.fullName || "Dealer",
//           dealerEmail: r.dealerId?.email || "N/A",
//           dealerFirm: r.dealerId?.firmName || "N/A",
//           rating: r.rating,
//           comment: r.comment,
//           ratedAt: r._id ? r._id.getTimestamp() : lead.updatedAt,
//         });
//       });
//     });

//     // Latest feedbacks upar
//     feedbackList.sort((a, b) => new Date(b.ratedAt).getTime() - new Date(a.ratedAt).getTime());

//     return res.status(200).json({
//       success: true,
//       count: feedbackList.length,
//       data: feedbackList,
//     });
//   } catch (err) {
//     next(err);
//   }
// };
// ============================================================
// ADMIN: GET ALL LEADS FEEDBACKS (WITH BULLETPROOF WALLET LOCK CHECK)
// ============================================================
export const getAllLeadFeedbacksAdmin = async (req, res, next) => {
  try {
    // Wo saari leads find karo jisme ratings ho ya refund maanga gaya ho
    const leads = await Lead.find({
      $or: [
        { "ratings.0": { $exists: true } },
        { isRefundRequested: true }
      ]
    })
      .populate("ratings.dealerId", "fullName email phone firmName walletBalance")
      .populate("purchasedBy.dealerId", "fullName email phone firmName walletBalance")
      .select("title name phone city leadType price budgetMin budgetMax fuelType carDetails interestedBrand interestedModel requirements ratings isRefundRequested refundReason refundStatus refundAmount adminRemark refundedAt createdAt updatedAt")
      .sort({ updatedAt: -1 });

    const feedbackList = [];

    leads.forEach((lead) => {
      const r = lead.ratings[0] || {};
      const dealer = r.dealerId || lead.purchasedBy[0]?.dealerId || {};

      feedbackList.push({
        leadId: lead._id.toString(),
        ratingId: r._id ? r._id.toString() : lead._id.toString(),
        leadTitle: lead.title,
        customerName: lead.name,
        customerPhone: lead.phone,
        city: lead.city,
        leadType: lead.leadType || "Buy",
        leadPrice: Number(lead.price || 0),

        dealerId: dealer._id ? dealer._id.toString() : "",
        dealerName: dealer.fullName || "Dealer",
        dealerEmail: dealer.email || "N/A",
        dealerPhone: dealer.phone || "N/A",
        dealerFirm: dealer.firmName || "N/A",

        rating: r.rating || 5,
        comment: r.comment || "",

        // 🔥 DIRECT FROM YOUR SCHEMA ROOT:
        isRefundRequested: lead.isRefundRequested || false,
        refundReason: lead.refundReason || "Dispute",
        refundStatus: lead.refundStatus || "none", // "none" | "pending" | "approved" | "rejected"
        refundAmount: Number(lead.refundAmount || lead.price || 0),
        adminRemark: lead.adminRemark || "", // 👈 Admin ka jawaab
        ratedAt: lead.refundedAt || lead.updatedAt || lead.createdAt,
      });
    });

    return res.status(200).json({
      success: true,
      count: feedbackList.length,
      data: feedbackList,
    });
  } catch (err) {
    next(err);
  }
};

// ============================================================
// 4. ADMIN: PROCESS REFUND OR REJECT (STRICT TWO-WAY RESOLUTION)
// ============================================================
// export const processLeadRefundAdmin = async (req, res, next) => {
//   const session = await mongoose.startSession();
//   session.startTransaction();

//   try {
//     const { leadId, dealerId, action, adminRemark, refundAmount: customAmount } = req.body;

//     if (!leadId || !["approve", "reject"].includes(action)) {
//       throw new ApiError(400, "leadId and valid action ('approve' or 'reject') are required");
//     }

//     const lead = await Lead.findById(leadId).session(session);
//     if (!lead) throw new ApiError(404, "Lead not found");

//     // 🔒 1. HARD CHECK: Double Refund Prevention
//     if (lead.refundStatus === "approved") {
//       throw new ApiError(400, "Yeh lead pehle se refund ho chuki hai! Dobara refund nahi ho sakta.");
//     }

//     const targetDealerId = dealerId || lead.ratings[0]?.dealerId || lead.purchasedBy[0]?.dealerId;
//     const dealer = await User.findById(targetDealerId).session(session);
//     if (!dealer) throw new ApiError(404, "Dealer account not found");

//     // ─────────────────────────────────────────────
//     // CASE A: ADMIN APPROVES REFUND
//     // ─────────────────────────────────────────────
//     if (action === "approve") {
//       const finalRefund = Number(customAmount > 0 ? customAmount : (lead.refundAmount || lead.price || 0));

//       if (finalRefund <= 0) {
//         throw new ApiError(400, "Refund amount must be greater than 0");
//       }

//       // 1. Dealer Wallet Balance Badhao
//       dealer.walletBalance = (dealer.walletBalance || 0) + finalRefund;
//       await dealer.save({ session });

//       // 2. Wallet Transaction Table me record banao
//       const txId = `REFUND-${lead._id.toString().slice(-6)}-${Date.now()}`;
//       await WalletTransaction.create(
//         [
//           {
//             dealer: dealer._id,
//             amount: finalRefund,
//             type: "credit",
//             reason: "refund",
//             description: `Refund Approved: ${lead.title} (${lead.refundReason || "Dispute Resolved"})`,
//             transactionId: txId,
//             balanceAfter: dealer.walletBalance,
//             createdBy: req.user?.userId || req.user?.id,
//           },
//         ],
//         { session }
//       );

//       // 3. 🔥 UPDATE ROOT FIELDS IN LEAD SCHEMA (Permanent Save in DB)
//       lead.refundStatus = "approved";
//       lead.refundAmount = finalRefund;
//       lead.adminRemark = adminRemark || "Refund verified and approved by Admin.";
//       lead.refundedAt = new Date();
//       await lead.save({ session });

//       await session.commitTransaction();

//       // 🔔 Dealer notification: refund approve
//       await notify({
//         role: "dealer",
//         userId: dealer._id,
//         title: "Refund Approved",
//         message: `₹${finalRefund} aapke wallet me wapas aa gaye (${lead.title})`,
//         type: "refund",
//         link: "/wallet",
//       });

//       return res.status(200).json({
//         success: true,
//         message: `Refund of ₹${finalRefund} credited to ${dealer.fullName}'s wallet!`,
//         newBalance: dealer.walletBalance,
//       });
//     }

//     // ─────────────────────────────────────────────
//     // CASE B: ADMIN REJECTS DISPUTE (MANDATORY REASON)
//     // ─────────────────────────────────────────────
//     if (action === "reject") {
//       // ⚠️ Rejection Reason check: Admin ka likhna anivarya hai
//       if (!adminRemark || !adminRemark.trim()) {
//         throw new ApiError(400, "Rejection reason is mandatory so dealer can know why it was rejected.");
//       }

//       // Update Root fields in Lead schema
//       lead.refundStatus = "rejected";
//       lead.adminRemark = adminRemark.trim(); // 👈 This will be sent directly to Dealer screen
//       await lead.save({ session });

//       await session.commitTransaction();

//       // 🔔 Dealer notification: refund reject (reason ke saath)
//       await notify({
//         role: "dealer",
//         userId: dealer._id,
//         title: "Refund Rejected",
//         message: `${lead.title}: ${lead.adminRemark}`,
//         type: "refund",
//         link: "/my-leads",
//       });
//    // WHATSAPP: Dealer ko "refund_approved"
//       // {{1}} lead ka ₹{{2}} refund wallet me aa gaya.
//       try {
//         if (dealer.phone) {
//           sendMessage(
//             dealer.phone,
//             "refund_approved",
//             {
//               field_1: String(lead.title || "Lead").replace(/\s+/g, " ").trim(),
//               field_2: String(finalRefund),
//             },
//             String(dealer._id)
//           ).catch((e) => console.error("refund_approved WhatsApp error:", e.message));
//         } else {
//           console.warn("refund_approved: dealer phone number not found");
//         }
//       } catch (e) {
//         console.error("refund_approved WhatsApp preparation error:", e.message);
//       }

//             // WHATSAPP: Dealer ko "refund_rejected"
//       // {{1}} ka refund reject hua. Reason: {{2}}
//       try {
//         if (dealer.phone) {
//           sendMessage(
//             dealer.phone,
//             "refund_rejected",
//             {
//               field_1: String(lead.title || "Lead").replace(/\s+/g, " ").trim(),
//               field_2: String(lead.adminRemark).replace(/\s+/g, " ").trim().slice(0, 100),
//             },
//             String(dealer._id)
//           ).catch((e) => console.error("refund_rejected WhatsApp error:", e.message));
//         } else {
//           console.warn("refund_rejected: dealer phone number not found");
//         }
//       } catch (e) {
//         console.error("refund_rejected WhatsApp preparation error:", e.message);
//       }
//       return res.status(200).json({
//         success: true,
//         message: "Dispute rejected. Explanation sent to dealer panel.",
//       });
//     }
//   } catch (err) {
//     await session.abortTransaction();
//     next(err);
//   } finally {
//     session.endSession();
//   }
// };


export const processLeadRefundAdmin = async (req, res, next) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  let committed = false;

  try {
    const { leadId, dealerId, action, adminRemark, refundAmount: customAmount } = req.body;

    if (!leadId || !["approve", "reject"].includes(action)) {
      throw new ApiError(400, "leadId and valid action ('approve' or 'reject') are required");
    }

    const lead = await Lead.findById(leadId).session(session);
    if (!lead) throw new ApiError(404, "Lead not found");

    // 🔒 Double Refund Prevention
    if (lead.refundStatus === "approved") {
      throw new ApiError(400, "Yeh lead pehle se refund ho chuki hai! Dobara refund nahi ho sakta.");
    }

    const targetDealerId = dealerId || lead.ratings[0]?.dealerId || lead.purchasedBy[0]?.dealerId;
    const dealer = await User.findById(targetDealerId).session(session);
    if (!dealer) throw new ApiError(404, "Dealer account not found");

    const cleanTitle = String(lead.title || "Lead").replace(/\s+/g, " ").trim();

    // ─────────────────────────────────────────────
    // CASE A: ADMIN APPROVES REFUND
    // ─────────────────────────────────────────────
    if (action === "approve") {
      const finalRefund = Number(customAmount > 0 ? customAmount : (lead.refundAmount || lead.price || 0));

      if (finalRefund <= 0) {
        throw new ApiError(400, "Refund amount must be greater than 0");
      }

      // 1. Dealer wallet balance badhao
      dealer.walletBalance = (dealer.walletBalance || 0) + finalRefund;
      await dealer.save({ session });

      // 2. Wallet transaction record
      const txId = `REFUND-${lead._id.toString().slice(-6)}-${Date.now()}`;
      await WalletTransaction.create(
        [
          {
            dealer: dealer._id,
            amount: finalRefund,
            type: "credit",
            reason: "refund",
            description: `Refund Approved: ${lead.title} (${lead.refundReason || "Dispute Resolved"})`,
            transactionId: txId,
            balanceAfter: dealer.walletBalance,
            createdBy: req.user?.userId || req.user?.id,
          },
        ],
        { session }
      );

      // 3. Lead update
      lead.refundStatus = "approved";
      lead.refundAmount = finalRefund;
      lead.adminRemark = adminRemark || "Refund verified and approved by Admin.";
      lead.refundedAt = new Date();
      await lead.save({ session });

      await session.commitTransaction();
      committed = true;

      // 🔔 In-app notification (fail hone par response na toote)
      try {
        await notify({
          role: "dealer",
          userId: dealer._id,
          title: "Refund Approved",
          message: `₹${finalRefund} aapke wallet me wapas aa gaye (${lead.title})`,
          type: "refund",
          link: "/wallet",
        });
      } catch (e) {
        console.error("refund approve notify error:", e.message);
      }

      // 📲 WHATSAPP: refund_approved
      try {
        if (dealer.phone) {
          sendMessage(
            dealer.phone,
            "refund_approved",
            {
              field_1: cleanTitle,
              field_2: String(finalRefund),
            },
            String(dealer._id)
          ).catch((e) => console.error("refund_approved WhatsApp error:", e.message));
        } else {
          console.warn("refund_approved: dealer phone number not found");
        }
      } catch (e) {
        console.error("refund_approved WhatsApp preparation error:", e.message);
      }

      return res.status(200).json({
        success: true,
        message: `Refund of ₹${finalRefund} credited to ${dealer.fullName}'s wallet!`,
        newBalance: dealer.walletBalance,
      });
    }

    // ─────────────────────────────────────────────
    // CASE B: ADMIN REJECTS DISPUTE (MANDATORY REASON)
    // ─────────────────────────────────────────────
    if (action === "reject") {
      if (!adminRemark || !adminRemark.trim()) {
        throw new ApiError(400, "Rejection reason is mandatory so dealer can know why it was rejected.");
      }

      lead.refundStatus = "rejected";
      lead.adminRemark = adminRemark.trim();
      await lead.save({ session });

      await session.commitTransaction();
      committed = true;

      // 🔔 In-app notification
      try {
        await notify({
          role: "dealer",
          userId: dealer._id,
          title: "Refund Rejected",
          message: `${lead.title}: ${lead.adminRemark}`,
          type: "refund",
          link: "/my-leads",
        });
      } catch (e) {
        console.error("refund reject notify error:", e.message);
      }

      // 📲 WHATSAPP: refund_rejected
      try {
        if (dealer.phone) {
          sendMessage(
            dealer.phone,
            "refund_rejected",
            {
              field_1: cleanTitle,
              field_2: String(lead.adminRemark).replace(/\s+/g, " ").trim().slice(0, 100),
            },
            String(dealer._id)
          ).catch((e) => console.error("refund_rejected WhatsApp error:", e.message));
        } else {
          console.warn("refund_rejected: dealer phone number not found");
        }
      } catch (e) {
        console.error("refund_rejected WhatsApp preparation error:", e.message);
      }

      return res.status(200).json({
        success: true,
        message: "Dispute rejected. Explanation sent to dealer panel.",
      });
    }
  } catch (err) {
    if (!committed) {
      await session.abortTransaction();
    }
    next(err);
  } finally {
    session.endSession();
  }
};