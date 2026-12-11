

 
import mongoose from "mongoose";
 
const bannerSchema = new mongoose.Schema(
{
  title: {
    type: String,
    trim: true,
    default: ""
  },
 
  image: {
    type: String,
    required: true
  },
 
  link: {
    type: String,
    default: null
  },
 
  // Kisne banner banaya
  createdBy: {
    type: String,
    enum: ["admin", "franchise"],
    default: "admin"
  },
 
  // Franchise banner ho to
  franchise: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Franchise",
    default: null
  },
 
  // Location targeting
  state: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "State",
    default: null
  },
 
  city: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "City",
    default: null
  },
 
  status: {
    type: Boolean,
    default: true
  }
 
},
{ timestamps: true }
);
 
const Banner = mongoose.model("Banner", bannerSchema);
 
export default Banner;