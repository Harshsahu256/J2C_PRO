// import Inquiry from "../Models/inquiry.model.js";
// import Car from "../Models/car.model.js";
// import { ApiError } from "../Utils/apiError.js";
//  import Franchise from "../Models/franchise.model.js";
// import User from "../Models/user.model.js";
// import mongoose from "mongoose";
// import { Brand, CarModel } from "../Models/brand.model.js";
// import { sendMessage } from "../Utils/otpUtils.js";
// // export const sendInquiry = async (req, res, next) => {
// //   try {
// //     const { carId, buyerName, buyerPhone, buyerMessage } = req.body;
 
// //     const car = await Car.findById(carId);
// //     if (!car) {
// //       return next(new ApiError(404, "Car not found"));
// //     }
 
// //     let finalBuyerName = buyerName;
// //     let finalBuyerPhone = buyerPhone;
// //     let buyerId = null;
 
// //     // 🔐 Logged-in user case
// //     if (req.user && req.user.id) {
// //       const user = await User.findById(req.user.id).select("fullName  phone");
// //       if (!user) {
// //         return next(new ApiError(401, "User not found"));
// //       }
 
// //       buyerId = user._id;
// //       finalBuyerName = user.fullName;
// //       finalBuyerPhone = user.phone;
// //     }
 
// //     // 🛑 Guest validation
// //     if (!finalBuyerName || !finalBuyerPhone) {
// //       return next(new ApiError(400, "Buyer name and phone are required"));
// //     }
// // const newInquiry = await Promise.all([
// //   Inquiry.create({
// //     buyerName: finalBuyerName,
// //     buyerPhone: finalBuyerPhone,
// //     buyerMessage,
// //     buyer: buyerId,
// //     car: carId,
// //     assignedFranchise: car.franchise,
// //     isInquired: true        // ✅ create hote hi true
// //   }),
 
// //   Car.findByIdAndUpdate(carId, {
// //     $inc: { inquiryCount: 1 }
// //   })
// // ]);
// // //     const newInquiry = await Inquiry.create({
// // //       buyerName: finalBuyerName,
// // //       buyerPhone: finalBuyerPhone,
// // //       buyerMessage,
// // //       buyer: buyerId,
// // //       car: carId,
// // //       assignedFranchise: car.franchise
// // //     });
// // // await Car.findByIdAndUpdate(carId, {
// // //   $inc: { inquiryCount: 1 }
// // // });
// //     res.status(201).json({
// //       success: true,
// //       message: "Inquiry sent successfully",
// //       data: newInquiry
// //     });
 
// //   } catch (error) {
// //     next(error);
// //   }
// // };

// export const sendInquiry = async (req, res, next) => {
//   try {
//     const { carId, buyerName, buyerPhone, buyerMessage } = req.body;

//     const car = await Car.findById(carId);
//     if (!car) {
//       return next(new ApiError(404, "Car not found"));
//     }

//     let finalBuyerName = buyerName;
//     let finalBuyerPhone = buyerPhone;
//     let buyerId = null;

//     // Logged-in user case
//     if (req.user && req.user.id) {
//       const user = await User.findById(req.user.id).select("fullName phone");
//       if (!user) {
//         return next(new ApiError(401, "User not found"));
//       }

//       buyerId = user._id;
//       finalBuyerName = user.fullName;
//       finalBuyerPhone = user.phone;
//     }

//     // Guest validation
//     if (!finalBuyerName || !finalBuyerPhone) {
//       return next(new ApiError(400, "Buyer name and phone are required"));
//     }

//     const [newInquiry] = await Promise.all([
//       Inquiry.create({
//         buyerName: finalBuyerName,
//         buyerPhone: finalBuyerPhone,
//         buyerMessage,
//         buyer: buyerId,
//         car: carId,
//         assignedFranchise: car.franchise,
//         isInquired: true,
//       }),
//       Car.findByIdAndUpdate(carId, { $inc: { inquiryCount: 1 } }),
//     ]);

