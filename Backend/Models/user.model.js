

import mongoose from "mongoose";
import { hashPassword, comparePasswords } from '../Utils/bcryptUtils.js';
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      select: false,
    },

    role: {
      type: String,
      enum: ["user", "subadmin", "franchise", "admin", "dealer",'inspection'],
      default: "user",
    },
       // ✅ WALLET BALANCE (🔥 VERY IMPORTANT)
    walletBalance: {
      type: Number,
      default: 0,
    },  
     // For Sub-Admin: Permissions
 permissions: [{ type: String }],
 isActive: {
  type: Boolean,
  default: true, // true = Active, false = Blocked
},

    country: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Country",
      default: null,
    },

    state: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "State",
      default: null,
    },

    city: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "City",
      default: null,
    },

    pincode: {
      type: String,
      // required: true,
    },

    profileImage: {
      type: String,
      default: null,
    },

     franchiseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Franchise",
    default: null,
  },

// --- Business Details ---
    firmName: { type: String, trim: true },
    shopName: { type: String, trim: true },
    gst: { type: String, trim: true },
    pan: { type: String, trim: true },
    experience: { type: Number, default: 0 },
    specialization: { type: String },
    businessType: { type: String, enum: ["Individual", "Company", "Partnership"], default: "Individual" },
    
    // --- Location & Coverage ---
    address: { type: String },
    serviceAreas: [{ type: String }], 
    
    // --- Bank Details ---
    accountHolder: { type: String },
    bankName: { type: String },
    accountNumber: { type: String },
    ifsc: { type: String },
    branch: { type: String },
    accountType: { type: String, enum: ["Savings", "Current"], default: "Savings" },

// User Schema mein ye field add karein
referralCode: { type: String, unique: true }, // Dealer A ka code
referredBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" } // Dealer B ne kiske code se kiya


  },
  { timestamps: true }
);


// ================= HASH PASSWORD =================
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  this.password = await hashPassword(this.password);
});


// ================= COMPARE PASSWORD =================
userSchema.methods.comparePassword = function (plainPassword) {
  return comparePasswords(plainPassword, this.password);
};

// // ================= GENERATE JWT TOKEN =================
// userSchema.methods.getSignedJwtToken = function () {
//   return jwt.sign(
//     { id: this._id, role: this.role },
//     process.env.JWT_SECRET,
//     { expiresIn: process.env.JWT_EXPIRE }
//   );
// };

userSchema.methods.getSignedJwtToken = function ({ franchiseId = null, dealerId = null }= {}) {
  return jwt.sign(
    {
      userId: this._id,
      role: this.role,
      franchiseId,
      dealerId,
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE }
  );
};


export default mongoose.model("User", userSchema);
