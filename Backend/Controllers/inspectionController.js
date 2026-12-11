

 
// import Car from "../Models/car.model.js";
// import Inspection from "../Models/inspection.model.js";
// import User from "../Models/user.model.js";
// import { uploadFileToSpaces } from "../Services/s3Service.js";
// import { ApiError } from "../Utils/apiError.js";
// import puppeteer from "puppeteer";
// import mongoose from "mongoose";
//  import { sendMessage } from "../Utils/otpUtils.js";
// import { Brand, CarModel } from "../Models/brand.model.js";
// import Franchise from "../Models/franchise.model.js";

// //======================inspection====================
// export const createFranchiseinspection = async (req, res, next) => {
//     try {
//         const { fullName, email, phone, password, pincode } = req.body;
//         const loggedInFranchiseId = req.user.franchiseId; // Token से मिलेगा
 
//         // चेक करें कि ईमेल पहले से तो नहीं है
//         const exists = await User.findOne({ email });
//         if (exists) throw new ApiError(400, "Email already exists");
 
//         // नया यूजर बनाएँ जिसका रोल 'inspection' हो और वो इस Franchise से जुड़ा हो
 
//          // 🖼 Upload profile image to Spaces
//     let profileImage = null;
//     if (req.file) {
//       profileImage = await uploadFileToSpaces(req.file, "inspections");
//     }
 
//         const inspection = await User.create({
//             fullName,
//             email,
//             phone,
//             password,
//             pincode,
//             role: 'inspection',
//             franchiseId: loggedInFranchiseId ,// 👈 Link to this specific franchise
//             profileImage,
//         });
 
//         res.status(201).json({
//             success: true,
//             message: "inspection created successfully for your franchise",
//             data: { id: inspection._id, fullName: inspection.fullName, email: inspection.email }
//         });
//     } catch (err) { next(err); }
// };
// //======================inspection updated inspection API///////////////////
// export const updateFranchiseinspection = async (req, res, next) => {
//   try {
//     const inspectionId = req.params.id;
//     const loggedInFranchiseId = req.user.franchiseId;
 
//     const { fullName, phone, pincode } = req.body;
 
//     // 🔍 inspection check
//     const inspection = await User.findOne({
//       _id: inspectionId,
//       role: "inspection",
//       franchiseId: loggedInFranchiseId,
//     });
 
//     if (!inspection) {
//       throw new ApiError(404, "inspection not found for your franchise");
//     }
 
//     // 🖼 Profile Image Update
//     if (req.file) {
//       inspection.profileImage = await uploadFileToSpaces(
//         req.file,
//         "inspections"
//       );
//     }
 
//     // ✏ Update fields
//     if (fullName) inspection.fullName = fullName;
//     if (phone) inspection.phone = phone;
//     if (pincode) inspection.pincode = pincode;
 
//     await inspection.save();
 
//     res.status(200).json({
//       success: true,
//       message: "inspection updated successfully",
//       data: inspection,
//     });
//   } catch (err) {
//     next(err);
//   }
// };
 
// //======================inspection DELETE inspection API///////////////////
// export const deleteFranchiseinspection = async (req, res, next) => {
//   try {
//     const inspectionId = req.params.id;
//     const loggedInFranchiseId = req.user.franchiseId;
 
//     const inspection = await User.findOneAndDelete({
//       _id: inspectionId,
//       role: "inspection",
//       franchiseId: loggedInFranchiseId,
//     });
 
//     if (!inspection) {
//       throw new ApiError(404, "inspection not found for your franchise");
//     }
 
//     res.status(200).json({
//       success: true,
//       message: "inspection deleted successfully",
//     });
//   } catch (err) {
//     next(err);
//   }
// };
 
 
 
// // =========================================================================
// // 2. FRANCHISE: Get All My inspections (सिर्फ अपने वाले)
 
// export const getMyinspections = async (req, res, next) => {
//     try {
//         const franchiseId = req.user.franchiseId;
 
//         if (!franchiseId) {
//             throw new ApiError(403, "Franchise access required");
//         }
 
//         const inspections = await User.find({
//             role: "inspection",
//             franchiseId
//         }).select("franchiseId fullName email phone pincode createdAt profileImage                   ");
 
//         res.status(200).json({
//             success: true,
//             message: "Franchise inspections fetched successfully",
//             totalinspections: inspections.length,
//             data: inspections
//         });
 
//     } catch (err) {
//         next(err);
//     }
// };
 
 
// // STEP 1: FRANCHISE - Schedule inspection
 
// export const scheduleinspection = async (req, res, next) => {
//     try {
//         const { carId, date, time } = req.body;
//         const car = await Car.findById(carId);
       
//         if (!car) throw new ApiError(404, "Car not found");
 
//           // ❌ Already in inspection flow
//     if (['scheduled', 'user_accepted', 'assigned', 'completed'].includes(car.inspectionStatus)) {
//       throw new ApiError(400, "inspection already exists for this car");
//     }
 
//     // 🔐 Franchise ownership check
//     if (String(car.franchise) !== String(req.user.franchiseId)) {
//       throw new ApiError(403, "You cannot schedule inspection for this car");
//     }
 
 
//         car.inspectionStatus = 'scheduled';
//         car.scheduledDate = date;
//         car.scheduledTime = time;
//         await car.save();
 
//         // यहाँ Notification logic आएगा (User को बताना कि टाइम फिक्स हुआ है)
//         res.status(200).json({ success: true, message: "inspection scheduled. Waiting for user to accept." });
//     } catch (err) { next(err); }
// };
 
// // export const respondToSchedule = async (req, res, next) => {
// //     try {
// //         const { carId, action, rejectionReason } = req.body; // Action: 'accept' or 'reject'
       
// //         const car = await Car.findById(carId);
 
// //         if (!car) {
// //             return next(new ApiError(404, "Car listing not found"));
// //         }
 
// //         // 🔐 Ownership validation
// //         if (String(car.listedBy) !== String(req.user.id)) {
// //             return next(new ApiError(403, "You cannot respond to this inspection"));
// //         }
 
// //         // Check if current status is scheduled
// //         if (car.inspectionStatus !== 'scheduled') {
// //             return next(new ApiError(400, "There is no active schedule to respond to"));
// //         }
 
// //         if (action === 'accept') {
// //             car.inspectionStatus = 'user_accepted';
// //             // Status update ho gaya, ab assigned inspector ko notify kiya ja sakta hai
// //         }
// //         else if (action === 'reject') {
// //             // Agar reject kiya, toh status ko 'pending' kar dete hain
// //             // taaki Admin/Franchise naya time set kar sake
// //             car.inspectionStatus = 'pending';
           
// //             // Purana scheduled data clear karna zaroori hai
// //             car.scheduledDate = null;
// //             car.scheduledTime = null;
           
// //             // Optional: Aap rejection reason bhi store kar sakte hain track karne ke liye
// //             car.rejectionReason = rejectionReason || "Seller rejected the scheduled time";
// //         }
// //         else {
// //             return next(new ApiError(400, "Invalid action. Use 'accept' or 'reject'"));
// //         }
 
// //         await car.save();
 
// //         res.status(200).json({
// //             success: true,
// //             message: `Inspection schedule ${action === 'accept' ? 'accepted' : 'rejected and reset'}.`,
// //             status: car.inspectionStatus
// //         });
 
// //     } catch (err) {
// //         next(err);
// //     }
// // };
 
// // STEP 3: FRANCHISE - Assign inspection to Accepted Task


// export const respondToSchedule = async (req, res, next) => {
//   try {
//     const { carId, action, rejectionReason } = req.body; // 'accept' or 'reject'

//     const car = await Car.findById(carId);
//     if (!car) {
//       return next(new ApiError(404, "Car listing not found"));
//     }

//     // Ownership validation
//     if (String(car.listedBy) !== String(req.user.id)) {
//       return next(new ApiError(403, "You cannot respond to this inspection"));
//     }

//     if (car.inspectionStatus !== "scheduled") {
//       return next(new ApiError(400, "There is no active schedule to respond to"));
//     }

//     if (action === "accept") {
//       car.inspectionStatus = "user_accepted";
//     } else if (action === "reject") {
//       car.inspectionStatus = "pending";
//       car.scheduledDate = null;
//       car.scheduledTime = null;
//       car.rejectionReason = rejectionReason || "Seller rejected the scheduled time";
//     } else {
//       return next(new ApiError(400, "Invalid action. Use 'accept' or 'reject'"));
//     }

//     await car.save();

//     // ===========================
//     // WHATSAPP: FRANCHISE OWNER KO "fr_schedule_response"
//     // Template: {{1}} ke seller ne inspection schedule {{2}} kiya.
//     // Fail hone par bhi response nahi rukega
//     // ===========================
//     try {
//       const [brandDoc, modelDoc, franchise] = await Promise.all([
//         Brand.findById(car.brand).select("name").lean(),
//         CarModel.findById(car.model).select("name").lean(),
//         Franchise.findById(car.franchise).select("owner").lean(),
//       ]);

//       const owner = franchise?.owner
//         ? await User.findById(franchise.owner).select("phone").lean()
//         : null;

//       const carName =
//         [car.year, brandDoc?.name, modelDoc?.name, car.variant]
//           .filter(Boolean)
//           .join(" ") ||
//         car.make ||
//         "Car";

//       if (owner?.phone) {
//         sendMessage(
//           owner.phone,
//           "fr_schedule_response",
//           {
//             field_1: carName, // {{1}} = car
//             field_2: action,  // {{2}} = accept / reject
//           },
//           String(req.user.id)
//         ).catch((e) => console.error("fr_schedule_response WhatsApp error:", e.message));
//       } else {
//         console.warn("fr_schedule_response: franchise owner ka phone nahi mila");
//       }
//     } catch (e) {
//       console.error("fr_schedule_response WhatsApp prep error:", e.message);
//     }

//     res.status(200).json({
//       success: true,
//       message: `Inspection schedule ${action === "accept" ? "accepted" : "rejected and reset"}.`,
//       status: car.inspectionStatus,
//     });
//   } catch (err) {
//     next(err);
//   }
// };


// export const assigninspection = async (req, res, next) => {
//     try {
//         const { carId, inspectionId } = req.body;
 
       
       
//         const car = await Car.findById(carId);
//         if (car.inspectionStatus !== 'user_accepted') {
//             throw new ApiError(400, "User must accept the schedule first.");
//         }
 
//         const inspection = await User.findOne({ _id: inspectionId, role: 'inspection', franchiseId: req.user.franchiseId });
//         if (!inspection) throw new ApiError(404, "inspection not found or invalid role.");
 
//         car.assignedinspection = inspectionId;
//         car.inspectionStatus = 'assigned';
//         await car.save();
 
//         res.status(200).json({ success: true, message: "inspection assigned. Seller can now see inspection details." });
//     } catch (err) { next(err); }
// };
 
// // STEP 4: inspection - Get My Tasks
// export const getinspectionTasks = async (req, res, next) => {
//     try {
//         const tasks = await Car.find({
//             assignedinspection: req.user.id,
//             inspectionStatus: 'assigned'
//         }).select("brand model  variant year scheduledDate scheduledTime city pincode images sellerName sellerMobile")
//            .populate("city", "name")
//            .populate("model", "name")
//            .populate("brand", "name")
 
//         res.status(200).json({ success: true, data: tasks });
//     } catch (err) { next(err); }
// };
 
 

 
 
 
 
 
 
// export const submitCarinspectionForm = async (req, res, next) => {
//     const uploadedUrls = []; 

//     try {
//         if (!req.body) {
//             return res.status(400).json({ success: false, message: "No data received" });
//         }

//         let { taskId, odometerReading, inspectionData } = req.body;
//         const files = req.files; // multer.any() ki wajah se array milega

//         if (!taskId || !inspectionData) {
//             return res.status(400).json({ success: false, message: "Required data missing" });
//         }

//         const inspectorId = req.user?.id; 
//         const franchiseId = req.user?.franchiseId; 
//         const data = JSON.parse(inspectionData);

