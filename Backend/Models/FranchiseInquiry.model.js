

import mongoose from "mongoose";

const franchiseInquirySchema = new mongoose.Schema(
  {
 
    // User Details
    name: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      trim: true,
      default: "",
    },

    message: {
      type: String,
      default: "",
    },

    // Location
    state: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "State",
      required: true,
    },

    city: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "City",
      required: true,
    },

    // Inquiry Status
    status: {
      type: String,
      enum: [
        "new",
        "contacted",
        "interested",
        "closed",
        "rejected",
      ],
      default: "new",
    },

    // Admin Notes
    notes: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

export default mongoose.model(
  "FranchiseInquiry",
  franchiseInquirySchema
);