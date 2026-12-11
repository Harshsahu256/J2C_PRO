import mongoose from "mongoose";

const otpSchema = new mongoose.Schema(
  {
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    otp: {
      type: String,
      required: true,
    },
    purpose: {
      type: String,
      enum: ["register", "login", "forgot_password"],
      required: true,
    },
    payload: {
      type: mongoose.Schema.Types.Mixed, // Temp register/user data
      default: null,
    },
    attempts: {
      type: Number,
      default: 0,
    },
    resetToken: {
      type: String,
      default: null,
    },
    createdAt: {
      type: Date,
      default: Date.now,
      expires: 600, // 10 minutes me auto delete
    },
  },
  { timestamps: true }
);

otpSchema.index({ phone: 1, purpose: 1 });

const Otp = mongoose.model("Otp", otpSchema);
export default Otp;