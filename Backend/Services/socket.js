// import { Server } from "socket.io";
 
// let io;
 
// export const initSocket = (server) => {
//   io = new Server(server, {
//     cors: { origin: "*" }
//   });
 
//   io.use((socket, next) => {
//     const userId = socket.handshake.auth?.userId;
//     if (!userId) return next(new Error("Unauthorized"));
//     socket.userId = userId;
//     next();
//   });
 
//   io.on("connection", (socket) => {
//     console.log("🟢 Socket connected:", socket.userId);
 
//     socket.on("joinDealRoom", (dealId) => {
//       socket.join(dealId);
//       console.log("Joined deal room:", dealId);
//     });
//   });
// };
 
// export const getIO = () => {
//   if (!io) throw new Error("Socket not initialized");
//   return io;
// };


import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import User from "../Models/user.model.js";

let io;

export const initSocket = (server) => {
  io = new Server(server, { cors: { origin: "*" } });

  io.use(async (socket, next) => {
    const { token, userId } = socket.handshake.auth || {};

    // Naya flow (panels): JWT verify
    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.userId).select("_id role isActive");
        if (!user || user.isActive === false) return next(new Error("Unauthorized"));
        socket.userId = String(user._id);
        socket.role = user.role;
        socket.verified = true;
        return next();
      } catch (e) {
        return next(new Error("Unauthorized"));
      }
    }

    // Purana flow (deal room wale clients): sirf userId
    if (!userId) return next(new Error("Unauthorized"));
    socket.userId = userId;
    socket.verified = false;
    next();
  });

  io.on("connection", (socket) => {
    console.log("🟢 Socket connected:", socket.userId);

    // notification room sirf verified token wale users ko
    if (socket.verified) socket.join(`user:${socket.userId}`);

    socket.on("joinDealRoom", (dealId) => {
      socket.join(dealId);
      console.log("Joined deal room:", dealId);
    });
  });
};

export const getIO = () => {
  if (!io) throw new Error("Socket not initialized");
  return io;
};