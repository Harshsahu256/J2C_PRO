import Wishlist from "../Models/Wishlist.model.js";
import carModel from "../Models/car.model.js";
 
// 1. Toggle Wishlist (Add if not exists, Remove if exists)
export const toggleWishlist = async (req, res) => {
    try {
        const { carId } = req.body;
        const userId = req.user.id; // Middleware se aayega
 
        // Check if car exists
        const car = await carModel.findById(carId);
        if (!car) {
            return res.status(404).json({ success: false, message: "Car not found" });
        }
 
        // Check if already in Wishlist
        const existing = await Wishlist.findOne({ user: userId, car: carId });
 
        if (existing) {
            await Wishlist.findByIdAndDelete(existing._id);
            return res.status(200).json({
                success: true,
                message: "Removed from Wishlist",
                isAdded: false
            });
        } else {
            await Wishlist.create({ user: userId, car: carId });
            return res.status(201).json({
                success: true,
                message: "Added to Wishlist",
                isAdded: true
            });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
 
// 2. Get User's Wishlist
export const getMyWishlist = async (req, res) => {
    try {
        const userId = req.user.id;
       
        const list = await Wishlist.find({ user: userId })
            .populate({
                path: 'car',
                select: "expectedPrice city state brand model variant year images fuelType transmission",
                populate: [
                         { path: 'state', select: 'name' },
                     { path: 'city', select: 'name' },
                    { path: 'brand', select: 'name' },
                    { path: 'model', select: 'name' }
                ]
            })
            .sort("-createdAt");
 
        res.status(200).json({
            success: true,
            count: list.length,
            data: list
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
 
// 3. Clear Wishlist (Optional)
export const clearWishlist = async (req, res) => {
    try {
        await Wishlist.deleteMany({ user: req.user.id });
        res.status(200).json({ success: true, message: "Wishlist cleared" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};