// import express from "express";
// import PanelNotification from "../Models/PanelNotification.js";
// import notify from "../utils/notify.js"; // folder ka case apne project ke hisaab se (Utils / utils)

// const router = express.Router();

// router.get("/", async (req, res) => {
//   try {
//     const filter = { recipientId: req.user.id };
//     const notifications = await PanelNotification.find(filter).sort({ createdAt: -1 }).limit(30);
//     const unreadCount = await PanelNotification.countDocuments({ ...filter, isRead: false });
//     res.json({ success: true, notifications, unreadCount });
//   } catch (err) {
//     console.error("Notification route error:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// });

// // TEMP: test ke baad delete kar dena
// router.post("/test", async (req, res) => {
//   try {
//     await notify({
//       role: req.user.role,
//       title: "Test Notification",
//       message: "Bell test: ye real-time aani chahiye",
//       link: "/",
//     });
//     res.json({ success: true });
//   } catch (err) {
//     console.error("Test route error:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// });

// // :id wale route se pehle rakhna
// router.patch("/read-all", async (req, res) => {
//   try {
//     await PanelNotification.updateMany({ recipientId: req.user.id, isRead: false }, { isRead: true });
//     res.json({ success: true });
//   } catch (err) {
//     console.error("Notification route error:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// });

// router.patch("/:id/read", async (req, res) => {
//   try {
//     await PanelNotification.findOneAndUpdate(
//       { _id: req.params.id, recipientId: req.user.id },
//       { isRead: true }
//     );
//     res.json({ success: true });
//   } catch (err) {
//     console.error("Notification route error:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// });

// export default router;



// // Note: TESTING FOR NOTIFICATIONS


// import express from "express";
// import PanelNotification from "../Models/PanelNotification.js";

// const router = express.Router();

// router.get("/", async (req, res) => {
//   try {
//     const filter = { recipientId: req.user.id };
//     const notifications = await PanelNotification.find(filter).sort({ createdAt: -1 }).limit(30);
//     const unreadCount = await PanelNotification.countDocuments({ ...filter, isRead: false });
//     res.json({ success: true, notifications, unreadCount });
//   } catch (err) {
//     console.error("Notification route error:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// });

// // :id wale route se pehle rakhna
// router.patch("/read-all", async (req, res) => {
//   try {
//     await PanelNotification.updateMany({ recipientId: req.user.id, isRead: false }, { isRead: true });
//     res.json({ success: true });
//   } catch (err) {
//     console.error("Notification route error:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// });

// router.patch("/:id/read", async (req, res) => {
//   try {
//     await PanelNotification.findOneAndUpdate(
//       { _id: req.params.id, recipientId: req.user.id },
//       { isRead: true }
//     );
//     res.json({ success: true });
//   } catch (err) {
//     console.error("Notification route error:", err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// });

// export default router;



import express from "express";
import PanelNotification from "../Models/PanelNotification.js";

const router = express.Router();

// GET /?page=1&limit=30&unread=true
// Bina query ke pehle jaisa chalta hai (latest 30), isliye bell ka code same rahega.
router.get("/", async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 30));
    const onlyUnread = req.query.unread === "true";

    const base = { recipientId: req.user.id };
    const filter = onlyUnread ? { ...base, isRead: false } : base;

    const [notifications, total, unreadCount] = await Promise.all([
      PanelNotification.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit),
      PanelNotification.countDocuments(filter),
      PanelNotification.countDocuments({ ...base, isRead: false }),
    ]);

    res.json({
      success: true,
      notifications,
      unreadCount,
      total,
      page,
      hasMore: page * limit < total,
    });
  } catch (err) {
    console.error("Notification route error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// :id wale route se pehle rakhna
router.patch("/read-all", async (req, res) => {
  try {
    await PanelNotification.updateMany({ recipientId: req.user.id, isRead: false }, { isRead: true });
    res.json({ success: true });
  } catch (err) {
    console.error("Notification route error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
});

router.patch("/:id/read", async (req, res) => {
  try {
    await PanelNotification.findOneAndUpdate(
      { _id: req.params.id, recipientId: req.user.id },
      { isRead: true }
    );
    res.json({ success: true });
  } catch (err) {
    console.error("Notification route error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;