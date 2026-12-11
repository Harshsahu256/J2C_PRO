import express from "express";

import { authenticate, isinspection } from "../Middleware/auth.js";
import upload from "../Middleware/multer.middleware.js";
import {
  getinspectionDashboardStats,
  getInspectionProfile,
  getinspectionTasks,
  getMyCompletedinspections,
  submitCarinspectionForm,
} from "../Controllers/inspectionController.js";
import { commonLogin } from "../Controllers/authController.js";

const router = express.Router();

router.post("/login", commonLogin);

router.use(authenticate, isinspection);

// Sirf inspection apni assigned gaadiyan dekh sakega
// Route: /api/inspection/profile
router.get("/profile", getInspectionProfile);

router.get("/my-tasks", getinspectionTasks);

router.post("/submit-report", upload.any(), submitCarinspectionForm);
// Dashboard stats route
router.get("/dashboard-stats", getinspectionDashboardStats);

router.get("/inspection/completed", getMyCompletedinspections);

export default router;
