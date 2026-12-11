// import express from "express";
// import http from "http";
// import cors from "cors";
// import "dotenv/config"; 
// import connectDB from "./Config/db.js";
// import adminRoutes from "./Routes/admin.routes.js";
// import subadminRoutes from "./Routes/subadmin.routes.js";
// import dealerRoutes from "./Routes/dealer.routes.js";
// import franchiseRoutes from "./Routes/franchise.routes.js";
// import inspectionRoutes from "./Routes/inspection.routes.js"
// import userRoutes from "./Routes/user.routes.js";
// import authRoutes from "./Routes/auth.routes.js";
// import { initSocket } from "./Services/socket.js"; 
// import "./jobs/expireListings.js"; // agar jobs folder server.js ke saath hai
// import notificationRoutes from "./Routes/notification.routes.js";

// const app = express();
// const server = http.createServer(app);
// const PORT = process.env.PORT || 3010;
 
// connectDB();
 
// app.use(cors({ origin: "*", methods: "*"}));

// // ✅ UPDATE: Yahan limit badhayi gayi hai (Base64 images ke liye)
// // app.use(express.json({ limit: '50mb' })); 
// // app.use(express.urlencoded({ limit: '50mb', extended: true }));
// app.use(express.json({ limit: '200mb' })); 
// app.use(express.urlencoded({ limit: '200mb', extended: true }));


// app.use("/api/v1/admin", adminRoutes);
// app.use("/api/v1/subadmin", subadminRoutes);
// app.use("/api/v1/dealer", dealerRoutes);
// app.use("/api/v1/franchise", franchiseRoutes);
// app.use("/api/v1/inspection", inspectionRoutes);
// app.use("/api/v1/user", userRoutes);
// app.use("/api/v1/auth", authRoutes);
// app.use("/api/v1/notifications", notificationRoutes);

// app.get('/api/proxy-image', async (req, res) => {
//   try {
//     const { url } = req.query;
//     const response = await fetch(url);
//     const buffer = await response.arrayBuffer();
//     const contentType = response.headers.get('content-type') || 'image/jpeg';
//     res.set('Content-Type', contentType);
//     res.set('Access-Control-Allow-Origin', '*');
//     res.send(Buffer.from(buffer));
//   } catch (err) {
//     res.status(500).send('Image fetch failed');
//   }
// });
 



// app.use((err, req, res, next) => {
//   const statusCode = err.statusCode || 500;
//   const message = err.message || "Internal Server Error";

//   // Ab ye HTML nahi, JSON bhejega
//   return res.status(statusCode).json({
//     success: false,
//     message: message,
//     // errors: err.errors || []
//   });
// });

// initSocket(server);
 
// server.listen(PORT, () => {
//   console.log("🚀 Server + Socket running on", PORT);
// });


import express from "express";
import http from "http";
import cors from "cors";
import "dotenv/config"; 
import connectDB from "./Config/db.js";
import adminRoutes from "./Routes/admin.routes.js";
import subadminRoutes from "./Routes/subadmin.routes.js";
import dealerRoutes from "./Routes/dealer.routes.js";
import franchiseRoutes from "./Routes/franchise.routes.js";
import inspectionRoutes from "./Routes/inspection.routes.js"
import userRoutes from "./Routes/user.routes.js";
import authRoutes from "./Routes/auth.routes.js";
import { initSocket } from "./Services/socket.js"; 
import "./jobs/expireListings.js"; // agar jobs folder server.js ke saath hai
import notificationRoutes from "./Routes/notification.routes.js";
import { authenticate } from "./Middleware/auth.js"; // <-- apna sahi path/naam

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 3010;
 
connectDB();
 
app.use(cors({ origin: "*", methods: "*"}));

// ✅ UPDATE: Yahan limit badhayi gayi hai (Base64 images ke liye)
// app.use(express.json({ limit: '50mb' })); 
// app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(express.json({ limit: '200mb' })); 
app.use(express.urlencoded({ limit: '200mb', extended: true }));


app.use("/api/v1/admin", adminRoutes);
app.use("/api/v1/subadmin", subadminRoutes);
app.use("/api/v1/dealer", dealerRoutes);
app.use("/api/v1/franchise", franchiseRoutes);
app.use("/api/v1/inspection", inspectionRoutes);
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/notifications", authenticate, notificationRoutes);

app.get('/api/proxy-image', async (req, res) => {
  try {
    const { url } = req.query;
    const response = await fetch(url);
    const buffer = await response.arrayBuffer();
    const contentType = response.headers.get('content-type') || 'image/jpeg';
    res.set('Content-Type', contentType);
    res.set('Access-Control-Allow-Origin', '*');
    res.send(Buffer.from(buffer));
  } catch (err) {
    res.status(500).send('Image fetch failed');
  }
});
 



app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  // Ab ye HTML nahi, JSON bhejega
  return res.status(statusCode).json({
    success: false,
    message: message,
    // errors: err.errors || []
  });
});

initSocket(server);
 
server.listen(PORT, () => {
  console.log("🚀 Server + Socket running on", PORT);
});