//     // ===========================
//     // WHATSAPP: BUYER KO "inquiry_received" MESSAGE
//     // Template: Hi {{1}}, {{2}} ke liye aapki inquiry mil gayi...
//     // Fail hone par bhi response nahi rukega
//     // ===========================
//     try {
//       const [brandDoc, modelDoc] = await Promise.all([
//         Brand.findById(car.brand).select("name").lean(),
//         CarModel.findById(car.model).select("name").lean(),
//       ]);

//       const carName =
//         [car.year, brandDoc?.name, modelDoc?.name, car.variant]
//           .filter(Boolean)
//           .join(" ") ||
//         car.make ||
//         "Car";

//       // await nahi (fire and forget)
//       sendMessage(
//         finalBuyerPhone,
//         "inquiry_received",
//         {
//           field_1: finalBuyerName, // {{1}} = naam
//           field_2: carName,        // {{2}} = car
//         },
//         buyerId ? String(buyerId) : null
//       ).catch((e) => console.error("inquiry_received WhatsApp error:", e.message));
//     } catch (e) {
//       console.error("inquiry_received WhatsApp prep error:", e.message);
//     }

//     res.status(201).json({
//       success: true,
//       message: "Inquiry sent successfully",
//       data: newInquiry,
//     });
//   } catch (error) {
//     next(error);
//   }
// };


// export const getFranchiseInquiries = async (req, res, next) => {
//   try {
//     // ✅ Correct franchiseId
//     const franchiseId = req.user.franchiseId;

//     if (!franchiseId) {
//       return next(new ApiError(403, "Franchise ID missing"));
//     }

//     // 🔍 Franchise fetch (for managed pincodes)
//     const franchise = await Franchise.findById(franchiseId)
//       .select("managedCities");   

//     if (!franchise) {
//       return next(new ApiError(404, "Franchise not found"));
//     }

//     const inquiries = await Inquiry.find({
//       $or: [
//         { assignedFranchise: franchiseId }, // direct assigned
//         {
//           car: {
//             $in: await Car.find({
//               pincode: { $in: franchise.managedCities }
//             }).distinct("_id")
//           }
//         }
//       ]
//     })
//       // .populate("car", "make model registrationNumber expectedPrice city pincode images")
//   .populate({
//   path: "car",
//   select: "make model registrationNumber expectedPrice city pincode images",
//   populate: [
//     {
//       path: "city",
//       select: "name state",
//       populate: {
//         path: "state",
//         select: "name"
//       }
//     },
//     {
//       path: "model",
//       select: "name brand",
//       populate: {
//         path: "brand",   // 👈 THIS IS NEW
//         select: "name"   // 👈 jo field chahiye
//       }
//     }
//   ]
// })
//       .populate("buyer", "fullName phone email")
//       .sort({ createdAt: -1 });

//     res.status(200).json({
//       success: true,
//       count: inquiries.length,
//       data: inquiries
//     });

//   } catch (error) {
//     next(error);
//   }
// };



// // ===================================================
// //      DELETE : DELETE FRANCHISE INQUIRY
// // ===================================================

// export const deleteFranchiseInquiry = async (req, res, next) => {
//   try {
//     const { id } = req.params; // inquiry ID
//     const { role, franchiseId } = req.user;

//     // 🔐 ROLE CHECK: sirf franchise delete kar sakti hai
//     if (role !== "franchise") {
//       return next(new ApiError(403, "Only franchise can delete inquiries"));
//     }

//     // inquiry fetch karna
//     const inquiry = await Inquiry.findById(id);

//     if (!inquiry) {
//       return next(new ApiError(404, "Inquiry not found"));
//     }

//     // 🔒 Assigned franchise check
//     if (inquiry.assignedFranchise.toString() !== franchiseId) {
//       return next(new ApiError(403, "You are not authorized to delete this inquiry"));
//     }

//     await inquiry.deleteOne();

//     res.status(200).json({
//       success: true,
//       message: "Inquiry deleted successfully"
//     });

