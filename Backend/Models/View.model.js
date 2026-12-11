import mongoose from "mongoose";
 
const viewSchema = new mongoose.Schema({
    carId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Car',
        required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null // अगर यूजर लॉग-इन नहीं है
    },
    ipAddress: {
        type: String,
        required: true
    }
}, { timestamps: true });
 
// इंडेक्सिंग ताकि सर्च फ़ास्ट हो
viewSchema.index({ carId: 1, userId: 1, ipAddress: 1 });
 
export default mongoose.model('View', viewSchema);
 