//         // 🖼️ PHOTOS PROCESS LOGIC
//         if (files && files.length > 0) {
//             for (const file of files) {
//                 // frontend mein fieldname hi partId hai (e.g. "front_bumper")
//                 const partId = file.fieldname; 

//                 if (data[partId]) {
//                     // S3/Spaces pe upload karein
//                     const s3Url = await uploadFileToSpaces(file, `inspections/${taskId}`);
                    
//                     // DB Object ke andar image URL set karein
//                     data[partId].image = s3Url; 
//                     uploadedUrls.push(s3Url);
//                 }
//             }
//         }

//         // Analytics / Score calculation
//         let okCount = 0;
//         let totalProcessed = 0;
//         Object.values(data).forEach((part) => {
//             if (part && typeof part === 'object' && part.status) {
//                 if (part.status === "ok") okCount++;
//                 totalProcessed++;
//             }
//         });
//         const calculatedScore = totalProcessed > 0 ? ((okCount / totalProcessed) * 10).toFixed(1) : 0;

//         // SAVE TO DB
//         const inspectionReport = await Inspection.create({
//             car: taskId,
//             franchise: franchiseId || null, 
//             inspection: inspectorId,
//             inspectionName: req.user?.fullName || "Inspection Officer",
//             inspectionDate: new Date(),
//             inspectionData: data, // Ab isme image URLs honge
//             odometerReading: odometerReading || 0,
//             summary: { 
//                 totalParts: totalProcessed, 
//                 okParts: okCount, 
//                 notOkParts: totalProcessed - okCount 
//             },
//             overallScore: calculatedScore,
//             status: "submitted"
//         });

//         // UPDATE CAR STATUS
//         await Car.findByIdAndUpdate(taskId, {
//             kmDriven: odometerReading || 0,
//             inspectionStatus: "completed",
//             status: "approved",
//             inspectionReport: inspectionReport._id,
//             overallScore: calculatedScore
//         });

//         res.status(201).json({
//             success: true,
//             message: "Report submitted successfully!",
//             reportId: inspectionReport._id
//         });

//     } catch (err) {
//         console.error("Submission Error:", err);
//         // Rollback uploaded files if error occurs
//         for (const url of uploadedUrls) {
//             await deleteFileFromSpaces(url).catch(e => console.error("Rollback failed:", e));
//         }
//         next(err);
//     }
// };


// // controllers/inspection.controller.js mein neeche add karo

// // async function generateAndUploadPdf(carId, reportId, carData) {
// //     let browser;
// //     try {
// //         const FRONTEND_BASE_URL = process.env.FRONTEND_BASE_URL;

// //         // Frontend ka report page URL
// //         // Aapke frontend pe ek dedicated print page hona chahiye
// //         const reportUrl = `${FRONTEND_BASE_URL}/inspection/print/${carId}`;

// //         browser = await puppeteer.launch({
// //             headless: "new",
// //             args: [
// //                 "--no-sandbox",
// //                 "--disable-setuid-sandbox",
// //                 "--disable-dev-shm-usage",
// //             ],
// //         });

// //         const page = await browser.newPage();

// //         // Page load karo — network idle ka wait karo (images load hon)
// //         await page.goto(reportUrl, {
// //             waitUntil: "networkidle0",
// //             timeout: 60000,
// //         });

// //         // PDF generate karo
// //         const pdfBuffer = await page.pdf({
// //             format: "A4",
// //             printBackground: true,
// //             margin: { top: "0mm", bottom: "0mm", left: "0mm", right: "0mm" },
// //         });

// //         await browser.close();
// //         browser = null;

// //         // Spaces pe upload karo
// //         const fileName = `inspection-reports/${reportId}.pdf`;
// //         const file = {
// //             buffer: pdfBuffer,
// //             originalname: `Report_${carData?.registrationNumber || carId}.pdf`,
// //             mimetype: "application/pdf",
// //         };

// //         const pdfUrl = await uploadFileToSpaces(file, "inspection-reports");

// //         // Car model mein save karo
// //         await Car.findByIdAndUpdate(carId, {
// //             $set: { pdfReportUrl: pdfUrl }
// //         });

// //         console.log(`✅ PDF generated and saved: ${pdfUrl}`);
// //         return pdfUrl;

// //     } catch (err) {
// //         console.error("❌ PDF generation error:", err.message);
// //         if (browser) await browser.close();
// //         throw err;
// //     }
// // }



 
// export const approveAndMakeLive = async (req, res, next) => {
//     try {
//         const { carId, qualityRating } = req.body;
//         const car = await Car.findById(carId);
 
//         car.status = 'live';
//         car.qualityRating = qualityRating; // Franchise report देख कर रेटिंग देगा
//         car.liveDate = new Date();
//         car.liveBy = req.user.id;
//         await car.save();
 
//         res.status(200).json({ success: true, message: "Car is now LIVE for buyers." });
//     } catch (err) { next(err); }
// };
 
// export const getMyPendinginspections = async (req, res, next) => {
//     try {
//         const userId = req.user.id;
 
//         // वैसी कारें ढूंढो जो इस यूजर की हैं और जिनका स्टेटस 'scheduled' है
//         const cars = await Car.find({
//             listedBy: userId,
//             inspectionStatus: 'scheduled'
//         }).select("make model year scheduledDate scheduledTime inspectionStatus");
 
//         res.status(200).json({
//             success: true,
//             message: "Pending inspection schedules fetched",
//             data: cars
//         });
//     } catch (err) {
//         next(err);
//     }
// };
 
// // जब इंस्पेक्टर असाइन हो जाए, तब उसकी प्रोफाइल सेलर को दिखाने के लिए
// export const getAssignedinspectionDetails = async (req, res, next) => {
//     try {
//         const { carId } = req.params;
//         const car = await Car.findById(carId)
//             .populate("assignedinspection", "fullName phone profileImage");
 
//         if (!car || car.inspectionStatus !== 'assigned') {
//             return res.status(400).json({ message: "inspection not assigned yet or car not found" });
//         }
 
//         res.status(200).json({
//             success: true,
//             data: car.assignedinspection // इसमें नाम, नंबर और फोटो होगी
//         });
//     } catch (err) { next(err); }
// };


// export const getMyCompletedinspections = async (req, res, next) => {
//     try {
//         const inspectionId = req.user.id;
 
//         const cars = await Car.find({
//             assignedinspection: inspectionId,
//             inspectionStatus: 'completed'
//         })
//         .populate("inspectionReport")
//               .populate("model", "name")
//       .populate("brand", "name") // Detailed report ke liye
//         .select("make model roadTaxPaid roadTaxValidity cngLpgFitmentInRC insuranceType duplicateKey registrationState insuranceExpiry insuranceMismatch rcAvailable variant year city kmDriven fuelType transmission registrationNumber images inspectionReport inspectionStatus overallScore inspectionSummary");
 
//         res.status(200).json({
//             success: true,
//             message: "Your completed inspections fetched successfully",
//             data: cars
//         });
//     } catch (err) {
//         next(err);
//     }
// };
   
 
// // 🔐 inspection – Get my completed inspections
 
// // export const getMyCompletedinspections = async (req, res, next) => {
// //     try {
// //         const inspectionId = req.user.id;
 
// //         const cars = await Car.find({
// //             assignedinspection: inspectionId,
// //             inspectionStatus: 'completed'
// //         })
// //         .populate("inspectionReport")
// //         .select("make model year city kmDriven fuelType  registrationNumber  images inspectionReport inspectionStatus");
 
// //         res.status(200).json({
// //             success: true,
// //             message: "Your completed inspections fetched",
// //             data: cars
// //         });
// //     } catch (err) {
// //         next(err);
// //     }
// // };
// // export const getMyCompletedinspections = async (req, res, next) => {
// //     try {
// //         const inspectionId = req.user.id;
 
// //         const cars = await Car.find({
// //             assignedinspection: inspectionId,
// //             inspectionStatus: 'completed'
// //         })
// //         .populate("inspectionReport") // Detailed report ke liye
// //         .populate("model", "name")   // 👈 add this
// // .populate("city", "name")    // 👈 add this
// // .populate("brand", "name")   // 👈 add this
// //         .select("brand model roadTaxPaid roadTaxValidity cngLpgFitmentInRC insuranceType duplicateKey registrationState insuranceExpiry insuranceMismatch rcAvailable variant year city kmDriven fuelType transmission registrationNumber images inspectionReport inspectionStatus overallScore inspectionSummary");
 
// //         res.status(200).json({
// //             success: true,
// //             message: "Your completed inspections fetched successfully",
// //             data: cars
// //         });
// //     } catch (err) {
// //         next(err);
// //     }
// // };
   
 
// // export const getCompletedinspectionsForFranchise = async (req, res, next) => {
// //     try {
// //         const franchiseId = req.user.franchiseId;
 
// //         const cars = await Car.find({
// //             franchise: franchiseId,
// //             inspectionStatus: 'completed'
// //         })
// //         .populate("inspectionReport")
// //         .populate("assignedinspection", "fullName phone")
// //         .select("make model year city price inspectionStatus inspectionReport");
 
// //         res.status(200).json({
// //             success: true,
// //             message: "Completed inspections fetched successfully",
// //             data: cars
// //         });
// //     } catch (err) {
// //         next(err);
// //     }
// // };
// export const getCompletedinspectionsForFranchise = async (req, res, next) => {
//     try {
//         const franchiseId = req.user.franchiseId;
 
//         const cars = await Car.find({
//             franchise: franchiseId,
//             inspectionStatus: 'completed'
//         })
//         .populate("inspectionReport")
//         .populate("assignedinspection", "fullName phone profileImage") // Inspector details
//      .select("make model variant year city kmDriven price registrationNumber fuelType inspectionStatus inspectionReport assignedinspection overallScore inspectionSummary pdfReportUrl");
//         res.status(200).json({
//             success: true,
//             message: "Completed inspections fetched successfully",
//             total: cars.length,
//             data: cars
//         });
//     } catch (err) {
//         next(err);
//     }
// };                                                                                                
 
 
// export const getCompletedinspectionByCarId = async (req, res, next) => {
//   try {
//     const { carId } = req.params;
   
//     // Car details dhoondhna aur report ko pura kholna (populate)
//     const car = await Car.findById(carId)
//       .populate({
//         path: "inspectionReport",
//         populate: {
//           path: "inspection", // Report kisne banayi
//           select: "fullName phone email profileImage",
//         }
//       })
//       .populate("assignedinspection", "fullName phone email profileImage")
//       .populate("listedBy", "fullName email phone") // Seller info
//       .select("-__v");
 
//     if (!car || !car.inspectionReport) {
//       return res.status(404).json({
//         success: false,
//         message: "Detailed inspection report not found for this car",
//       });
//     }
 
//     res.status(200).json({
//       success: true,
//       message: "Inspection details fetched successfully",
//       data: car // Isme car.inspectionReport.inspectionData (Diagram/Table data) maujood hai
//     });
//   } catch (err) {
//     next(err);
//   }
// };
 
// // export const getinspectionDashboardStats = async (req, res, next) => {
// //     try {
// //         const inspectionId = req.user.id;
 
// //         // Ek saath saare counts nikalne ke liye Promise.all ka use karenge
// //         const [totalTasks, pendingTasks, completedTasks] = await Promise.all([
// //             Car.countDocuments({ assignedinspection: inspectionId }),
// //             Car.countDocuments({ assignedinspection: inspectionId, inspectionStatus: 'assigned' }),
// //             Car.countDocuments({ assignedinspection: inspectionId, inspectionStatus: 'completed' }),
// //         ]);
 
// //         // Agar aapke paas "re-inspection" ka koi logic hai toh yahan filter add kar sakte hain
// //         // Abhi ke liye hum ise dummy 0 ya completed ka logic de sakte hain
// //         const reinspectionTasks = 0;
 
// //         res.status(200).json({
// //             success: true,
// //             data: {
// //                 totalTasks,
// //                 pendingTasks,
// //                 completedTasks,
// //                 reinspectionTasks
// //             }
// //         });
// //     } catch (err) {
// //         next(err);
// //     }
// // };


//  export const getinspectionDashboardStats = async (req, res, next) => {
//     try {
//         const inspectionId = req.user.id;
 