//   } catch (error) {
//     next(error);
//   }
// };

// //======================Updated stutes inqury================//

// export const updateInquiryStatus = async (req, res, next) => {
//   try {
//     const { inquiryId } = req.params;
//     const { status } = req.body;

//     // ✅ Allowed status check
//     const allowedStatus = ["pending", "contacted", "closed", "converted"];

//     if (!allowedStatus.includes(status)) {
//       return next(new ApiError(400, "Invalid status value"));
//     }

//     // ✅ Inquiry find
//     const inquiry = await Inquiry.findById(inquiryId);

//     if (!inquiry) {
//       return next(new ApiError(404, "Inquiry not found"));
//     }

//     // ✅ Security: sirf assigned franchise hi update kar sakta hai
//     if (inquiry.assignedFranchise.toString() !== req.user.franchiseId.toString()) {
//       return next(new ApiError(403, "You are not allowed to update this inquiry"));
//     }

//     // ✅ Update status
//     inquiry.status = status;
//     await inquiry.save();

//     res.status(200).json({
//       success: true,
//       message: "Inquiry status updated successfully",
//       data: inquiry
//     });

//   } catch (error) {
//     next(error);
//   }
// };



// //==============================each Car inqury/////////////////////////////////////

// export const getSingleCarInquiries = async (req, res) => {
//   try {
//     // ✅ IMPORTANT FIX HERE
//     const franchiseId = req.user.franchiseId; 
//     const { carId } = req.params;

//     // 1️⃣ Car exists check
//     const car = await Car.findOne({
//       _id: carId,
//       franchise: franchiseId,
//       status: "live",
//     })
// .populate("brand", "name")   // ✅ ADD
// .populate("model", "name");  // ✅ ADD
//     if (!car) {
//       return res.status(404).json({
//         success: false,
//         message: "Car not found or not authorized",
//       });
//     }

//     // 2️⃣ Inquiries fetch
//     const inquiries = await Inquiry.find({
//       car: carId,
//       assignedFranchise: franchiseId,
//     }).sort({ createdAt: -1 });

//     return res.status(200).json({
//       success: true,
//       car: {
//         brand: car.brand,
//         model: car.model,
//         variant: car.variant,
//         year: car.year,
//       },
//       totalInquiries: inquiries.length,
//       inquiries,
//     });

//   } catch (error) {
//     console.error("Single Car Inquiry Error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//     });
//   }
// };

/////////////////////////////////////////////////////////////
//=================testing for notification========================//


import Inquiry from "../Models/inquiry.model.js";
import Car from "../Models/car.model.js";
import { ApiError } from "../Utils/apiError.js";
 import Franchise from "../Models/franchise.model.js";
import User from "../Models/user.model.js";
import mongoose from "mongoose";
import { sendMessage } from "../Utils/otpUtils.js";
import { notifyFranchise, getCarName } from "../Utils/notify.js";
import { Brand, CarModel } from "../Models/brand.model.js";




// export const sendInquiry = async (req, res, next) => {
//   try {
//     const { carId, buyerName, buyerPhone, buyerMessage } = req.body;
 
//     const car = await Car.findById(carId);
//     if (!car) {
//       return next(new ApiError(404, "Car not found"));
//     }
 
//     let finalBuyerName = buyerName;
//     let finalBuyerPhone = buyerPhone;
//     let buyerId = null;
 
//     // 🔐 Logged-in user case
//     if (req.user && req.user.id) {
//       const user = await User.findById(req.user.id).select("fullName  phone");
//       if (!user) {
//         return next(new ApiError(401, "User not found"));
//       }
 
//       buyerId = user._id;
//       finalBuyerName = user.fullName;
//       finalBuyerPhone = user.phone;
//     }
 
