// import PanelNotification from "../Models/PanelNotification.js";
// import User from "../Models/user.model.js";
// import { getIO } from "../Services/socket.js";

// /**
//  * notify({ role: "admin", title, message })                   -> sabhi active admins ko
//  * notify({ role: "dealer", userId: dealerUserId, title, ... }) -> sirf us user ko
//  * notify({ role: ["admin","subadmin"], title, ... })           -> dono roles ke sabhi users ko
//  * userId hamesha User collection ki _id hai.
//  */
// const notify = async ({ role, userId = null, title, message, type = "general", link }) => {
//   try {
//     const roles = Array.isArray(role) ? role : [role];
//     const docs = [];

//     for (const r of roles) {
//       if (userId) {
//         docs.push({ recipientId: userId, recipientRole: r, title, message, type, link });
//       } else {
//         const users = await User.find({ role: r, isActive: { $ne: false } }).select("_id");
//         users.forEach((u) =>
//           docs.push({ recipientId: u._id, recipientRole: r, title, message, type, link })
//         );
//       }
//     }

//     if (!docs.length) return [];
//     const created = await PanelNotification.insertMany(docs);

//     try {
//       const io = getIO();
//       created.forEach((n) => io.to(`user:${n.recipientId}`).emit("new-notification", n));
//     } catch (e) {
//       // socket ready nahi, DB me save ho chuki hai
//     }
//     return created;
//   } catch (err) {
//     console.error("Notify error:", err.message);
//   }
// };

// export default notify;


import PanelNotification from "../Models/PanelNotification.js";
import User from "../Models/user.model.js";
import { getIO } from "../Services/socket.js";
import Franchise from "../Models/franchise.model.js";
import { Brand, CarModel } from "../Models/brand.model.js";

/**
 * notify({ role: "admin", title, message })                   -> sabhi active admins ko
 * notify({ role: "dealer", userId: dealerUserId, title, ... }) -> sirf us user ko
 * notify({ role: ["admin","subadmin"], title, ... })           -> dono roles ke sabhi users ko
 * userId hamesha User collection ki _id hai.
 */
const notify = async ({ role, userId = null, title, message, type = "general", link }) => {
  try {
    const roles = Array.isArray(role) ? role : [role];
    const docs = [];

    for (const r of roles) {
      if (userId) {
        docs.push({ recipientId: userId, recipientRole: r, title, message, type, link });
      } else {
        const users = await User.find({ role: r, isActive: { $ne: false } }).select("_id");
        users.forEach((u) =>
          docs.push({ recipientId: u._id, recipientRole: r, title, message, type, link })
        );
      }
    }

    if (!docs.length) return [];
    const created = await PanelNotification.insertMany(docs);

    try {
      const io = getIO();
      created.forEach((n) => io.to(`user:${n.recipientId}`).emit("new-notification", n));
    } catch (e) {
      // socket ready nahi, DB me save ho chuki hai
    }
    return created;
  } catch (err) {
    console.error("Notify error:", err.message);
  }
};

/**
 * Car ka naam: "2019 Maruti Swift VXI" (brand/model nahi mile to car.make)
 */
export const getCarName = async (car) => {
  try {
    const [b, m] = await Promise.all([
      Brand.findById(car.brand).select("name").lean(),
      CarModel.findById(car.model).select("name").lean(),
    ]);
    return [car.year, b?.name, m?.name, car.variant].filter(Boolean).join(" ") || car.make || "Car";
  } catch (e) {
    return car.make || "Car";
  }
};

/**
 * Franchise ko notification: franchiseId = Franchise collection ki _id (car.franchise).
 * Franchise ke owner (User) ko bhejta hai.
 * notifyFranchise({ franchiseId: car.franchise, title, message, type, link })
 */
export const notifyFranchise = async ({ franchiseId, ...payload }) => {
  try {
    if (!franchiseId) return [];
    const f = await Franchise.findById(franchiseId).select("owner").lean();
    if (!f?.owner) return [];
    return await notify({ role: "franchise", userId: f.owner, ...payload });
  } catch (err) {
    console.error("notifyFranchise error:", err.message);
  }
};

export default notify;