//         const [totalTasks, pendingTasks, completedTasks] = await Promise.all([
//             Car.countDocuments({ assignedinspection: inspectionId }),
//             Car.countDocuments({ assignedinspection: inspectionId, inspectionStatus: 'assigned' }),
//             Car.countDocuments({ assignedinspection: inspectionId, inspectionStatus: 'completed' }),
//         ]);
 
//         res.status(200).json({
//             success: true,
//             data: {
//                 totalTasks,
//                 pendingTasks, // Tasks yet to be started
//                 completedTasks, // Finished reports
//                 reinspectionTasks: 0 // Optional placeholder
//             }
//         });
//     } catch (err) {
//         next(err);
//     }
// };
 
 
// // inspection apni profile dekh sakega (Franchise ke dashboard mein nahi, sirf apne liye)
// export const getInspectionProfile = async (req, res, next) => {
//     try {
//         // middleware se req.user.id milega
//         const userId = req.user.id;
 
//         const user = await User.findById(userId).select("-password"); // Password return nahi karenge
 
//         if (!user) {
//             throw new ApiError(404, "User not found");
//         }
 
//         res.status(200).json({
//             success: true,
//             message: "Profile fetched successfully",
//             data: user
//         });
//     } catch (err) {
//         next(err);
//     }
// };
 
 
 
// // UserController / InspectionController
// export const requestReschedule = async (req, res, next) => {
//     try {
//         const { carId, preferredDate, preferredTime, reason } = req.body;

//         const car = await Car.findById(carId);
//         if (!car) throw new ApiError(404, "Car not found");

//         // 🔐 Security: सिर्फ कार का मालिक ही रिक्वेस्ट कर सकता है
//         if (String(car.listedBy) !== String(req.user.id)) {
//             throw new ApiError(403, "Unauthorized access");
//         }

//         // स्टेटस अपडेट करें
//         car.inspectionStatus = 'pending'; // वापस पेंडिंग में डाल दें ताकि फ्रेंचाइजी को दिखे
//         car.userPreferredDate = preferredDate; // यूजर की पसंद की तारीख
//         car.userPreferredTime = preferredTime; // यूजर की पसंद का समय
//         car.rescheduleReason = reason || "Time not suitable";

//         // पुराना शेड्यूल्ड डेटा हटा दें
//         // car.scheduledDate = null;
//         // car.scheduledTime = null;

//         await car.save();

//         res.status(200).json({ 
//             success: true, 
//             message: "Reschedule request sent to franchise. They will check and re-schedule." 
//         });
//     } catch (err) {
//         next(err);
//     }
// };

// export const getSlotAvailability = async (req, res, next) => {
//     try {
//         const { date } = req.query; // Example: 2023-10-25
//         const franchiseId = req.user.franchiseId;
 
//         if (!date) throw new ApiError(400, "Date is required");
 
//         // 1. उस फ्रैंचाइज़ के पास कुल कितने 'inspection' वाले स्टाफ हैं
//         const totalInspectors = await User.countDocuments({
//             role: 'inspection',
//             franchiseId: franchiseId
//         });
 
//         // 2. उस तारीख को किस-किस टाइम पर गाड़ियाँ शेड्यूल्ड हैं
//         const bookings = await Car.aggregate([
//             {
//                 $match: {
//                     franchise: new mongoose.Types.ObjectId(franchiseId),
//                     scheduledDate: new Date(date),
//                     inspectionStatus: { $in: ['scheduled', 'user_accepted', 'assigned'] }
//                 }
//             },
//             {
//                 $group: {
//                     _id: "$scheduledTime",
//                     count: { $sum: 1 }
//                 }
//             }
//         ]);
 
//         // bookings data format: [{_id: "10:00 AM", count: 2}, {_id: "11:30 AM", count: 1}]
       
//         res.status(200).json({
//             success: true,
//             totalInspectors,
//             bookings
//         });
//     } catch (err) { next(err); }
// };
 


 
// export const getInspectorsAvailabilityForSlot = async (req, res, next) => {
//     try {
//         const { date, time } = req.query; // गाड़ी का scheduledDate और scheduledTime
//         const franchiseId = req.user.franchiseId;
 
//         // 1. अपनी फ्रैंचाइज़ के सारे इंस्पेक्टर्स लाओ
//         const allInspectors = await User.find({
//             role: 'inspection',
//             franchiseId
//         }).select("fullName phone email profileImage");
 
//         // 2. चेक करो कि इस डेट और टाइम पर कौन-कौन पहले से किसी गाड़ी पर Assign है
//         const busyCars = await Car.find({
//             franchise: franchiseId,
//             scheduledDate: new Date(date),
//             scheduledTime: time,
//             assignedinspection: { $ne: null } // जिनका असाइनमेंट हो चुका है
//         }).select("assignedinspection");
 
//         // बिजी इंस्पेक्टर्स की IDs निकालो
//         const busyInspectorIds = busyCars.map(car => car.assignedinspection.toString());
 
//         // 3. डेटा को कम्बाइन करो (isBusy फ्लैग के साथ)
//         const inspectorsWithStatus = allInspectors.map(ins => ({
//             ...ins._doc,
//             isBusy: busyInspectorIds.includes(ins._id.toString())
//         }));
 
//         res.status(200).json({ success: true, data: inspectorsWithStatus });
//     } catch (err) { next(err); }
// };
 




// // ================== ADMIN: Get All Submitted Inspections ==================
// export const getAllSubmittedInspections = async (req, res, next) => {
//   try {
//     const inspections = await Inspection.find({ status: "submitted" })
//       .populate({
//         path: "car",
//         select: "brand model registrationNumber expectedPrice images",
//         populate: [
//           { path: "brand", select: "name" },
//           { path: "model", select: "name" }
//         ]
//       })
//       .sort({ createdAt: -1 });

//     res.status(200).json({
//       success: true,
//       data: inspections
//     });
//   } catch (err) {
//     next(err);
//   }
// };



// // ============================================================
// // DOWNLOAD / VIEW INSPECTION PDF REPORT
// // ============================================================
// export const downloadInspectionPdf = async (req, res, next) => {
//   try {
//     const { id } = req.params;

//     const inspection = await Inspection.findById(id).populate({
//       path: "car",
//       populate: [{ path: "brand", select: "name" }, { path: "model", select: "name" }]
//     });

//     if (!inspection) {
//       return res.status(404).json({ success: false, message: "Inspection report not found" });
//     }

//     // 1. Agar already PDF URL save hai toh seedha uspar redirect kar do
//     if (inspection.pdfReportUrl) {
//       return res.redirect(inspection.pdfReportUrl);
//     }

//     // 2. Agar PDF nahi hai, toh ek clean JSON/Printable view return kar do
//     return res.status(200).json({
//       success: true,
//       message: "Inspection Report Data",
//       data: inspection
//     });

//   } catch (err) {
//     next(err);
//   }
// };

// import Car from "../Models/car.model.js";
// import Inspection from "../Models/inspection.model.js";
// import User from "../Models/user.model.js";
// import { uploadFileToSpaces } from "../Services/s3Service.js";
// import { ApiError } from "../Utils/apiError.js";
// import puppeteer from "puppeteer";
// import mongoose from "mongoose";
//  import { sendMessage } from "../Utils/otpUtils.js";
// import { Brand, CarModel } from "../Models/brand.model.js";
// import Franchise from "../Models/franchise.model.js";
// import notify from "../Utils/notify.js";

// // Notification me car ka naam dikhane ke liye (year brand model variant)
// const getCarName = async (car) => {
//   try {
//     const [b, m] = await Promise.all([
//       Brand.findById(car.brand).select("name").lean(),
//       CarModel.findById(car.model).select("name").lean(),
//     ]);
//     return [car.year, b?.name, m?.name, car.variant].filter(Boolean).join(" ") || car.make || "Car";
//   } catch (e) {
//     return car.make || "Car";
//   }
// };

// //======================inspection====================
// export const createFranchiseinspection = async (req, res, next) => {
//     try {
//         const { fullName, email, phone, password, pincode } = req.body;
//         const loggedInFranchiseId = req.user.franchiseId; // Token से मिलेगा
 
//         // चेक करें कि ईमेल पहले से तो नहीं है
//         const exists = await User.findOne({ email });
//         if (exists) throw new ApiError(400, "Email already exists");
 
//         // नया यूजर बनाएँ जिसका रोल 'inspection' हो और वो इस Franchise से जुड़ा हो
 
//          // 🖼 Upload profile image to Spaces
//     let profileImage = null;
//     if (req.file) {
//       profileImage = await uploadFileToSpaces(req.file, "inspections");
//     }
 
//         const inspection = await User.create({
//             fullName,
//             email,
//             phone,
//             password,
//             pincode,
//             role: 'inspection',
//             franchiseId: loggedInFranchiseId ,// 👈 Link to this specific franchise
//             profileImage,
//         });
 
//         res.status(201).json({
//             success: true,
//             message: "inspection created successfully for your franchise",
//             data: { id: inspection._id, fullName: inspection.fullName, email: inspection.email }
//         });
//     } catch (err) { next(err); }
// };
// //======================inspection updated inspection API///////////////////
// export const updateFranchiseinspection = async (req, res, next) => {
//   try {
//     const inspectionId = req.params.id;
//     const loggedInFranchiseId = req.user.franchiseId;
 
//     const { fullName, phone, pincode } = req.body;
 
//     // 🔍 inspection check
//     const inspection = await User.findOne({
//       _id: inspectionId,
//       role: "inspection",
//       franchiseId: loggedInFranchiseId,
//     });
 
//     if (!inspection) {
//       throw new ApiError(404, "inspection not found for your franchise");
//     }
 
//     // 🖼 Profile Image Update
//     if (req.file) {
//       inspection.profileImage = await uploadFileToSpaces(
//         req.file,
//         "inspections"
//       );
//     }
 
//     // ✏ Update fields
//     if (fullName) inspection.fullName = fullName;
//     if (phone) inspection.phone = phone;
//     if (pincode) inspection.pincode = pincode;
 
//     await inspection.save();
 
//     res.status(200).json({
//       success: true,
//       message: "inspection updated successfully",
//       data: inspection,
//     });
//   } catch (err) {
//     next(err);
//   }
// };
 
// //======================inspection DELETE inspection API///////////////////
// export const deleteFranchiseinspection = async (req, res, next) => {
//   try {
//     const inspectionId = req.params.id;
//     const loggedInFranchiseId = req.user.franchiseId;
 
//     const inspection = await User.findOneAndDelete({
//       _id: inspectionId,
//       role: "inspection",
//       franchiseId: loggedInFranchiseId,
//     });
 
//     if (!inspection) {
//       throw new ApiError(404, "inspection not found for your franchise");
//     }
 
//     res.status(200).json({
//       success: true,
//       message: "inspection deleted successfully",
//     });
//   } catch (err) {
//     next(err);
//   }
// };
 
 
 
// // =========================================================================
// // 2. FRANCHISE: Get All My inspections (सिर्फ अपने वाले)
 
// export const getMyinspections = async (req, res, next) => {
//     try {
//         const franchiseId = req.user.franchiseId;
 
//         if (!franchiseId) {
//             throw new ApiError(403, "Franchise access required");
//         }
 
//         const inspections = await User.find({
//             role: "inspection",
//             franchiseId
//         }).select("franchiseId fullName email phone pincode createdAt profileImage                   ");
 
//         res.status(200).json({
//             success: true,
//             message: "Franchise inspections fetched successfully",
//             totalinspections: inspections.length,
//             data: inspections
//         });
 
//     } catch (err) {
//         next(err);
//     }
// };
 
 
// // STEP 1: FRANCHISE - Schedule inspection
 
// export const scheduleinspection = async (req, res, next) => {
//     try {
//         const { carId, date, time } = req.body;
//         const car = await Car.findById(carId);
       
//         if (!car) throw new ApiError(404, "Car not found");
 
//           // ❌ Already in inspection flow
//     if (['scheduled', 'user_accepted', 'assigned', 'completed'].includes(car.inspectionStatus)) {
//       throw new ApiError(400, "inspection already exists for this car");
//     }
 
