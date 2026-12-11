import mongoose from "mongoose";

const referralSchema = new mongoose.Schema({
  referrer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // Dealer A
  referred: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // Dealer B
  isRewardUsed: { type: Boolean, default: false }, // Discount mila ya nahi
  status: { type: String, enum: ["pending", "completed"], default: "pending" }
}, { timestamps: true });

export default mongoose.model("Referral", referralSchema);