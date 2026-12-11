import mongoose from "mongoose";

const couponSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true,
  },
  discountPercent: {
    type: Number,
    required: true,
    min: 1,
    max: 100,
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // Kis Dealer ko assign kiya gaya hai
    required: true,
  },
  status: {
    type: String,
    enum: ["active", "used", "expired"],
    default: "active",
  },
  assignedDate: {
    type: Date,
    default: Date.now,
  },
  usedDate: {
    type: Date,
    default: null,
  },
}, { timestamps: true });

export default mongoose.model("Coupon", couponSchema);