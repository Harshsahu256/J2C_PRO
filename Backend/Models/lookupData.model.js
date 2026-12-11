import mongoose from "mongoose";

// ================= COUNTRY =================
const countrySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
  },
  { timestamps: true }
);

const Country = mongoose.model("Country", countrySchema);

// ================= STATE =================
const stateSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },

    country: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Country",
    },
  },
  { timestamps: true }
);

const State = mongoose.model("State", stateSchema);


// ================= CITY =================
const citySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    state: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "State",
      required: true,
    },
  },
  { timestamps: true }
);

citySchema.index({ name: 1, state: 1 }, { unique: true });

const City = mongoose.model("City", citySchema);

export { Country, State, City }; 