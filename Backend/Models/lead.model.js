import mongoose from "mongoose";
 
const leadSchema = new mongoose.Schema({
 
    title: { type: String, required: true },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    city: { type: String },
 
    // Customer requirements
    budgetMin: { type: Number, required: true ,default: 2 },
    budgetMax: { type: Number, required: true ,default: 2 },
    interestedBrand: { type: String },
    interestedModel: { type: String },
    fuelType: {
        type: String,
        enum: ['Petrol', 'Diesel', 'CNG', 'Electric', 'LPG', 'Hybrid']
    },
    requirements: { type: String },
 
    // Lead Pricing & Access
    price: { type: Number, required: true, default: 0 }, // Dealer kitne me kharedega
    maxPurchasers: { type: Number, default: 2 }, // Admin can change this, default 2
   
    status: {
        type: String,
        enum: ['available', 'sold_out'],
        default: 'available',
    },
     isActive: { type: Boolean, default: true },
 
    // Tracking
    purchasedBy: [{
        dealerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        purchaseDate: { type: Date, default: Date.now }
    }],
 
uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Franchise',  }, // NEW: Franchise ID
 
 
 
assignedFranchises: [{
  type: mongoose.Schema.Types.ObjectId,
  ref: 'Franchise'
}],


 // Lead Schema ke andar:
leadType: {
    type: String,
    enum: ["Buy", "Sell"],
    default: "Buy",
},
inspectionPdf: {
    type: String, // S3/Spaces URL for manual or generated inspection PDF
    default: null,
},
carDetails: {
    brand: { type: String, default: "" },
    model: { type: String, default: "" },
    year: { type: Number, default: null },
    kmDriven: { type: Number, default: null },
    fuelType: { type: String, default: "" },
    transmission: { type: String, default: "" },
},
   // 🔥 NEW: REFUND & DISPUTE TRACKING FIELDS
        isRefundRequested: { 
          type: Boolean, 
          default: false 
        },
        refundReason: { 
          type: String, 
          enum: ["Wrong Number", "Car Already Sold", "Fake Inquiry", "Customer Denied", "Other"],
          default: null 
        },
        refundStatus: { 
          type: String, 
          enum: ["none", "pending", "approved", "rejected"], 
          default: "none" 
        },
        refundAmount: { 
          type: Number, 
          default: 0 
        },
        adminRemark: { 
          type: String, 
          default: "" 
        },
        refundedAt: { 
          type: Date, 
          default: null 
        },
 
    ratings: [{
        dealerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        rating: { type: Number, min: 1, max: 5 },
        comment: { type: String }
    }]
 
}, { timestamps: true });
 
export default mongoose.model('Lead', leadSchema);
 
 