import Banner from "../Models/banner.model.js";
import { uploadFileToSpaces, deleteFileFromSpaces } from "../Services/s3Service.js";
import { ApiError } from "../Utils/apiError.js";
import { STATUS_CODES } from "../Utils/status.codes.messages.js";
import Franchise from "../Models/franchise.model.js";
 
 
export const createBanner = async (req, res, next) => {
  let uploadedImageUrl = null; // 🔥 track karo
 
  try {
 
    if (!req.file) {
      throw new ApiError(400, "Banner image is required");
    }
 
    const { title, link, city } = req.body;
 
    // 🔥 Upload karo
    uploadedImageUrl = await uploadFileToSpaces(req.file, "banners");
 
    let state = null;
    let franchise = null;
    let finalCity = null;
    // 🔥 Franchise case
    if (req.user.role === "franchise") {
 
      const franchiseData = await Franchise.findById(req.user.franchiseId);
 
      if (!franchiseData) {
        throw new ApiError(404, "Franchise not found");
      }
 
      franchise = franchiseData._id;
      state = franchiseData.state;
 
       if (franchiseData.managedCities.length > 0) {
    finalCity = franchiseData.managedCities[0]; // 👈 ye tera city id
  } else {
    throw new ApiError(400, "No city assigned to this franchise");
  }
    }
 
    // 🔥 Admin case
    if (req.user.role === "admin") {
      state = req.body.state || null;
    }
 
    const banner = await Banner.create({
      title: title || "",
      link: link || null,
      image: uploadedImageUrl,
     city: finalCity || city || null,
      state,
      franchise,
      createdBy: req.user.role
    });
 
    res.status(201).json({
      success: true,
      message: "Banner created successfully",
      data: banner
    });
 
  } catch (error) {
 
    // ❌ Agar error aaya aur image upload ho chuki hai → delete karo
    if (uploadedImageUrl) {
      try {
        await deleteFileFromSpaces(uploadedImageUrl);
      } catch (deleteErr) {
        console.error("Failed to delete uploaded file:", deleteErr.message);
      }
    }
 
    next(error);
  }
};
 
 
export const getAllBanners = async (req, res, next) => {
  try {
 
    const banners = await Banner.find().sort({ createdAt: -1 });
 
    res.json({
      success: true,
      count: banners.length,
      data: banners
    });
 
  } catch (error) {
    next(error);
  }
};
 
 
 
export const updateBanner = async (req, res, next) => {
  try {
 
    const banner = await Banner.findById(req.params.id);
 
    if (!banner) {
      throw new ApiError(404, "Banner not found");
    }
 
    const { link, title } = req.body;
 
    if (title) banner.title = title;
    if (link !== undefined) banner.link = link;
 
    if (req.file) {
 
      await deleteFileFromSpaces(banner.image);
 
      banner.image = await uploadFileToSpaces(req.file, "banners");
 
    }
 
    await banner.save();
 
    res.json({
      success: true,
      message: "Banner updated",
      data: banner
    });
 
  } catch (error) {
    next(error);
  }
};
 
 
 
export const deleteBanner = async (req, res, next) => {
  try {
 
    const banner = await Banner.findById(req.params.id);
 
    if (!banner) {
      throw new ApiError(404, "Banner not found");
    }
 
    await deleteFileFromSpaces(banner.image);
 
    await banner.deleteOne();
 
    res.json({
      success: true,
      message: "Banner deleted"
    });
 
  } catch (error) {
    next(error);
  }
};
 
import mongoose from "mongoose";
 
export const getBannersForUser = async (req, res, next) => {
  try {
 
    const { city, state } = req.query;
 
    const cityId = city ? new mongoose.Types.ObjectId(city) : null;
    const stateId = state ? new mongoose.Types.ObjectId(state) : null;
 
    const banners = await Banner.aggregate([
      {
        $match: {
          status: true
        }
      },
      {
        $addFields: {
          priority: {
            $cond: [
              { $eq: ["$city", cityId] }, 1, // 🥇 City
              {
                $cond: [
                  {
                    $and: [
                      { $eq: ["$city", null] },
                      { $eq: ["$state", stateId] }
                    ]
                  },
                  2, // 🥈 State
                  3 // 🥉 Global
                ]
              }
            ]
          }
        }
      },
      {
        $sort: {
          priority: 1,
          createdAt: -1
        }
      }
    ]);
 
    res.json({
      success: true,
      count: banners.length,
      data: banners
    });
 
  } catch (error) {
    next(error);
  }
};
 
export const getMyBanners = async (req, res, next) => {
  try {
 
    let query = {};
 
    // 🔥 Franchise → sirf apne banners
    if (req.user.role === "franchise") {
      query.franchise = req.user.franchiseId;
    }
 
    // 🔥 Admin → sirf admin ke banaye huye (global/state)
    if (req.user.role === "admin") {
      query.createdBy = "admin";
    }
 
    const banners = await Banner.find(query).sort({ createdAt: -1 });
 
    res.json({
      success: true,
      count: banners.length,
      data: banners
    });
 
  } catch (error) {
    next(error);
  }
};