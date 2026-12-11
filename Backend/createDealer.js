import mongoose from "mongoose";
import User from "./Models/user.model.js";
import dotenv from "dotenv";

dotenv.config();

const createMasterDealer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected...");

    // 1. Ek bilkul NEW email (jo pehle kabhi use nahi hui)
    const email = "master_dealer@just2car.com";
    
    // Safety ke liye purana koi master dealer ho toh delete kar dein
    await User.deleteOne({ email });

    // 2. Naya Dealer with 100% FULL DATA (No Nulls)
    const masterDealer = new User({
      // -- Auth & Basic --
      fullName: "Master Dealer Admin",
      email: email,
      phone: "9800011122",
      password: "password123", 
      role: "dealer",
      isActive: true,
      walletBalance: 25000,
      pincode: "110001",
      profileImage: "https://api.dicebear.com/7.x/avataaars/svg?seed=Master",

      // -- Business Details (UI Fields) --
      firmName: "Just2Car Elite Motors",
      shopName: "Elite Luxury Hub",
      gst: "07MASTER1234A1Z5",
      pan: "MSTDE1234P",
      experience: 15,
      specialization: "Premium & SUV Cars",
      businessType: "Company",

      // -- Location & Coverage --
      address: "Suite 101, Business Park, Phase 2, New Delhi",
      serviceAreas: ["Delhi", "Gurgaon", "Noida", "Faridabad", "Ghaziabad"],

      // -- Bank Details --
      accountHolder: "Just2Car Elite Motors",
      bankName: "State Bank of India",
      accountNumber: "33445566778899",
      ifsc: "SBIN0001234",
      branch: "Main Plaza Branch",
      accountType: "Current"
    });

    await masterDealer.save();
    
    console.log("-----------------------------------------");
    console.log("🚀 MASTER DEALER CREATED SUCCESSFULLY!");
    console.log(`Login Email: ${email}`);
    console.log("Password: password123");
    console.log("-----------------------------------------");
    console.log("Ab aap browser mein Hard Reset karke login karein.");

    process.exit();
  } catch (err) {
    console.error("❌ Seeding Error:", err.message);
    process.exit(1);
  }
};

createMasterDealer();