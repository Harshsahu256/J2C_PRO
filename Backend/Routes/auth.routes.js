
import express from 'express';
import upload from "../Middleware/multer.middleware.js";

import { authenticate, isUser } from '../Middleware/auth.js';
import { createUserCarListing, deleteUserProfile, getUserProfile, updateUserPassword, updateUserProfile } from '../Controllers/userController.js';
import { loginAdmin, registerAdmin } from '../Controllers/adminAuthController.js';
import { commonLogin, loginUser, registerUser } from '../Controllers/authController.js';
import { sendInquiry } from '../Controllers/inquiryController.js';
import { createState ,
    getAllStates,
  updateState,
  deleteState,
  createCity,
  getAllCities,
  getCitiesByState,
  deleteCity,} from '../Controllers/locationDataController.js';
const router = express.Router();



router.post("/login", commonLogin);

// STATE
router.post("/state", createState);
router.get("/state", getAllStates);
router.put("/state/:id", updateState);
router.delete("/state/:id", deleteState);

// CITY
router.post("/city", createCity);
router.get("/city", getAllCities);
router.get("/city/by-state/:stateId", getCitiesByState);
router.delete("/city/:id", deleteCity);

export default router;