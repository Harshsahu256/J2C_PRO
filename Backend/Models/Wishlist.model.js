import mongoose from "mongoose";
 
const WishlistSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    car: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Car', // Aapke schema ka model name 'Car' hai
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });
 
// User ek car ko ek hi baar Wishlist mein daal sake
WishlistSchema.index({ user: 1, car: 1 }, { unique: true });
 
export default mongoose.model('Wishlist', WishlistSchema);