//     // 🛑 Guest validation
//     if (!finalBuyerName || !finalBuyerPhone) {
//       return next(new ApiError(400, "Buyer name and phone are required"));
//     }
// const newInquiry = await Promise.all([
//   Inquiry.create({
//     buyerName: finalBuyerName,
//     buyerPhone: finalBuyerPhone,
//     buyerMessage,
//     buyer: buyerId,
//     car: carId,
//     assignedFranchise: car.franchise,
//     isInquired: true        // ✅ create hote hi true
//   }),
 
//   Car.findByIdAndUpdate(carId, {
//     $inc: { inquiryCount: 1 }
//   })
// ]);
// //     const newInquiry = await Inquiry.create({
// //       buyerName: finalBuyerName,
// //       buyerPhone: finalBuyerPhone,
// //       buyerMessage,
// //       buyer: buyerId,
// //       car: carId,
// //       assignedFranchise: car.franchise
// //     });
// // await Car.findByIdAndUpdate(carId, {
// //   $inc: { inquiryCount: 1 }
// // });
//     res.status(201).json({
//       success: true,
//       message: "Inquiry sent successfully",
//       data: newInquiry
//     });
 
//   } catch (error) {
//     next(error);
//   }
// };

export const sendInquiry = async (req, res, next) => {
  try {
    const { carId, buyerName, buyerPhone, buyerMessage } = req.body;

    const car = await Car.findById(carId);
    if (!car) {
      return next(new ApiError(404, "Car not found"));
    }

    let finalBuyerName = buyerName;
    let finalBuyerPhone = buyerPhone;
    let buyerId = null;

    // Logged-in user case
    if (req.user && req.user.id) {
      const user = await User.findById(req.user.id).select("fullName phone");
      if (!user) {
        return next(new ApiError(401, "User not found"));
      }

      buyerId = user._id;
      finalBuyerName = user.fullName;
      finalBuyerPhone = user.phone;
    }

    // Guest validation
    if (!finalBuyerName || !finalBuyerPhone) {
      return next(new ApiError(400, "Buyer name and phone are required"));
    }

    const [newInquiry] = await Promise.all([
      Inquiry.create({
        buyerName: finalBuyerName,
        buyerPhone: finalBuyerPhone,
        buyerMessage,
        buyer: buyerId,
        car: carId,
        assignedFranchise: car.franchise,
        isInquired: true,
      }),
      Car.findByIdAndUpdate(carId, { $inc: { inquiryCount: 1 } }),
    ]);

    // 🔔 Franchise notification: nayi inquiry
    const inquiryCarName = await getCarName(car);
    await notifyFranchise({
      franchiseId: car.franchise,
      title: "New Inquiry",
      message: `${finalBuyerName} ne ${inquiryCarName} par inquiry ki`,
      type: "inquiry",
      link: "/franchise/leads",
    });

    // ===========================
    // WHATSAPP: BUYER KO "inquiry_received" MESSAGE
    // Template: Hi {{1}}, {{2}} ke liye aapki inquiry mil gayi...
    // Fail hone par bhi response nahi rukega
    // ===========================
       // ===========================
    // WHATSAPP NOTIFICATIONS
    // 1) Buyer ko: inquiry_received
    // 2) Franchise owner ko: fr_new_inquiry
    // ===========================
    try {
      const [brandDoc, modelDoc, franchise] = await Promise.all([
        Brand.findById(car.brand).select("name").lean(),
        CarModel.findById(car.model).select("name").lean(),
        Franchise.findById(car.franchise).select("owner").lean(),
      ]);

      const franchiseOwner = franchise?.owner
        ? await User.findById(franchise.owner).select("phone").lean()
        : null;

      const carName =
        [car.year, brandDoc?.name, modelDoc?.name, car.variant]
          .filter(Boolean)
          .join(" ") ||
        car.make ||
        "Car";

      const logId = buyerId ? String(buyerId) : null;

      // 1) Buyer ko
      sendMessage(
        finalBuyerPhone,
        "inquiry_received",
        {
          field_1: finalBuyerName, // {{1}} = naam
          field_2: carName,        // {{2}} = car
        },
        logId
      ).catch((e) => console.error("inquiry_received WhatsApp error:", e.message));

      // 2) Franchise owner ko
      if (franchiseOwner?.phone) {
        sendMessage(
          franchiseOwner.phone,
          "fr_new_inquiry",
          {
            field_1: finalBuyerName,  // {{1}} = buyer
            field_2: finalBuyerPhone, // {{2}} = phone
            field_3: carName,         // {{3}} = car
          },
          logId
        ).catch((e) => console.error("fr_new_inquiry WhatsApp error:", e.message));
      } else {
        console.warn("fr_new_inquiry: franchise owner phone number not found");
      }
    } catch (e) {
      console.error("inquiry WhatsApp preparation error:", e.message);
    }

    res.status(201).json({
      success: true,
      message: "Inquiry sent successfully",
      data: newInquiry,
    });
  } catch (error) {
    next(error);
  }
};