//     // 🔐 Franchise ownership check
//     if (String(car.franchise) !== String(req.user.franchiseId)) {
//       throw new ApiError(403, "You cannot schedule inspection for this car");
//     }
 
 
//         car.inspectionStatus = 'scheduled';
//         car.scheduledDate = date;
//         car.scheduledTime = time;
//         await car.save();
 
//         // यहाँ Notification logic आएगा (User को बताना कि टाइम फिक्स हुआ है)
//         res.status(200).json({ success: true, message: "inspection scheduled. Waiting for user to accept." });
//     } catch (err) { next(err); }
// };
 
// // export const respondToSchedule = async (req, res, next) => {
// //     try {
// //         const { carId, action, rejectionReason } = req.body; // Action: 'accept' or 'reject'
       
// //         const car = await Car.findById(carId);
 
// //         if (!car) {
// //             return next(new ApiError(404, "Car listing not found"));
// //         }
 
// //         // 🔐 Ownership validation
// //         if (String(car.listedBy) !== String(req.user.id)) {
// //             return next(new ApiError(403, "You cannot respond to this inspection"));
// //         }
 
// //         // Check if current status is scheduled
// //         if (car.inspectionStatus !== 'scheduled') {
// //             return next(new ApiError(400, "There is no active schedule to respond to"));
// //         }
 
// //         if (action === 'accept') {
// //             car.inspectionStatus = 'user_accepted';
// //             // Status update ho gaya, ab assigned inspector ko notify kiya ja sakta hai
// //         }
// //         else if (action === 'reject') {
// //             // Agar reject kiya, toh status ko 'pending' kar dete hain
// //             // taaki Admin/Franchise naya time set kar sake
// //             car.inspectionStatus = 'pending';
           
// //             // Purana scheduled data clear karna zaroori hai
// //             car.scheduledDate = null;
// //             car.scheduledTime = null;
           
// //             // Optional: Aap rejection reason bhi store kar sakte hain track karne ke liye
// //             car.rejectionReason = rejectionReason || "Seller rejected the scheduled time";
// //         }
// //         else {
// //             return next(new ApiError(400, "Invalid action. Use 'accept' or 'reject'"));
// //         }
 
// //         await car.save();
 
// //         res.status(200).json({
// //             success: true,
// //             message: `Inspection schedule ${action === 'accept' ? 'accepted' : 'rejected and reset'}.`,
// //             status: car.inspectionStatus
// //         });
 
// //     } catch (err) {
// //         next(err);
// //     }
// // };
 
// // STEP 3: FRANCHISE - Assign inspection to Accepted Task


// export const respondToSchedule = async (req, res, next) => {
//   try {
//     const { carId, action, rejectionReason } = req.body; // 'accept' or 'reject'

//     const car = await Car.findById(carId);
//     if (!car) {
//       return next(new ApiError(404, "Car listing not found"));
//     }

//     // Ownership validation
//     if (String(car.listedBy) !== String(req.user.id)) {
//       return next(new ApiError(403, "You cannot respond to this inspection"));
//     }

//     if (car.inspectionStatus !== "scheduled") {
//       return next(new ApiError(400, "There is no active schedule to respond to"));
//     }

//     if (action === "accept") {
//       car.inspectionStatus = "user_accepted";
//     } else if (action === "reject") {
//       car.inspectionStatus = "pending";
//       car.scheduledDate = null;
//       car.scheduledTime = null;
//       car.rejectionReason = rejectionReason || "Seller rejected the scheduled time";
//     } else {
//       return next(new ApiError(400, "Invalid action. Use 'accept' or 'reject'"));
//     }

//     await car.save();

//     // ===========================
//     // WHATSAPP: FRANCHISE OWNER KO "fr_schedule_response"
//     // Template: {{1}} ke seller ne inspection schedule {{2}} kiya.
//     // Fail hone par bhi response nahi rukega
//     // ===========================
//     try {
//       const [brandDoc, modelDoc, franchise] = await Promise.all([
//         Brand.findById(car.brand).select("name").lean(),
//         CarModel.findById(car.model).select("name").lean(),
//         Franchise.findById(car.franchise).select("owner").lean(),
//       ]);

//       const owner = franchise?.owner
//         ? await User.findById(franchise.owner).select("phone").lean()
//         : null;

//       const carName =
//         [car.year, brandDoc?.name, modelDoc?.name, car.variant]
//           .filter(Boolean)
//           .join(" ") ||
//         car.make ||
//         "Car";

//       if (owner?.phone) {
//         sendMessage(
//           owner.phone,
//           "fr_schedule_response",
//           {
//             field_1: carName, // {{1}} = car
//             field_2: action,  // {{2}} = accept / reject
//           },
//           String(req.user.id)
//         ).catch((e) => console.error("fr_schedule_response WhatsApp error:", e.message));
//       } else {
//         console.warn("fr_schedule_response: franchise owner ka phone nahi mila");
//       }
//     } catch (e) {
//       console.error("fr_schedule_response WhatsApp prep error:", e.message);
//     }

//     res.status(200).json({
//       success: true,
//       message: `Inspection schedule ${action === "accept" ? "accepted" : "rejected and reset"}.`,
//       status: car.inspectionStatus,
//     });
//   } catch (err) {
//     next(err);
//   }
// };


// export const assigninspection = async (req, res, next) => {
//     try {
//         const { carId, inspectionId } = req.body;
 
       
       
//         const car = await Car.findById(carId);
//         if (car.inspectionStatus !== 'user_accepted') {
//             throw new ApiError(400, "User must accept the schedule first.");
//         }
 
//         const inspection = await User.findOne({ _id: inspectionId, role: 'inspection', franchiseId: req.user.franchiseId });
//         if (!inspection) throw new ApiError(404, "inspection not found or invalid role.");
 
//         car.assignedinspection = inspectionId;
//         car.inspectionStatus = 'assigned';
//         await car.save();

//         // 🔔 Inspector notification: nayi inspection assign hui
//         const assignedCarName = await getCarName(car);
//         const when = [car.scheduledDate ? new Date(car.scheduledDate).toLocaleDateString("en-IN") : "", car.scheduledTime || ""].filter(Boolean).join(" ");
//         await notify({
//           role: "inspection",
//           userId: inspectionId,
//           title: "New Inspection Assigned",
//           message: `${assignedCarName} ki inspection aapko assign hui${when ? ` (${when})` : ""}`,
//           type: "inspection",
//           link: "/inspection/tasks",
//         });
 
//         res.status(200).json({ success: true, message: "inspection assigned. Seller can now see inspection details." });
//     } catch (err) { next(err); }
// };
 
// // STEP 4: inspection - Get My Tasks
// export const getinspectionTasks = async (req, res, next) => {
//     try {
//         const tasks = await Car.find({
//             assignedinspection: req.user.id,
//             inspectionStatus: 'assigned'
//         }).select("brand model  variant year scheduledDate scheduledTime city pincode images sellerName sellerMobile")
//            .populate("city", "name")
//            .populate("model", "name")
//            .populate("brand", "name")
 
//         res.status(200).json({ success: true, data: tasks });
//     } catch (err) { next(err); }
// };
 
 

 
 
 
 
 
 
// export const submitCarinspectionForm = async (req, res, next) => {
//     const uploadedUrls = []; 

//     try {
//         if (!req.body) {
//             return res.status(400).json({ success: false, message: "No data received" });
//         }

//         let { taskId, odometerReading, inspectionData } = req.body;
//         const files = req.files; // multer.any() ki wajah se array milega

//         if (!taskId || !inspectionData) {
//             return res.status(400).json({ success: false, message: "Required data missing" });
//         }

//         const inspectorId = req.user?.id; 
//         const franchiseId = req.user?.franchiseId; 
//         const data = JSON.parse(inspectionData);

//         // 🖼️ PHOTOS PROCESS LOGIC
//         if (files && files.length > 0) {
//             for (const file of files) {
//                 // frontend mein fieldname hi partId hai (e.g. "front_bumper")
//                 const partId = file.fieldname; 

//                 if (data[partId]) {
//                     // S3/Spaces pe upload karein
//                     const s3Url = await uploadFileToSpaces(file, `inspections/${taskId}`);
                    
//                     // DB Object ke andar image URL set karein
//                     data[partId].image = s3Url; 
//                     uploadedUrls.push(s3Url);
//                 }
//             }
//         }

//         // Analytics / Score calculation
//         let okCount = 0;
//         let totalProcessed = 0;
//         Object.values(data).forEach((part) => {
//             if (part && typeof part === 'object' && part.status) {
//                 if (part.status === "ok") okCount++;
//                 totalProcessed++;
//             }
//         });
//         const calculatedScore = totalProcessed > 0 ? ((okCount / totalProcessed) * 10).toFixed(1) : 0;

//         // SAVE TO DB
//         const inspectionReport = await Inspection.create({
//             car: taskId,
//             franchise: franchiseId || null, 
//             inspection: inspectorId,
//             inspectionName: req.user?.fullName || "Inspection Officer",
//             inspectionDate: new Date(),
//             inspectionData: data, // Ab isme image URLs honge
//             odometerReading: odometerReading || 0,
//             summary: { 
//                 totalParts: totalProcessed, 
//                 okParts: okCount, 
//                 notOkParts: totalProcessed - okCount 
//             },
//             overallScore: calculatedScore,
//             status: "submitted"
//         });

//         // UPDATE CAR STATUS
//         await Car.findByIdAndUpdate(taskId, {
//             kmDriven: odometerReading || 0,
//             inspectionStatus: "completed",
//             status: "approved",
//             inspectionReport: inspectionReport._id,
//             overallScore: calculatedScore
//         });

//         res.status(201).json({
//             success: true,
//             message: "Report submitted successfully!",
//             reportId: inspectionReport._id
//         });

//     } catch (err) {
//         console.error("Submission Error:", err);
//         // Rollback uploaded files if error occurs
//         for (const url of uploadedUrls) {
//             await deleteFileFromSpaces(url).catch(e => console.error("Rollback failed:", e));
//         }
//         next(err);
//     }
// };


// // controllers/inspection.controller.js mein neeche add karo

// // async function generateAndUploadPdf(carId, reportId, carData) {
// //     let browser;
// //     try {
// //         const FRONTEND_BASE_URL = process.env.FRONTEND_BASE_URL;

// //         // Frontend ka report page URL
// //         // Aapke frontend pe ek dedicated print page hona chahiye
// //         const reportUrl = `${FRONTEND_BASE_URL}/inspection/print/${carId}`;

// //         browser = await puppeteer.launch({
// //             headless: "new",
// //             args: [
// //                 "--no-sandbox",
// //                 "--disable-setuid-sandbox",
// //                 "--disable-dev-shm-usage",
// //             ],
// //         });

// //         const page = await browser.newPage();

// //         // Page load karo — network idle ka wait karo (images load hon)
// //         await page.goto(reportUrl, {
// //             waitUntil: "networkidle0",
// //             timeout: 60000,
// //         });

// //         // PDF generate karo
// //         const pdfBuffer = await page.pdf({
// //             format: "A4",
// //             printBackground: true,
// //             margin: { top: "0mm", bottom: "0mm", left: "0mm", right: "0mm" },
// //         });

// //         await browser.close();
// //         browser = null;

// //         // Spaces pe upload karo
// //         const fileName = `inspection-reports/${reportId}.pdf`;
// //         const file = {
// //             buffer: pdfBuffer,
// //             originalname: `Report_${carData?.registrationNumber || carId}.pdf`,
// //             mimetype: "application/pdf",
// //         };

// //         const pdfUrl = await uploadFileToSpaces(file, "inspection-reports");

// //         // Car model mein save karo
// //         await Car.findByIdAndUpdate(carId, {
// //             $set: { pdfReportUrl: pdfUrl }
// //         });

// //         console.log(`✅ PDF generated and saved: ${pdfUrl}`);
// //         return pdfUrl;

// //     } catch (err) {
// //         console.error("❌ PDF generation error:", err.message);
// //         if (browser) await browser.close();
// //         throw err;
// //     }
// // }



 
// export const approveAndMakeLive = async (req, res, next) => {
//     try {
//         const { carId, qualityRating } = req.body;
//         const car = await Car.findById(carId);
 
