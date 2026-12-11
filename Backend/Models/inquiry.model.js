
 
import mongoose from "mongoose";
 
const inquirySchema = new mongoose.Schema({
 
    // --- Buyer Details (UI / display ke liye) ---
    buyerName: { type: String, required: true },
    buyerPhone: { type: String, required: true },
    buyerMessage: { type: String },
 
    // ✅ NEW FIELD (MAIN FIX)
    buyer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",      // ya "Buyer" agar alag model hai
        required: false  // ⚠️ old inquiries break na ho
    },
 
    // --- Car & Seller Info ---
    car: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Car",
        required: true
    },
 
    assignedFranchise: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
 
    status: {
        type: String,
        enum: ["pending", "contacted", "closed", "converted"],
        default: "pending"
    },

    // ✅ NEW FIELD (Inquiry tracking ke liye)
isInquired: {
    type: Boolean,
    default: false  // ✅ initially false, inquiry hone par true hoga
}

}, { timestamps: true });
 
export default mongoose.model("Inquiry", inquirySchema);

 