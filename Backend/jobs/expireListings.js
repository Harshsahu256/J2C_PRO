import cron from "node-cron";
import Car from "../Models/car.model.js"; // ✅ Sahi path


// Har raat 12 baje check karega
cron.schedule("0 0 * * *", async () => {
    console.log("⏰ Checking expired listings...");
    
    const result = await Car.updateMany(
        {
            status: "live",
            listingExpiresAt: { $lte: new Date() }
        },
        {
            $set: {
                status: "expired",
                isExpired: true
            }
        }
    );
    
    console.log(`✅ ${result.modifiedCount} listings expired.`);
});