//         car.status = 'live';
//         car.qualityRating = qualityRating; // Franchise report देख कर रेटिंग देगा
//         car.liveDate = new Date();
//         car.liveBy = req.user.id;
//         await car.save();

//         // 🔔 Inspector notification: report approve hui aur car live ho gayi
//         if (car.assignedinspection) {
//           const liveCarName = await getCarName(car);
//           await notify({
//             role: "inspection",
//             userId: car.assignedinspection,
//             title: "Report Approved",
//             message: `${liveCarName} ki aapki report approve hui, car live ho gayi${qualityRating ? ` (rating: ${qualityRating})` : ""}`,
//             type: "inspection",
//             link: "/inspection/Completedinspections",
//           });
//         }

 
//         res.status(200).json({ success: true, message: "Car is now LIVE for buyers." });
//     } catch (err) { next(err); }
// };
 
// export const getMyPendinginspections = async (req, res, next) => {
//     try {
//         const userId = req.user.id;
 
//         // वैसी कारें ढूंढो जो इस यूजर की हैं और जिनका स्टेटस 'scheduled' है
//         const cars = await Car.find({
//             listedBy: userId,
//             inspectionStatus: 'scheduled'
//         }).select("make model year scheduledDate scheduledTime inspectionStatus");
 
//         res.status(200).json({
//             success: true,
//             message: "Pending inspection schedules fetched",
//             data: cars
//         });
//     } catch (err) {
//         next(err);
//     }
// };
 
// // जब इंस्पेक्टर असाइन हो जाए, तब उसकी प्रोफाइल सेलर को दिखाने के लिए
// export const getAssignedinspectionDetails = async (req, res, next) => {
//     try {
//         const { carId } = req.params;
//         const car = await Car.findById(carId)
//             .populate("assignedinspection", "fullName phone profileImage");
 
//         if (!car || car.inspectionStatus !== 'assigned') {
//             return res.status(400).json({ message: "inspection not assigned yet or car not found" });
//         }
 
//         res.status(200).json({
//             success: true,
//             data: car.assignedinspection // इसमें नाम, नंबर और फोटो होगी
//         });
//     } catch (err) { next(err); }
// };


// export const getMyCompletedinspections = async (req, res, next) => {
//     try {
//         const inspectionId = req.user.id;
 
//         const cars = await Car.find({
//             assignedinspection: inspectionId,
//             inspectionStatus: 'completed'
//         })
//         .populate("inspectionReport")
//               .populate("model", "name")
//       .populate("brand", "name") // Detailed report ke liye
//         .select("make model roadTaxPaid roadTaxValidity cngLpgFitmentInRC insuranceType duplicateKey registrationState insuranceExpiry insuranceMismatch rcAvailable variant year city kmDriven fuelType transmission registrationNumber images inspectionReport inspectionStatus overallScore inspectionSummary");
 
//         res.status(200).json({
//             success: true,
//             message: "Your completed inspections fetched successfully",
//             data: cars
//         });
//     } catch (err) {
//         next(err);
//     }
// };
   
 
// // 🔐 inspection – Get my completed inspections
 
// // export const getMyCompletedinspections = async (req, res, next) => {
// //     try {
// //         const inspectionId = req.user.id;
 
// //         const cars = await Car.find({
// //             assignedinspection: inspectionId,
// //             inspectionStatus: 'completed'
// //         })
// //         .populate("inspectionReport")
// //         .select("make model year city kmDriven fuelType  registrationNumber  images inspectionReport inspectionStatus");
 
// //         res.status(200).json({
// //             success: true,
// //             message: "Your completed inspections fetched",
// //             data: cars
// //         });
// //     } catch (err) {
// //         next(err);
// //     }
// // };
// // export const getMyCompletedinspections = async (req, res, next) => {
// //     try {
// //         const inspectionId = req.user.id;
 
// //         const cars = await Car.find({
// //             assignedinspection: inspectionId,
// //             inspectionStatus: 'completed'
// //         })
// //         .populate("inspectionReport") // Detailed report ke liye
// //         .populate("model", "name")   // 👈 add this
// // .populate("city", "name")    // 👈 add this
// // .populate("brand", "name")   // 👈 add this
// //         .select("brand model roadTaxPaid roadTaxValidity cngLpgFitmentInRC insuranceType duplicateKey registrationState insuranceExpiry insuranceMismatch rcAvailable variant year city kmDriven fuelType transmission registrationNumber images inspectionReport inspectionStatus overallScore inspectionSummary");
 
// //         res.status(200).json({
// //             success: true,
// //             message: "Your completed inspections fetched successfully",
// //             data: cars
// //         });
// //     } catch (err) {
// //         next(err);
// //     }
// // };
   
 
// // export const getCompletedinspectionsForFranchise = async (req, res, next) => {
// //     try {
// //         const franchiseId = req.user.franchiseId;
 
// //         const cars = await Car.find({
// //             franchise: franchiseId,
// //             inspectionStatus: 'completed'
// //         })
// //         .populate("inspectionReport")
// //         .populate("assignedinspection", "fullName phone")
// //         .select("make model year city price inspectionStatus inspectionReport");
 
// //         res.status(200).json({
// //             success: true,
// //             message: "Completed inspections fetched successfully",
// //             data: cars
// //         });
// //     } catch (err) {
// //         next(err);
// //     }
// // };
// export const getCompletedinspectionsForFranchise = async (req, res, next) => {
//     try {
//         const franchiseId = req.user.franchiseId;
 
//         const cars = await Car.find({
//             franchise: franchiseId,
//             inspectionStatus: 'completed'
//         })
//         .populate("inspectionReport")
//         .populate("assignedinspection", "fullName phone profileImage") // Inspector details
//      .select("make model variant year city kmDriven price registrationNumber fuelType inspectionStatus inspectionReport assignedinspection overallScore inspectionSummary pdfReportUrl");
//         res.status(200).json({
//             success: true,
//             message: "Completed inspections fetched successfully",
//             total: cars.length,
//             data: cars
//         });
//     } catch (err) {
//         next(err);
//     }
// };                                                                                                
 
 
// export const getCompletedinspectionByCarId = async (req, res, next) => {
//   try {
//     const { carId } = req.params;
   
//     // Car details dhoondhna aur report ko pura kholna (populate)
//     const car = await Car.findById(carId)
//       .populate({
//         path: "inspectionReport",
//         populate: {
//           path: "inspection", // Report kisne banayi
//           select: "fullName phone email profileImage",
//         }
//       })
//       .populate("assignedinspection", "fullName phone email profileImage")
//       .populate("listedBy", "fullName email phone") // Seller info
//       .select("-__v");
 
//     if (!car || !car.inspectionReport) {
//       return res.status(404).json({
//         success: false,
//         message: "Detailed inspection report not found for this car",
//       });
//     }
 
//     res.status(200).json({
//       success: true,
//       message: "Inspection details fetched successfully",
//       data: car // Isme car.inspectionReport.inspectionData (Diagram/Table data) maujood hai
//     });
//   } catch (err) {
//     next(err);
//   }
// };
 
// // export const getinspectionDashboardStats = async (req, res, next) => {
// //     try {
// //         const inspectionId = req.user.id;
 
// //         // Ek saath saare counts nikalne ke liye Promise.all ka use karenge
// //         const [totalTasks, pendingTasks, completedTasks] = await Promise.all([
// //             Car.countDocuments({ assignedinspection: inspectionId }),
// //             Car.countDocuments({ assignedinspection: inspectionId, inspectionStatus: 'assigned' }),
// //             Car.countDocuments({ assignedinspection: inspectionId, inspectionStatus: 'completed' }),
// //         ]);
 
// //         // Agar aapke paas "re-inspection" ka koi logic hai toh yahan filter add kar sakte hain
// //         // Abhi ke liye hum ise dummy 0 ya completed ka logic de sakte hain
// //         const reinspectionTasks = 0;
 
// //         res.status(200).json({
// //             success: true,
// //             data: {
// //                 totalTasks,
// //                 pendingTasks,
// //                 completedTasks,
// //                 reinspectionTasks
// //             }
// //         });
// //     } catch (err) {
// //         next(err);
// //     }
// // };


//  export const getinspectionDashboardStats = async (req, res, next) => {
//     try {
//         const inspectionId = req.user.id;
 
//         const [totalTasks, pendingTasks, completedTasks] = await Promise.all([
//             Car.countDocuments({ assignedinspection: inspectionId }),
//             Car.countDocuments({ assignedinspection: inspectionId, inspectionStatus: 'assigned' }),
//             Car.countDocuments({ assignedinspection: inspectionId, inspectionStatus: 'completed' }),
//         ]);
 
//         res.status(200).json({
//             success: true,
//             data: {
//                 totalTasks,
//                 pendingTasks, // Tasks yet to be started
//                 completedTasks, // Finished reports
//                 reinspectionTasks: 0 // Optional placeholder
//             }
//         });
//     } catch (err) {
//         next(err);
//     }
// };
 
 
// // inspection apni profile dekh sakega (Franchise ke dashboard mein nahi, sirf apne liye)
// export const getInspectionProfile = async (req, res, next) => {
//     try {
//         // middleware se req.user.id milega
//         const userId = req.user.id;
 
//         const user = await User.findById(userId).select("-password"); // Password return nahi karenge
 
//         if (!user) {
//             throw new ApiError(404, "User not found");
//         }
 
//         res.status(200).json({
//             success: true,
//             message: "Profile fetched successfully",
//             data: user
//         });
//     } catch (err) {
//         next(err);
//     }
// };
 
 
 
// // UserController / InspectionController
// export const requestReschedule = async (req, res, next) => {
//     try {
//         const { carId, preferredDate, preferredTime, reason } = req.body;

//         const car = await Car.findById(carId);
//         if (!car) throw new ApiError(404, "Car not found");

//         // 🔐 Security: सिर्फ कार का मालिक ही रिक्वेस्ट कर सकता है
//         if (String(car.listedBy) !== String(req.user.id)) {
//             throw new ApiError(403, "Unauthorized access");
//         }

//         // स्टेटस अपडेट करें
//         car.inspectionStatus = 'pending'; // वापस पेंडिंग में डाल दें ताकि फ्रेंचाइजी को दिखे
//         car.userPreferredDate = preferredDate; // यूजर की पसंद की तारीख
//         car.userPreferredTime = preferredTime; // यूजर की पसंद का समय
//         car.rescheduleReason = reason || "Time not suitable";

//         // पुराना शेड्यूल्ड डेटा हटा दें
//         // car.scheduledDate = null;
//         // car.scheduledTime = null;

//         await car.save();

//         res.status(200).json({ 
//             success: true, 
//             message: "Reschedule request sent to franchise. They will check and re-schedule." 
//         });
//     } catch (err) {
//         next(err);
//     }
// };

// export const getSlotAvailability = async (req, res, next) => {
//     try {
//         const { date } = req.query; // Example: 2023-10-25
//         const franchiseId = req.user.franchiseId;
 
//         if (!date) throw new ApiError(400, "Date is required");
 
//         // 1. उस फ्रैंचाइज़ के पास कुल कितने 'inspection' वाले स्टाफ हैं
//         const totalInspectors = await User.countDocuments({
//             role: 'inspection',
//             franchiseId: franchiseId
//         });
 
//         // 2. उस तारीख को किस-किस टाइम पर गाड़ियाँ शेड्यूल्ड हैं
//         const bookings = await Car.aggregate([
//             {
//                 $match: {
//                     franchise: new mongoose.Types.ObjectId(franchiseId),
//                     scheduledDate: new Date(date),
//                     inspectionStatus: { $in: ['scheduled', 'user_accepted', 'assigned'] }
//                 }
//             },
//             {
//                 $group: {
//                     _id: "$scheduledTime",
//                     count: { $sum: 1 }
//                 }
//             }
//         ]);
 
//         // bookings data format: [{_id: "10:00 AM", count: 2}, {_id: "11:30 AM", count: 1}]
       