export const getFranchiseInquiries = async (req, res, next) => {
  try {
    // ✅ Correct franchiseId
    const franchiseId = req.user.franchiseId;

    if (!franchiseId) {
      return next(new ApiError(403, "Franchise ID missing"));
    }

    // 🔍 Franchise fetch (for managed pincodes)
    const franchise = await Franchise.findById(franchiseId)
      .select("managedCities");   

    if (!franchise) {
      return next(new ApiError(404, "Franchise not found"));
    }

    const inquiries = await Inquiry.find({
      $or: [
        { assignedFranchise: franchiseId }, // direct assigned
        {
          car: {
            $in: await Car.find({
              pincode: { $in: franchise.managedCities }
            }).distinct("_id")
          }
        }
      ]
    })
      // .populate("car", "make model registrationNumber expectedPrice city pincode images")
  .populate({
  path: "car",
  select: "make model registrationNumber expectedPrice city pincode images",
  populate: [
    {
      path: "city",
      select: "name state",
      populate: {
        path: "state",
        select: "name"
      }
    },
    {
      path: "model",
      select: "name brand",
      populate: {
        path: "brand",   // 👈 THIS IS NEW
        select: "name"   // 👈 jo field chahiye
      }
    }
  ]
})
      .populate("buyer", "fullName phone email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: inquiries.length,
      data: inquiries
    });

  } catch (error) {
    next(error);
  }
};



// ===================================================
//      DELETE : DELETE FRANCHISE INQUIRY
// ===================================================

export const deleteFranchiseInquiry = async (req, res, next) => {
  try {
    const { id } = req.params; // inquiry ID
    const { role, franchiseId } = req.user;

    // 🔐 ROLE CHECK: sirf franchise delete kar sakti hai
    if (role !== "franchise") {
      return next(new ApiError(403, "Only franchise can delete inquiries"));
    }

    // inquiry fetch karna
    const inquiry = await Inquiry.findById(id);

    if (!inquiry) {
      return next(new ApiError(404, "Inquiry not found"));
    }

    // 🔒 Assigned franchise check
    if (inquiry.assignedFranchise.toString() !== franchiseId) {
      return next(new ApiError(403, "You are not authorized to delete this inquiry"));
    }

    await inquiry.deleteOne();

    res.status(200).json({
      success: true,
      message: "Inquiry deleted successfully"
    });

  } catch (error) {
    next(error);
  }
};

//======================Updated stutes inqury without OTP================//
// export const updateInquiryStatus = async (req, res, next) => {
//   try {
//     const { inquiryId } = req.params;
//     const { status } = req.body;

//     // ✅ Allowed status check
//     const allowedStatus = ["pending", "contacted", "closed", "converted"];

//     if (!allowedStatus.includes(status)) {
//       return next(new ApiError(400, "Invalid status value"));
//     }

//     // ✅ Inquiry find
//     const inquiry = await Inquiry.findById(inquiryId);

//     if (!inquiry) {
//       return next(new ApiError(404, "Inquiry not found"));
//     }

//     // ✅ Security: sirf assigned franchise hi update kar sakta hai
//     if (inquiry.assignedFranchise.toString() !== req.user.franchiseId.toString()) {
//       return next(new ApiError(403, "You are not allowed to update this inquiry"));
//     }

