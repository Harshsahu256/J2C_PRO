import mongoose from "mongoose";
import User from "./Models/user.model.js";
import Referral from "./Models/Referral.js";
import dotenv from "dotenv";

dotenv.config();

const createTestReferral = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    // 1. Apne Master Dealer ko dhundhein
    const master = await User.findOne({ email: "master_dealer@just2car.com" });
    
    // 2. Ek Naya Dummy Dealer banayein (jise refer kiya gaya hai)
    const newDealer = new User({
      fullName: "Referral Test User",
      email: "referral_test@just2car.com",
      phone: "1122334455",
      password: "password123",
      role: "dealer",
      isActive: true,
      referredBy: master._id
    });
    await newDealer.save();

    // 3. Referral collection mein entry daalein
    await Referral.create({
      referrer: master._id,
      referred: newDealer._id,
      status: "pending" // Ya 'completed' daal kar discount logic check karein
    });

    console.log("✅ Dummy Referral Created!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

createTestReferral();                                                                                                                                                                                                                