//         res.status(200).json({
//             success: true,
//             totalInspectors,
//             bookings
//         });
//     } catch (err) { next(err); }
// };
 


 
// export const getInspectorsAvailabilityForSlot = async (req, res, next) => {
//     try {
//         const { date, time } = req.query; // गाड़ी का scheduledDate और scheduledTime
//         const franchiseId = req.user.franchiseId;
 
//         // 1. अपनी फ्रैंचाइज़ के सारे इंस्पेक्टर्स लाओ
//         const allInspectors = await User.find({
//             role: 'inspection',
//             franchiseId
//         }).select("fullName phone email profileImage");
 
//         // 2. चेक करो कि इस डेट और टाइम पर कौन-कौन पहले से किसी गाड़ी पर Assign है
//         const busyCars = await Car.find({
//             franchise: franchiseId,
//             scheduledDate: new Date(date),
//             scheduledTime: time,
//             assignedinspection: { $ne: null } // जिनका असाइनमेंट हो चुका है
//         }).select("assignedinspection");
 
//         // बिजी इंस्पेक्टर्स की IDs निकालो
//         const busyInspectorIds = busyCars.map(car => car.assignedinspection.toString());
 
//         // 3. डेटा को कम्बाइन करो (isBusy फ्लैग के साथ)
//         const inspectorsWithStatus = allInspectors.map(ins => ({
//             ...ins._doc,
//             isBusy: busyInspectorIds.includes(ins._id.toString())
//         }));
 
//         res.status(200).json({ success: true, data: inspectorsWithStatus });
//     } catch (err) { next(err); }
// };
 




// // ================== ADMIN: Get All Submitted Inspections ==================
// export const getAllSubmittedInspections = async (req, res, next) => {
//   try {
//     const inspections = await Inspection.find({ status: "submitted" })
//       .populate({
//         path: "car",
//         select: "brand model registrationNumber expectedPrice images",
//         populate: [
//           { path: "brand", select: "name" },
//           { path: "model", select: "name" }
//         ]
//       })
//       .sort({ createdAt: -1 });

//     res.status(200).json({
//       success: true,
//       data: inspections
//     });
//   } catch (err) {
//     next(err);
//   }
// };



// // ============================================================
// // DOWNLOAD / VIEW INSPECTION PDF REPORT
// // ============================================================
// export const downloadInspectionPdf = async (req, res, next) => {
//   try {
//     const { id } = req.params;

//     const inspection = await Inspection.findById(id).populate({
//       path: "car",
//       populate: [{ path: "brand", select: "name" }, { path: "model", select: "name" }]
//     });

//     if (!inspection) {
//       return res.status(404).json({ success: false, message: "Inspection report not found" });
//     }

//     // 1. Agar already PDF URL save hai toh seedha uspar redirect kar do
//     if (inspection.pdfReportUrl) {
//       return res.redirect(inspection.pdfReportUrl);
//     }

//     // 2. Agar PDF nahi hai, toh ek clean JSON/Printable view return kar do
//     return res.status(200).json({
//       success: true,
//       message: "Inspection Report Data",
//       data: inspection
//     });

//   } catch (err) {
//     next(err);
//   }
// };


// // ============================================================
////                    testing for notification
// // ============================================================

import { notifyInspectionScheduled, notifyInspectorAssigned } from "../Utils/sellerNotifications.js";
import Car from "../Models/car.model.js";
import Inspection from "../Models/inspection.model.js";
import User from "../Models/user.model.js";
import { uploadFileToSpaces } from "../Services/s3Service.js";
import { ApiError } from "../Utils/apiError.js";
import puppeteer from "puppeteer";
import mongoose from "mongoose";
 import { sendMessage } from "../Utils/otpUtils.js";
import { Brand, CarModel } from "../Models/brand.model.js";
import Franchise from "../Models/franchise.model.js";
import notify, { notifyFranchise } from "../Utils/notify.js";