//     // ✅ Update status
//     inquiry.status = status;
//     await inquiry.save();

//     res.status(200).json({
//       success: true,
//       message: "Inquiry status updated successfully",
//       data: inquiry
//     });

//   } catch (error) {
//     next(error);
//   }
// };

//======================Updated stutes inqury with OTP================//
export const updateInquiryStatus = async (req, res, next) => {
  try {
    const { inquiryId } = req.params;
    const { status } = req.body;

    // ✅ Allowed status check
    const allowedStatus = ["pending", "contacted", "closed", "converted"];

    if (!allowedStatus.includes(status)) {
      return next(new ApiError(400, "Invalid status value"));
    }

    // ✅ Inquiry find
    const inquiry = await Inquiry.findById(inquiryId);

    if (!inquiry) {
      return next(new ApiError(404, "Inquiry not found"));
    }

    // ✅ Security: sirf assigned franchise hi update kar sakta hai
    if (inquiry.assignedFranchise.toString() !== req.user.franchiseId.toString()) {
      return next(new ApiError(403, "You are not allowed to update this inquiry"));
    }

    // Purana status yaad rakho (WhatsApp sirf change par jayega)
    const previousStatus = inquiry.status;

    // ✅ Update status
    inquiry.status = status;
    await inquiry.save();

    // WHATSAPP: Notify the buyer with the "inquiry_update" template
    // Hi {{1}}, {{2}} ki inquiry ka status: {{3}}.
    try {
      if (status !== previousStatus) {
        if (inquiry.buyerPhone) {
          const car = await Car.findById(inquiry.car).select("brand model year variant make").lean();

          let carName = "Car";
          if (car) {
            const [brandDoc, modelDoc] = await Promise.all([
              Brand.findById(car.brand).select("name").lean(),
              CarModel.findById(car.model).select("name").lean(),
            ]);
            carName =
              [car.year, brandDoc?.name, modelDoc?.name, car.variant]
                .filter(Boolean)
                .join(" ") ||
              car.make ||
              "Car";
          }

          // "contacted" -> "Contacted"
          const statusText = status.charAt(0).toUpperCase() + status.slice(1);

          sendMessage(
            inquiry.buyerPhone,
            "inquiry_update",
            {
              field_1: inquiry.buyerName || "Customer", // {{1}} naam
              field_2: carName,                         // {{2}} car
              field_3: statusText,                      // {{3}} status
            },
            inquiry.buyer ? String(inquiry.buyer) : null
          ).catch((e) => console.error("inquiry_update WhatsApp error:", e.message));
        } else {
          console.warn("inquiry_update: buyer phone number not found");
        }
      }
    } catch (e) {
      console.error("inquiry_update WhatsApp preparation error:", e.message);
    }

    res.status(200).json({
      success: true,
      message: "Inquiry status updated successfully",
      data: inquiry
    });

  } catch (error) {
    next(error);
  }
};



//==============================each Car inqury/////////////////////////////////////

export const getSingleCarInquiries = async (req, res) => {
  try {
    // ✅ IMPORTANT FIX HERE
    const franchiseId = req.user.franchiseId; 
    const { carId } = req.params;

    // 1️⃣ Car exists check
    const car = await Car.findOne({
      _id: carId,
      franchise: franchiseId,
      status: "live",
    })
.populate("brand", "name")   // ✅ ADD
.populate("model", "name");  // ✅ ADD
    if (!car) {
      return res.status(404).json({
        success: false,
        message: "Car not found or not authorized",
      });
    }

    // 2️⃣ Inquiries fetch
    const inquiries = await Inquiry.find({
      car: carId,
      assignedFranchise: franchiseId,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      car: {
        brand: car.brand,
        model: car.model,
        variant: car.variant,
        year: car.year,
      },
      totalInquiries: inquiries.length,
      inquiries,
    });

  } catch (error) {
    console.error("Single Car Inquiry Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};