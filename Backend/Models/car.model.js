import mongoose from "mongoose";
 
    const carSchema = new mongoose.Schema({
 
        // ============================================================
        // 1. SELLER & CAR BASIC DETAILS
        // ============================================================
        sellerName: { type: String, required: true },
        sellerMobile: { type: String, required: true },
        sellerEmail: { type: String },
 
        // city: { type: String, required: true },
        // pincode: { type: String, required: true },

         // अब हम IDs स्टोर करेंगे
    state: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'State', 
        required: true 
    },
    city: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'City', 
        required: true 
    },
       
       brand: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Brand',
        required: false
    },
 
        model: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'CarModel',
        required: false
    },
        variant: { type: String },
 
        year: { type: Number, required: true }, // Manufacturing Year
        kmDriven: { type: Number, required: true },
 
          fuelType: {
            type: String,
            enum: ['Petrol', 'Diesel', 'CNG', 'Electric', 'LPG', 'Hybrid','CNG&Petrol', 'Petrol&Electric',
        'Diesel&Electric',
        'Hydrogen',
        'Bio-Diesel',
        'Ethanol',
        'Flex Fuel'],
            required: true
        },
 
 
 
        transmission: {
            type: String,
            enum: ['Manual', 'Automatic'],
            required: true
        },
        // 🔥 NEW (Excel: Registration Year / City)
        registrationCity: {
            type: String,
            required: true
        },
 
        registrationNumber: { type: String },
 
        noOfOwners: { type: Number, default: 1 },
 
        // 🔥 NEW
        color: { type: String },
 
        expectedPrice: { type: Number, required: true },
 
        // 🔥 NEW
        negotiable: {
            type: Boolean,
            default: false
        },
 
        description: { type: String },
 
        // ============================================================
        // 2. MEDIA & DOCUMENTS
        // ============================================================
        images: [{ type: String, required: true }],
 
        documents: [{ type: String, required: true }], // Excel me Y tha
 
        inspectionVideo: { type: String },
 
        // ============================================================
        // 3. LISTING OWNERSHIP & TYPE
        // ============================================================
        listedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
 
        franchise: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            default: null
        },
 
        listingType: {
            type: String,
            enum: ['self', 'assisted'],
            default: 'assisted'
        },
 
        isFranchiseListing: {
            type: Boolean,
            default: false
        },
 
        // 🔥 NEW (Seller Type)
        sellerType: {
            type: String,
            enum: ['franchise', 'individual'],
            required: true,
              default: 'individual'
        },
 
        // ============================================================
        // 4. STATUS & VISIBILITY
        // ============================================================
        status: {
            type: String,
            enum: ['pending_verification', 'approved', 'live', 'sold', 'rejected','expired'],
            default: 'pending_verification'
        },

            qualityRating: { type: Number, min: 0, max: 10, default: 0 },

        views: { type: Number, default: 0 },
      
       inquiryCount: {
  type: Number,
  default: 0
},

      /// inspection Details
  
            inspectionHistory: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "Inspection"
            }],
            currentinspection: {type: mongoose.Schema.Types.ObjectId,ref: "Inspection" , default: null},
            inspectionStatus: {type: String,enum: ['pending', 'reject', 'scheduled', 'user_accepted', 'assigned', 'completed', 'failed'],default: 'pending'},
            scheduledDate: { type: Date },
            scheduledTime: { type: String },
            userPreferredDate: { type: Date, default: null },
            userPreferredTime: { type: String, default: null },
            rescheduleReason: { type: String, default: null },

            assignedinspection: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
            inspectionReport: { type: mongoose.Schema.Types.ObjectId, ref: 'Inspection' },
 
 

       
        // ============================================================
        // 6. TRACKING LOGS
        // ============================================================
        approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
        approvalDate: { type: Date, default: null },
 
        rejectedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
        rejectionReason: { type: String, default: null },
        rejectionDate: { type: Date, default: null },
 
        liveBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
        liveDate: { type: Date, default: null },
 
        soldBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
        soldDate: { type: Date, default: null },
 



    

     buyerDetails: {
     name:         { type: String, default: null },
     contact:      { type: String, default: null },
     idProofType: {
     type: String,
     enum: ['Aadhaar', 'Driving Licence', 'Passport', 'Voter ID', 'PAN Card'],
     default: null
    },
    idProofImage: { type: String, default: null }, // S3/Spaces URL
    },

paymentDetails: {
  method: {
    type: String,
    enum: ['Cash', 'Finance/Loan', 'Walk-in Deal', 'Bank Transfer', 'UPI', 'Cheque', 'DD (Demand Draft)', null],
    default: null,
  },
  reference: { type: String, default: null },
},

soldRemarks: { type: String, default: null },

     soldPrice: { type: Number, default: null},
     soldTo: { type: mongoose.Schema.Types.ObjectId, ref: "User",  default: null},

    // 🔥 NEW FIELDS for Franchise Commission Calculation
    registrationState: {
    type: String,
    default: null
    },
    rcAvailable: {
    type: Boolean,
    default: true
    },

insuranceType: {
    type: String,
    enum: ['Comprehensive', 'Third Party', 'Expired'],
    default: 'Expired'
},

insuranceExpiry: {
    type: Date,
    default: null
},

duplicateKey: {
    type: Boolean,
    default: false
},
insuranceMismatch: {
    type: String, // example: "Registration Number" or null
    default: null
},
roadTaxPaid: {
    type: String,
    enum: ['Paid', 'Unpaid', 'OTT', 'LTT'],
    default: 'Paid'
},
roadTaxValidity: {
    type: Date,
    default: null
},
cngLpgFitmentInRC: {
    type: Boolean,
    default: false
}, 

overallScore: Number,

inspectionSummary: {
  totalParts: Number,
  okParts: Number,
  notOkParts: Number
},

 
// RTO Office Name
rtoOffice: {
  type: String,
  default: null
},
 
// RTO NOC Issued
rtoNocIssued: {
  type: Boolean,
  default: false
},
 
// Under Loan / Hypothecation
underHypothecation: {
  type: Boolean,
  default: false
},
 
// Branch Name (Franchise Branch)
branchName: {
  type: String,
  default: null
},
 
// Scrappage Status
toBeScrapped: {
  type: Boolean,
  default: false
},
 
// Manufacturing Month
manufacturingMonth: {
  type: Number, // 1-12
  min: 1,
  max: 12,
  default: null
},
 
// Registration Year (Different from Manufacturing Year)
registrationYear: {
  type: Number,
  default: null
},
 
// Registration Month
registrationMonth: {
  type: Number,
  min: 1,
  max: 12,
  default: null
},
 
// Fitness Validity
fitnessUpto: {
  type: Date,
  default: null
},
 
// RC Condition
rcCondition: {
  type: String,
  enum: ['Ok', 'Damaged', 'Duplicate', 'N/A'],
  default: 'Ok'
},


// ✅ YE DO FIELDS ADD KARO
listingExpiresAt: {
    type: Date,
    default: null
},
isExpired: {
    type: Boolean,
    default: false
},

   }, { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } });
 
// ✅ Kitne din bache hain
carSchema.virtual('daysLeft').get(function () {
    if (!this.listingExpiresAt || this.isExpired) return 0;
    const now = new Date();
    const diff = this.listingExpiresAt - now;
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days > 0 ? days : 0;
});







    export default mongoose.model('Car', carSchema);
 