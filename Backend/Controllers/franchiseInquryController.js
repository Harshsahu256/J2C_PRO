

import FranchiseInquiry from "../Models/FranchiseInquiry.model.js"; // Path check kar lena
import { ApiError } from "../Utils/apiError.js";

// ===================================================
// 1. CREATE INQUIRY (Frontend Public Form)
// ===================================================
export const createFranchiseInquiry = async (req, res, next) => {
  try {
    const { name, phone, email, message, state, city } = req.body;

    // 🛑 Basic Validation
    if (!name || !phone || !state || !city) {
      return next(new ApiError(400, "Name, Phone, State, and City are required."));
    }

    const inquiry = await FranchiseInquiry.create({
      name,
      phone,
      email,
      message,
      state,
      city,
      status: "new"
    });

    res.status(201).json({
      success: true,
      message: "Aapki inquiry submit ho gayi hai. Humari team jald hi contact karegi.",
      data: inquiry,
    });
  } catch (error) {
    next(error);
  }
};

// ===================================================
// 2. GET ALL INQUIRIES (Admin Dashboard)
// ===================================================
export const getAllFranchiseInquiries = async (req, res, next) => {
  try {
    const { status, search, page = 1, limit = 10 } = req.query;
    const query = {};

    // 🎯 Filter by Status
    if (status) {
      query.status = status;
    }

    // 🔍 Search by Name, Phone or Email
    if (search) {
      const searchRegex = new RegExp(search, "i");
      query.$or = [
        { name: searchRegex },
        { phone: searchRegex },
        { email: searchRegex }
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);

    const inquiries = await FranchiseInquiry.find(query)
      .populate("state", "name")
      .populate("city", "name")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await FranchiseInquiry.countDocuments(query);

    res.status(200).json({
      success: true,
      count: inquiries.length,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / limit),
      },
      data: inquiries,
    });
  } catch (error) {
    next(error);
  }
};

// ===================================================
// 3. UPDATE INQUIRY STATUS/NOTES (Admin Action)
// ===================================================
export const updateInquiryStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    const inquiry = await FranchiseInquiry.findById(id);
    if (!inquiry) {
      return next(new ApiError(404, "Inquiry not found"));
    }

    // Update fields
    if (status) inquiry.status = status;
    if (notes !== undefined) inquiry.notes = notes;

    await inquiry.save();

    res.status(200).json({
      success: true,
      message: "Inquiry status updated successfully",
      data: inquiry,
    });
  } catch (error) {
    next(error);
  }
};

// ===================================================
// 4. DELETE INQUIRY (Cleanup)
// ===================================================
export const deleteInquiry = async (req, res, next) => {
  try {
    const { id } = req.params;

    const inquiry = await FranchiseInquiry.findByIdAndDelete(id);
    if (!inquiry) {
      return next(new ApiError(404, "Inquiry not found"));
    }

    res.status(200).json({
      success: true,
      message: "Inquiry deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// ===================================================
// 5. GET SINGLE INQUIRY DETAILS
// ===================================================
export const getInquiryById = async (req, res, next) => {
  try {
    const inquiry = await FranchiseInquiry.findById(req.params.id)
      .populate("state", "name")
      .populate("city", "name");

    if (!inquiry) {
      return next(new ApiError(404, "Inquiry not found"));
    }

    res.status(200).json({
      success: true,
      data: inquiry,
    });
  } catch (error) {
    next(error);
  }
};