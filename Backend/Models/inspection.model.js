

import mongoose from "mongoose";

const inspectionSchema = new mongoose.Schema({
  // 1. RELATIONS (Indexing add ki gayi hai fast searching ke liye)
  car: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Car', 
    required: true,
    index: true // Fast lookup by car
  },

  franchise: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', // Ya 'Franchise' agar aapka alag model hai
    index: true 
  },

  inspection: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true,
    index: true // Fast lookup by inspector
  },

  inspectionName: { type: String },

  inspectionDate: { 
    type: Date, 
    default: Date.now 
  },

  // 2. 🔥 DYNAMIC DATA (Mixed type is correct for 78 fields)
  // Iske andar Status, Conditions, Comments aur Base64 images store hongi
  inspectionData: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },

  // 3. ANALYTICS (Auto-calculated during submit)
  summary: {
    totalParts: { type: Number, default: 0 },
    okParts: { type: Number, default: 0 },
    notOkParts: { type: Number, default: 0 }
  },

  overallScore: {
    type: Number,
    min: 0,
    max: 10,
    default: 0
  },

  overallGrade: { 
    type: String, 
    enum: ['A', 'B', 'C', 'D', 'E', 'N/A'],
    default: 'N/A'
  },

  // 4. BASIC INFO (For Quick Access/Filters)
  odometerReading: { type: Number, default: 0 },
  
  tyreCondition: { 
    type: String, 
    enum: ['New', 'Half-used', 'Need Replacement', 'Good', 'Worn Out', 'Cracked', 'N/A'],
    default: 'N/A'
  },

  vinChassisVerified: { 
    type: Boolean, 
    default: false 
  },

  accidentHistory: { 
    type: String, 
    enum: ['Yes', 'No', 'N/A'],
    default: 'No'
  },

  // 5. MEDIA & RECOMMENDATION
  // photos array mein alag se important photos rakh sakte hain (optional)
  photos: [{ type: String }], 
  video: { type: String },

  estimatedMarketPrice: { type: Number, default: 0 },
  minorIssues: { type: String },

  finalRecommendation: { 
    type: String, 
    enum: ['approve', 'reject', 'pending'],
    default: 'pending'
  },

  status: { 
    type: String, 
    enum: ['pending', 'submitted', 'approved', 'rejected'], 
    default: 'pending',
    index: true
  }

}, { 
  timestamps: true,
  // Mixed type data storage optimization
  minimize: false 
});

// Compound Indexing (Inspector aur Car ki history dekhne ke liye)
inspectionSchema.index({ car: 1, inspection: 1 });

export default mongoose.model("Inspection", inspectionSchema);