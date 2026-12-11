import mongoose from "mongoose";
 
// ================= BRAND (e.g., Toyota, Suzuki, Honda) =================
const brandSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true, // Ek naam ka ek hi brand hoga
    },
     image: {
      type: String, // S3/Spaces se jo URL aayega wo yahan save hoga
      required: true,
    },
     isTopBrand: { type: Boolean, default: false },
  },
  { timestamps: true }
);
 
const Brand = mongoose.model("Brand", brandSchema);
 
 
// ================= CAR MODEL (e.g., Corolla, Swift, Civic) =================
const carModelSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    brand: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand", // Brand model ke sath link
      required: true,
    },
     isTopModel: { type: Boolean, default: false },
  },
  { timestamps: true }
);
 
// Indexing taaki ek hi brand ke andar do same name ke model na ban sakein
carModelSchema.index({ name: 1, brand: 1 }, { unique: true });
 
const CarModel = mongoose.model("CarModel", carModelSchema);
 

// ================= VARIANT (e.g., VXI, ZXI, LXI) =================
const variantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    carModel: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CarModel",
      required: true,
    },

    brand: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand",
      required: true,
    },
  },
  { timestamps: true }
);

// Same model ke andar same variant duplicate na ho
variantSchema.index({ name: 1, carModel: 1 }, { unique: true });

const Variant = mongoose.model("Variant", variantSchema);


export { Brand, CarModel, Variant };