// Notification me car ka naam dikhane ke liye (year brand model variant)
const getCarName = async (car) => {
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

//======================inspection====================
// export const createFranchiseinspection = async (req, res, next) => {
//     try {
//         const { fullName, email, phone, password, pincode } = req.body;
//         const loggedInFranchiseId = req.user.franchiseId; // Token से मिलेगा
 
//         // चेक करें कि ईमेल पहले से तो नहीं है
//         const exists = await User.findOne({ email });
//         if (exists) throw new ApiError(400, "Email already exists");
 
//         // नया यूजर बनाएँ जिसका रोल 'inspection' हो और वो इस Franchise से जुड़ा हो
 
//          // 🖼 Upload profile image to Spaces
//     let profileImage = null;
//     if (req.file) {
//       profileImage = await uploadFileToSpaces(req.file, "inspections");
//     }
 
//         const inspection = await User.create({
//             fullName,
//             email,
//             phone,
//             password,
//             pincode,
//             role: 'inspection',
//             franchiseId: loggedInFranchiseId ,// 👈 Link to this specific franchise
//             profileImage,
//         });
 
//               // WHATSAPP: Inspector ko "inspector_welcome"
//         // Welcome {{1}}! Aapka inspector account ban gaya hai. Email: {{2}}
//               try {
//             if (inspection.phone) {
//                 const franchiseData = await Franchise.findById(loggedInFranchiseId);

//                 sendMessage(
//                     inspection.phone,
//                     "franchise_welcome",
//                     {
//                         field_1: String(inspection.fullName).replace(/\s+/g, " ").trim(),                    // Welcome {{1}}!
//                         field_2: String(franchiseData?.franchiseName || franchiseData?.fullName || "Franchise"), // Your franchise account {{2}}
//                         field_3: `${String(inspection.email).toLowerCase()} | Password: ${String(password)}`,   // Registered Email: {{3}}
//                     },
//                     String(inspection._id)
//                 ).catch((e) => console.error("franchise_welcome (inspector) WhatsApp error:", e.message));
//             } else {
//                 console.warn("franchise_welcome (inspector): inspector phone number not found");
//             }
//         } catch (e) {
//             console.error("franchise_welcome (inspector) WhatsApp preparation error:", e.message);
//         }
//         res.status(201).json({
//             success: true,
//             message: "inspection created successfully for your franchise",
//             data: { id: inspection._id, fullName: inspection.fullName, email: inspection.email }
//         });
//     } catch (err) { next(err); }
// };

export const createFranchiseinspection = async (req, res, next) => {
    try {
        const { fullName, email, phone, password, pincode, address, state, city } = req.body;
        const loggedInFranchiseId = req.user.franchiseId; // Token से मिलेगा
 
        // चेक करें कि ईमेल पहले से तो नहीं है
        const exists = await User.findOne({ email });
        if (exists) throw new ApiError(400, "Email already exists");
 
        // 🖼 Upload profile image to Spaces
        let profileImage = null;
        if (req.file) {
            profileImage = await uploadFileToSpaces(req.file, "inspections");
        }
 
        const inspection = await User.create({
            fullName,
            email,
            phone,
            password,
            pincode,
            address: address || undefined,
            state: state || null,
            city: city || null,
            role: 'inspection',
            franchiseId: loggedInFranchiseId, // 👈 Link to this specific franchise
            profileImage,
        });

        // WHATSAPP: Inspector ko "franchise_welcome" (Welcome {{1}}! account {{2}}, Registered Email: {{3}})
              // WHATSAPP: Inspector ko "franchise_confirmation"
        // This is to confirm that your registration for {{1}} has been successfully completed.
        // Name: {{2}} | Registered Email: {{3}} : {{4}}
        try {
            if (inspection.phone) {
                const franchiseData = await Franchise.findById(loggedInFranchiseId);

                sendMessage(
                    inspection.phone,
                    "franchise_confirmation",
                    {
                        field_1: String(franchiseData?.franchiseName || franchiseData?.fullName || "Franchise"), // {{1}} registration for
                        field_2: String(inspection.fullName).replace(/\s+/g, " ").trim(),                         // {{2}} Name
                        field_3: String(inspection.email).toLowerCase(),                                          // {{3}} Registered Email
                        field_4: String(password),                                                                // {{4}} Password
                    },
                    String(inspection._id)
                ).catch((e) => console.error("franchise_confirmation (inspector) WhatsApp error:", e.message));
            } else {
                console.warn("franchise_confirmation (inspector): inspector phone number not found");
            }
        } catch (e) {
            console.error("franchise_confirmation (inspector) WhatsApp preparation error:", e.message);
        }

        res.status(201).json({
            success: true,
            message: "inspection created successfully for your franchise",
            data: { id: inspection._id, fullName: inspection.fullName, email: inspection.email }
        });
    } catch (err) { next(err); }
};




//======================inspection updated inspection API///////////////////
export const updateFranchiseinspection = async (req, res, next) => {
  try {
    const inspectionId = req.params.id;
    const loggedInFranchiseId = req.user.franchiseId;
 
    const { fullName, phone, pincode } = req.body;
 
    // 🔍 inspection check
    const inspection = await User.findOne({
      _id: inspectionId,
      role: "inspection",
      franchiseId: loggedInFranchiseId,
    });
 
    if (!inspection) {
      throw new ApiError(404, "inspection not found for your franchise");
    }
 
    // 🖼 Profile Image Update
    if (req.file) {
      inspection.profileImage = await uploadFileToSpaces(
        req.file,
        "inspections"
      );
    }
 
    // ✏ Update fields
    if (fullName) inspection.fullName = fullName;
    if (phone) inspection.phone = phone;
    if (pincode) inspection.pincode = pincode;
 
    await inspection.save();
 
    res.status(200).json({
      success: true,
      message: "inspection updated successfully",
      data: inspection,
    });
  } catch (err) {
    next(err);
  }
};
 
//======================inspection DELETE inspection API///////////////////
export const deleteFranchiseinspection = async (req, res, next) => {
  try {
    const inspectionId = req.params.id;
    const loggedInFranchiseId = req.user.franchiseId;
 
    const inspection = await User.findOneAndDelete({
      _id: inspectionId,
      role: "inspection",
      franchiseId: loggedInFranchiseId,
    });
 
    if (!inspection) {
      throw new ApiError(404, "inspection not found for your franchise");
    }
 
    res.status(200).json({
      success: true,
      message: "inspection deleted successfully",
    });
  } catch (err) {
    next(err);
  }
};
 
 
 
// =========================================================================
// 2. FRANCHISE: Get All My inspections (सिर्फ अपने वाले)
 
export const getMyinspections = async (req, res, next) => {
    try {
        const franchiseId = req.user.franchiseId;
 
        if (!franchiseId) {
            throw new ApiError(403, "Franchise access required");
        }
 
        const inspections = await User.find({
            role: "inspection",
            franchiseId
        }).select("franchiseId fullName email phone pincode createdAt profileImage                   ");
 
        res.status(200).json({
            success: true,
            message: "Franchise inspections fetched successfully",
            totalinspections: inspections.length,
            data: inspections
        });
 
    } catch (err) {
        next(err);
    }
};
 
 
// STEP 1: FRANCHISE - Schedule inspection
 
export const scheduleinspection = async (req, res, next) => {
    try {
        const { carId, date, time } = req.body;
        const car = await Car.findById(carId);
       
        if (!car) throw new ApiError(404, "Car not found");
 
          // ❌ Already in inspection flow
    if (['scheduled', 'user_accepted', 'assigned', 'completed'].includes(car.inspectionStatus)) {
      throw new ApiError(400, "inspection already exists for this car");
    }
 
    // 🔐 Franchise ownership check
    if (String(car.franchise) !== String(req.user.franchiseId)) {
      throw new ApiError(403, "You cannot schedule inspection for this car");
    }
 
 
        car.inspectionStatus = 'scheduled';
        car.scheduledDate = date;
        car.scheduledTime = time;
        await car.save();
 
           // 👇 YAHAN LAGAYEIN
        notifyInspectionScheduled(car, car.scheduledDate, car.scheduledTime);


        // यहाँ Notification logic आएगा (User को बताना कि टाइम फिक्स हुआ है)
        res.status(200).json({ success: true, message: "inspection scheduled. Waiting for user to accept." });
    } catch (err) { next(err); }
};
 



export const respondToSchedule = async (req, res, next) => {
  try {
    const { carId, action, rejectionReason } = req.body; // 'accept' or 'reject'

    const car = await Car.findById(carId);
    if (!car) {
      return next(new ApiError(404, "Car listing not found"));
    }

    // Ownership validation
    if (String(car.listedBy) !== String(req.user.id)) {
      return next(new ApiError(403, "You cannot respond to this inspection"));
    }

    if (car.inspectionStatus !== "scheduled") {
      return next(new ApiError(400, "There is no active schedule to respond to"));
    }

    if (action === "accept") {
      car.inspectionStatus = "user_accepted";
    } else if (action === "reject") {
      car.inspectionStatus = "pending";
      car.scheduledDate = null;
      car.scheduledTime = null;
      car.rejectionReason = rejectionReason || "Seller rejected the scheduled time";
    } else {
      return next(new ApiError(400, "Invalid action. Use 'accept' or 'reject'"));
    }

    await car.save();

    // 🔔 Franchise notification: seller ne schedule accept/reject kiya
    const scheduleCarName = await getCarName(car);
    await notifyFranchise({
      franchiseId: car.franchise,
      title: action === "accept" ? "Schedule Accepted" : "Schedule Rejected",
      message:
        action === "accept"
          ? `${scheduleCarName}: seller ne inspection time confirm kiya, inspector assign karo`
          : `${scheduleCarName}: seller ne inspection time reject kiya${rejectionReason ? ` (${rejectionReason})` : ""}, naya time do`,
      type: "inspection",
      link: "/franchise/listings",
    });

    // ===========================
    // WHATSAPP: FRANCHISE OWNER KO "fr_schedule_response"
    // Template: {{1}} ke seller ne inspection schedule {{2}} kiya.
    // Fail hone par bhi response nahi rukega
    // ===========================
    



    // try {
    //   const [brandDoc, modelDoc, franchise] = await Promise.all([
    //     Brand.findById(car.brand).select("name").lean(),
    //     CarModel.findById(car.model).select("name").lean(),
    //     Franchise.findById(car.franchise).select("owner").lean(),
    //   ]);

    //   const owner = franchise?.owner
    //     ? await User.findById(franchise.owner).select("phone").lean()
    //     : null;

    //   const carName =
    //     [car.year, brandDoc?.name, modelDoc?.name, car.variant]
    //       .filter(Boolean)
    //       .join(" ") ||
    //     car.make ||
    //     "Car";

    //   if (owner?.phone) {
    //     sendMessage(
    //       owner.phone,
    //       "fr_schedule_response",
    //       {
    //         field_1: carName, // {{1}} = car
    //         field_2: action,  // {{2}} = accept / reject
    //       },
    //       String(req.user.id)
    //     ).catch((e) => console.error("fr_schedule_response WhatsApp error:", e.message));
    //   } else {
    //     console.warn("fr_schedule_response: franchise owner ka phone nahi mila");
    //   }
    // } catch (e) {
    //   console.error("fr_schedule_response WhatsApp prep error:", e.message);
    // }



    res.status(200).json({
      success: true,
      message: `Inspection schedule ${action === "accept" ? "accepted" : "rejected and reset"}.`,
      status: car.inspectionStatus,
    });
  } catch (err) {
    next(err);
  }
};


export const assigninspection = async (req, res, next) => {
    try {
        const { carId, inspectionId } = req.body;
 
       
       
        const car = await Car.findById(carId);
        if (car.inspectionStatus !== 'user_accepted') {
            throw new ApiError(400, "User must accept the schedule first.");
        }
 
        const inspection = await User.findOne({ _id: inspectionId, role: 'inspection', franchiseId: req.user.franchiseId });
        if (!inspection) throw new ApiError(404, "inspection not found or invalid role.");
 
        car.assignedinspection = inspectionId;
        car.inspectionStatus = 'assigned';
        await car.save();

        // 🔔 Inspector notification: nayi inspection assign hui
        const assignedCarName = await getCarName(car);
        const when = [car.scheduledDate ? new Date(car.scheduledDate).toLocaleDateString("en-IN") : "", car.scheduledTime || ""].filter(Boolean).join(" ");
        await notify({
          role: "inspection",
          userId: inspectionId,
          title: "New Inspection Assigned",
          message: `${assignedCarName} ki inspection aapko assign hui${when ? ` (${when})` : ""}`,
          type: "inspection",
          link: "/inspection/tasks",
        });
 
   // 👇 YAHAN LAGAYEIN (dhyan dein: variable ka naam 'inspection' hai)
        notifyInspectorAssigned(car, inspection);
// WHATSAPP: Notify the inspector with the "insp_new_task" template
// Template: New task: {{1}} inspection on {{2}} at {{3}}. Seller: {{4}} ({{5}})




// try {
//   if (inspection.phone) {
//     const taskDate = car.scheduledDate
//       ? new Date(car.scheduledDate).toLocaleDateString("en-IN", {
//           day: "2-digit",
//           month: "short",
//           year: "numeric",
//         })
//       : "N/A";

//     sendMessage(
//       inspection.phone,
//       "insp_new_task",
//       {
//         field_1: assignedCarName,                    // {{1}} Car name
//         field_2: taskDate,                           // {{2}} Inspection date
//         field_3: String(car.scheduledTime || "N/A"), // {{3}} Inspection time
//         field_4: car.sellerName || "Seller",         // {{4}} Seller name
//         field_5: car.sellerMobile || "N/A",          // {{5}} Seller phone number
//       },
//       String(inspectionId)
//     ).catch((e) => console.error("insp_new_task WhatsApp error:", e.message));
//   } else {
//     console.warn("insp_new_task: inspector phone number not found");
//   }
// } catch (e) {
//   console.error("insp_new_task WhatsApp preparation error:", e.message);
// }

        res.status(200).json({ success: true, message: "inspection assigned. Seller can now see inspection details." });
    } catch (err) { next(err); }
};
 
// STEP 4: inspection - Get My Tasks
export const getinspectionTasks = async (req, res, next) => {
    try {
        const tasks = await Car.find({
            assignedinspection: req.user.id,
            inspectionStatus: 'assigned'
        }).select("brand model  variant year scheduledDate scheduledTime city pincode images sellerName sellerMobile")
           .populate("city", "name")
           .populate("model", "name")
           .populate("brand", "name")
 
        res.status(200).json({ success: true, data: tasks });
    } catch (err) { next(err); }
};
 
 

 
 
 
 
 
 
export const submitCarinspectionForm = async (req, res, next) => {
    const uploadedUrls = []; 

    try {
        if (!req.body) {
            return res.status(400).json({ success: false, message: "No data received" });
        }

        let { taskId, odometerReading, inspectionData } = req.body;
        const files = req.files; // multer.any() ki wajah se array milega

        if (!taskId || !inspectionData) {
            return res.status(400).json({ success: false, message: "Required data missing" });
        }

        const inspectorId = req.user?.id; 
        const franchiseId = req.user?.franchiseId; 
        const data = JSON.parse(inspectionData);

        // 🖼️ PHOTOS PROCESS LOGIC
        if (files && files.length > 0) {
            for (const file of files) {
                // frontend mein fieldname hi partId hai (e.g. "front_bumper")
                const partId = file.fieldname; 

                if (data[partId]) {
                    // S3/Spaces pe upload karein
                    const s3Url = await uploadFileToSpaces(file, `inspections/${taskId}`);
                    
                    // DB Object ke andar image URL set karein
                    data[partId].image = s3Url; 
                    uploadedUrls.push(s3Url);
                }
            }
        }

        // Analytics / Score calculation
        let okCount = 0;
        let totalProcessed = 0;
        Object.values(data).forEach((part) => {
            if (part && typeof part === 'object' && part.status) {
                if (part.status === "ok") okCount++;
                totalProcessed++;
            }
        });
        const calculatedScore = totalProcessed > 0 ? ((okCount / totalProcessed) * 10).toFixed(1) : 0;

        // SAVE TO DB
        const inspectionReport = await Inspection.create({
            car: taskId,
            franchise: franchiseId || null, 
            inspection: inspectorId,
            inspectionName: req.user?.fullName || "Inspection Officer",
            inspectionDate: new Date(),
            inspectionData: data, // Ab isme image URLs honge
            odometerReading: odometerReading || 0,
            summary: { 
                totalParts: totalProcessed, 
                okParts: okCount, 
                notOkParts: totalProcessed - okCount 
            },
            overallScore: calculatedScore,
            status: "submitted"
        });

        // UPDATE CAR STATUS
        const doneCar = await Car.findByIdAndUpdate(taskId, {
            kmDriven: odometerReading || 0,
            inspectionStatus: "completed",
            status: "approved",
            inspectionReport: inspectionReport._id,
            overallScore: calculatedScore
        });

        // 🔔 Franchise notification: inspector ne report submit ki
        if (doneCar) {
          const doneCarName = await getCarName(doneCar);
          await notifyFranchise({
            franchiseId: doneCar.franchise,
            title: "Inspection Done",
            message: `${doneCarName}: inspection report aa gayi (score: ${calculatedScore}), report dekh ke live karo`,
            type: "inspection",
            link: "/franchise/listings",
          });

                    // WHATSAPP: Franchise owner ko "fr_inspection_done"
          // {{1}} ka inspection report submit hua. Score {{2}}/10. Live karne ke liye review karein.
        //   try {
        //     const dnFranchise = await Franchise.findById(doneCar.franchise).select("owner").lean();
        //     const dnOwner = dnFranchise?.owner
        //       ? await User.findById(dnFranchise.owner).select("phone").lean()
        //       : null;

        //     if (dnOwner?.phone) {
        //       sendMessage(
        //         dnOwner.phone,
        //         "fr_inspection_done",
        //         {
        //           field_1: doneCarName,             // {{1}} car
        //           field_2: String(calculatedScore), // {{2}} score
        //         },
        //         inspectorId ? String(inspectorId) : null
        //       ).catch((e) => console.error("fr_inspection_done WhatsApp error:", e.message));
        //     } else {
        //       console.warn("fr_inspection_done: franchise owner phone number not found");
        //     }
        //   } catch (e) {
        //     console.error("fr_inspection_done WhatsApp preparation error:", e.message);
        //   }
        }

        res.status(201).json({
            success: true,
            message: "Report submitted successfully!",
            reportId: inspectionReport._id
        });

    } catch (err) {
        console.error("Submission Error:", err);
        // Rollback uploaded files if error occurs
        for (const url of uploadedUrls) {
            await deleteFileFromSpaces(url).catch(e => console.error("Rollback failed:", e));
        }
        next(err);
    }
};





 
export const approveAndMakeLive = async (req, res, next) => {
    try {
        const { carId, qualityRating } = req.body;
        const car = await Car.findById(carId);
 
        car.status = 'live';
        car.qualityRating = qualityRating; // Franchise report देख कर रेटिंग देगा
        car.liveDate = new Date();
        car.liveBy = req.user.id;
        await car.save();

        // 🔔 Inspector notification: report approve hui aur car live ho gayi
        if (car.assignedinspection) {
          const liveCarName = await getCarName(car);
          await notify({
            role: "inspection",
            userId: car.assignedinspection,
            title: "Report Approved",
            message: `${liveCarName} ki aapki report approve hui, car live ho gayi${qualityRating ? ` (rating: ${qualityRating})` : ""}`,
            type: "inspection",
            link: "/inspection/Completedinspections",
          });
        }



    // WHATSAPP: Notify the seller with the "car_live" template
        // Congratulations {{1}}! Your {{2}} is now live.
        // try {
        //   if (car.sellerMobile) {
        //     const liveName = await getCarName(car);
        //     sendMessage(
        //       car.sellerMobile,
        //       "car_live",
        //       {
        //         field_1: car.sellerName || "Customer", // {{1}} Seller name
        //         field_2: liveName,                     // {{2}} Car name
        //       },
        //       car.listedBy ? String(car.listedBy) : null
        //     ).catch((e) => console.error("car_live WhatsApp error:", e.message));
        //   } else {
        //     console.warn("car_live: seller phone number not found");
        //   }
        // } catch (e) {
        //   console.error("car_live WhatsApp preparation error:", e.message);
        // }

 
        res.status(200).json({ success: true, message: "Car is now LIVE for buyers." });
    } catch (err) { next(err); }
};
 
export const getMyPendinginspections = async (req, res, next) => {
    try {
        const userId = req.user.id;
 
        // वैसी कारें ढूंढो जो इस यूजर की हैं और जिनका स्टेटस 'scheduled' है
        const cars = await Car.find({
            listedBy: userId,
            inspectionStatus: 'scheduled'
        }).select("make model year scheduledDate scheduledTime inspectionStatus");
 
        res.status(200).json({
            success: true,
            message: "Pending inspection schedules fetched",
            data: cars
        });
    } catch (err) {
        next(err);
    }
};
 
// जब इंस्पेक्टर असाइन हो जाए, तब उसकी प्रोफाइल सेलर को दिखाने के लिए
export const getAssignedinspectionDetails = async (req, res, next) => {
    try {
        const { carId } = req.params;
        const car = await Car.findById(carId)
            .populate("assignedinspection", "fullName phone profileImage");
 
        if (!car || car.inspectionStatus !== 'assigned') {
            return res.status(400).json({ message: "inspection not assigned yet or car not found" });
        }
 
        res.status(200).json({
            success: true,
            data: car.assignedinspection // इसमें नाम, नंबर और फोटो होगी
        });
    } catch (err) { next(err); }
};


export const getMyCompletedinspections = async (req, res, next) => {
    try {
        const inspectionId = req.user.id;
 
        const cars = await Car.find({
            assignedinspection: inspectionId,
            inspectionStatus: 'completed'
        })
        .populate("inspectionReport")
              .populate("model", "name")
      .populate("brand", "name") // Detailed report ke liye
        .select("make model roadTaxPaid roadTaxValidity cngLpgFitmentInRC insuranceType duplicateKey registrationState insuranceExpiry insuranceMismatch rcAvailable variant year city kmDriven fuelType transmission registrationNumber images inspectionReport inspectionStatus overallScore inspectionSummary");
 
        res.status(200).json({
            success: true,
            message: "Your completed inspections fetched successfully",
            data: cars
        });
    } catch (err) {
        next(err);
    }
};
   
 

export const getCompletedinspectionsForFranchise = async (req, res, next) => {
    try {
        const franchiseId = req.user.franchiseId;
 
        const cars = await Car.find({
            franchise: franchiseId,
            inspectionStatus: 'completed'
        })
        .populate("inspectionReport")
        .populate("assignedinspection", "fullName phone profileImage") // Inspector details
     .select("make model variant year city kmDriven price registrationNumber fuelType inspectionStatus inspectionReport assignedinspection overallScore inspectionSummary pdfReportUrl");
        res.status(200).json({
            success: true,
            message: "Completed inspections fetched successfully",
            total: cars.length,
            data: cars
        });
    } catch (err) {
        next(err);
    }
};                                                                                                
 
 
export const getCompletedinspectionByCarId = async (req, res, next) => {
  try {
    const { carId } = req.params;
   
    // Car details dhoondhna aur report ko pura kholna (populate)
    const car = await Car.findById(carId)
      .populate({
        path: "inspectionReport",
        populate: {
          path: "inspection", // Report kisne banayi
          select: "fullName phone email profileImage",
        }
      })
      .populate("assignedinspection", "fullName phone email profileImage")
      .populate("listedBy", "fullName email phone") // Seller info
      .select("-__v");
 
    if (!car || !car.inspectionReport) {
      return res.status(404).json({
        success: false,
        message: "Detailed inspection report not found for this car",
      });
    }
 
    res.status(200).json({
      success: true,
      message: "Inspection details fetched successfully",
      data: car // Isme car.inspectionReport.inspectionData (Diagram/Table data) maujood hai
    });
  } catch (err) {
    next(err);
  }
};
 


 export const getinspectionDashboardStats = async (req, res, next) => {
    try {
        const inspectionId = req.user.id;
 
        const [totalTasks, pendingTasks, completedTasks] = await Promise.all([
            Car.countDocuments({ assignedinspection: inspectionId }),
            Car.countDocuments({ assignedinspection: inspectionId, inspectionStatus: 'assigned' }),
            Car.countDocuments({ assignedinspection: inspectionId, inspectionStatus: 'completed' }),
        ]);
 
        res.status(200).json({
            success: true,
            data: {
                totalTasks,
                pendingTasks, // Tasks yet to be started
                completedTasks, // Finished reports
                reinspectionTasks: 0 // Optional placeholder
            }
        });
    } catch (err) {
        next(err);
    }
};
 
 
// inspection apni profile dekh sakega (Franchise ke dashboard mein nahi, sirf apne liye)
export const getInspectionProfile = async (req, res, next) => {
    try {
        // middleware se req.user.id milega
        const userId = req.user.id;
 
        const user = await User.findById(userId).select("-password"); // Password return nahi karenge
 
        if (!user) {
            throw new ApiError(404, "User not found");
        }
 
        res.status(200).json({
            success: true,
            message: "Profile fetched successfully",
            data: user
        });
    } catch (err) {
        next(err);
    }
};
 
 
 
// UserController / InspectionController
export const requestReschedule = async (req, res, next) => {
    try {
        const { carId, preferredDate, preferredTime, reason } = req.body;

        const car = await Car.findById(carId);
        if (!car) throw new ApiError(404, "Car not found");

        // 🔐 Security: सिर्फ कार का मालिक ही रिक्वेस्ट कर सकता है
        if (String(car.listedBy) !== String(req.user.id)) {
            throw new ApiError(403, "Unauthorized access");
        }

        // स्टेटस अपडेट करें
        car.inspectionStatus = 'pending'; // वापस पेंडिंग में डाल दें ताकि फ्रेंचाइजी को दिखे
        car.userPreferredDate = preferredDate; // यूजर की पसंद की तारीख
        car.userPreferredTime = preferredTime; // यूजर की पसंद का समय
        car.rescheduleReason = reason || "Time not suitable";

        // पुराना शेड्यूल्ड डेटा हटा दें
        // car.scheduledDate = null;
        // car.scheduledTime = null;

        await car.save();

        // 🔔 Franchise notification: seller ne naya time maanga
        const rsCarName = await getCarName(car);
        await notifyFranchise({
          franchiseId: car.franchise,
          title: "Reschedule Request",
          message: `${rsCarName}: seller ne naya time maanga${preferredDate ? ` (${preferredDate} ${preferredTime || ""})` : ""}${reason ? `. Reason: ${reason}` : ""}`,
          type: "inspection",
          link: "/franchise/listings",
        });



        // WHATSAPP: Franchise owner ko "fr_reschedule_req"
        // {{1}} ke seller ne reschedule maanga: {{2}} {{3}}. Reason: {{4}}
        // try {
        //   const rsFranchise = await Franchise.findById(car.franchise).select("owner").lean();
        //   const rsOwner = rsFranchise?.owner
        //     ? await User.findById(rsFranchise.owner).select("phone").lean()
        //     : null;

        //   if (rsOwner?.phone) {
        //     let rsDate = "N/A";
        //     if (preferredDate) {
        //       const parsed = new Date(preferredDate);
        //       rsDate = isNaN(parsed.getTime())
        //         ? String(preferredDate)
        //         : parsed.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
        //     }
        //     const rsReason = String(reason || "Time not suitable")
        //       .replace(/\s+/g, " ")
        //       .trim()
        //       .slice(0, 100);

        //     sendMessage(
        //       rsOwner.phone,
        //       "fr_reschedule_req",
        //       {
        //         field_1: rsCarName,                      // {{1}} car
        //         field_2: rsDate,                         // {{2}} date
        //         field_3: String(preferredTime || "N/A"), // {{3}} time
        //         field_4: rsReason,                       // {{4}} reason
        //       },
        //       String(req.user.id)
        //     ).catch((e) => console.error("fr_reschedule_req WhatsApp error:", e.message));
        //   } else {
        //     console.warn("fr_reschedule_req: franchise owner phone number not found");
        //   }
        // } catch (e) {
        //   console.error("fr_reschedule_req WhatsApp preparation error:", e.message);
        // }


        res.status(200).json({ 
            success: true, 
            message: "Reschedule request sent to franchise. They will check and re-schedule." 
        });
    } catch (err) {
        next(err);
    }
};

export const getSlotAvailability = async (req, res, next) => {
    try {
        const { date } = req.query; // Example: 2023-10-25
        const franchiseId = req.user.franchiseId;
 
        if (!date) throw new ApiError(400, "Date is required");
 
        // 1. उस फ्रैंचाइज़ के पास कुल कितने 'inspection' वाले स्टाफ हैं
        const totalInspectors = await User.countDocuments({
            role: 'inspection',
            franchiseId: franchiseId
        });
 
        // 2. उस तारीख को किस-किस टाइम पर गाड़ियाँ शेड्यूल्ड हैं
        const bookings = await Car.aggregate([
            {
                $match: {
                    franchise: new mongoose.Types.ObjectId(franchiseId),
                    scheduledDate: new Date(date),
                    inspectionStatus: { $in: ['scheduled', 'user_accepted', 'assigned'] }
                }
            },
            {
                $group: {
                    _id: "$scheduledTime",
                    count: { $sum: 1 }
                }
            }
        ]);
 
        // bookings data format: [{_id: "10:00 AM", count: 2}, {_id: "11:30 AM", count: 1}]
       
        res.status(200).json({
            success: true,
            totalInspectors,
            bookings
        });
    } catch (err) { next(err); }
};
 


 
export const getInspectorsAvailabilityForSlot = async (req, res, next) => {
    try {
        const { date, time } = req.query; // गाड़ी का scheduledDate और scheduledTime
        const franchiseId = req.user.franchiseId;
 
        // 1. अपनी फ्रैंचाइज़ के सारे इंस्पेक्टर्स लाओ
        const allInspectors = await User.find({
            role: 'inspection',
            franchiseId
        }).select("fullName phone email profileImage");
 
        // 2. चेक करो कि इस डेट और टाइम पर कौन-कौन पहले से किसी गाड़ी पर Assign है
        const busyCars = await Car.find({
            franchise: franchiseId,
            scheduledDate: new Date(date),
            scheduledTime: time,
            assignedinspection: { $ne: null } // जिनका असाइनमेंट हो चुका है
        }).select("assignedinspection");
 
        // बिजी इंस्पेक्टर्स की IDs निकालो
        const busyInspectorIds = busyCars.map(car => car.assignedinspection.toString());
 
        // 3. डेटा को कम्बाइन करो (isBusy फ्लैग के साथ)
        const inspectorsWithStatus = allInspectors.map(ins => ({
            ...ins._doc,
            isBusy: busyInspectorIds.includes(ins._id.toString())
        }));
 
        res.status(200).json({ success: true, data: inspectorsWithStatus });
    } catch (err) { next(err); }
};
 




// ================== ADMIN: Get All Submitted Inspections ==================
export const getAllSubmittedInspections = async (req, res, next) => {
  try {
    const inspections = await Inspection.find({ status: "submitted" })
      .populate({
        path: "car",
        select: "brand model registrationNumber expectedPrice images",
        populate: [
          { path: "brand", select: "name" },
          { path: "model", select: "name" }
        ]
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: inspections
    });
  } catch (err) {
    next(err);
  }
};



// ============================================================
// DOWNLOAD / VIEW INSPECTION PDF REPORT
// ============================================================
export const downloadInspectionPdf = async (req, res, next) => {
  try {
    const { id } = req.params;

    const inspection = await Inspection.findById(id).populate({
      path: "car",
      populate: [{ path: "brand", select: "name" }, { path: "model", select: "name" }]
    });

    if (!inspection) {
      return res.status(404).json({ success: false, message: "Inspection report not found" });
    }

    // 1. Agar already PDF URL save hai toh seedha uspar redirect kar do
    if (inspection.pdfReportUrl) {
      return res.redirect(inspection.pdfReportUrl);
    }

    // 2. Agar PDF nahi hai, toh ek clean JSON/Printable view return kar do
    return res.status(200).json({
      success: true,
      message: "Inspection Report Data",
      data: inspection
    });

  } catch (err) {
    next(err);
  }
};