
import mongoose from "mongoose";

const walletTransactionSchema = new mongoose.Schema(
  {
    dealer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    type: {
      type: String,
      enum: ["credit", "debit"],
      required: true,
    },

    reason: {
      type: String,
      enum: [
        "deposit",
        "lead_purchase",
        "package_purchase",
        "refund",
        "admin_adjustment",
      ],
      required: true,
    },

    description: {
      type: String,
    },

    transactionId: {
      type: String, // Razorpay / Manual / System
    },

    balanceAfter: {
      type: Number, // 🔥 Transaction ke baad wallet balance
      required: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Admin who did this
    },
  },
  { timestamps: true }
);

export default mongoose.model("WalletTransaction", walletTransactionSchema);
