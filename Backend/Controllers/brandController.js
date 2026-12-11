




import mongoose from "mongoose";
import { Brand, CarModel, Variant  } from "../Models/brand.model.js";
import { uploadFileToSpaces, deleteFileFromSpaces } from "../Services/s3Service.js";
import { ApiError } from "../Utils/apiError.js";
import { STATUS_CODES } from "../Utils/status.codes.messages.js";
 
// ================= BRAND CRUD (5 APIs) =================
 
// 1. CREATE BRAND (With Image)
export const createBrand = async (req, res, next) => {
  try {
    const { name } = req.body;
    if (!name) throw new ApiError(STATUS_CODES.BAD_REQUEST, "Brand name is required");
    if (!req.file) throw new ApiError(STATUS_CODES.BAD_REQUEST, "Brand image is required");
 
    const existing = await Brand.findOne({ name });
    if (existing) throw new ApiError(STATUS_CODES.CONFLICT, "Brand already exists");
 
    // Upload to S3/Spaces
    const imageUrl = await uploadFileToSpaces(req.file, "brands");
 
    const brand = await Brand.create({ name, image: imageUrl });
 
    res.status(STATUS_CODES.CREATED).json({
      success: true,
      message: "Brand created successfully",
      data: brand,
    });
  } catch (error) {
    next(error);
  }
};
 
 
 
// 2. GET ALL BRANDS
export const getAllBrands = async (req, res, next) => {
  try {
    const brands = await Brand.find().sort({ name: 1 });
    res.json({ success: true, count: brands.length, data: brands });
  } catch (error) {
    next(error);
  }
};
 
// 3. GET SINGLE BRAND
export const getBrandById = async (req, res, next) => {
  try {
    const brand = await Brand.findById(req.params.id);
    if (!brand) throw new ApiError(STATUS_CODES.NOT_FOUND, "Brand not found");
    res.json({ success: true, data: brand });
  } catch (error) {
    next(error);
  }
};
 
// 4. UPDATE BRAND (Name and/or Image)
export const updateBrand = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
 
    const brand = await Brand.findById(id);
    if (!brand) throw new ApiError(STATUS_CODES.NOT_FOUND, "Brand not found");
 
    if (name) brand.name = name;
 
    // Agar nayi image upload ki hai
    if (req.file) {
      // Purani image delete karo
      await deleteFileFromSpaces(brand.image);
      // Nayi upload karo
      brand.image = await uploadFileToSpaces(req.file, "brands");
    }
 
    await brand.save();
    res.json({ success: true, message: "Brand updated", data: brand });
  } catch (error) {
    next(error);
  }
};
 
// 5. DELETE BRAND
// export const deleteBrand = async (req, res, next) => {
//   try {
//     const brand = await Brand.findById(req.params.id);
//     if (!brand) throw new ApiError(STATUS_CODES.NOT_FOUND, "Brand not found");
 
//     // 1. Delete Brand Image from S3
//     await deleteFileFromSpaces(brand.image);
 
//     // 2. Delete all models linked to this brand
//     await CarModel.deleteMany({ brand: brand._id });
 
//     // 3. Delete Brand
//     await brand.deleteOne();
 
//     res.json({ success: true, message: "Brand and its models deleted" });
//   } catch (error) {
//     next(error);
//   }
// };
export const deleteBrand = async (req, res, next) => {
  try {
    const brand = await Brand.findById(req.params.id);
    if (!brand) throw new ApiError(STATUS_CODES.NOT_FOUND, "Brand not found");

    await deleteFileFromSpaces(brand.image);

    // Pehle variants, phir models, phir brand
    await Variant.deleteMany({ brand: brand._id });
    await CarModel.deleteMany({ brand: brand._id });
    await brand.deleteOne();

    res.json({ success: true, message: "Brand, Models aur Variants sab delete ho gaye" });
  } catch (error) {
    next(error);
  }
};

 
 
// ================= CAR MODEL CRUD (3 APIs) =================
 
// 6. CREATE CAR MODEL
export const createCarModel = async (req, res, next) => {
  try {
    const { name, brand } = req.body;
 
    if (!name || !brand) throw new ApiError(STATUS_CODES.BAD_REQUEST, "Name and Brand ID are required");
 
    const brandExists = await Brand.findById(brand);
    if (!brandExists) throw new ApiError(STATUS_CODES.NOT_FOUND, "Brand not found");
 
    const carModel = await CarModel.create({ name, brand });
 
    res.status(STATUS_CODES.CREATED).json({ success: true, data: carModel });
  } catch (error) {
    next(error);
  }
};
 
// 7. GET MODELS BY BRAND ID
export const getModelsByBrand = async (req, res, next) => {
  try {
    const models = await CarModel.find({ brand: req.params.brandId }).populate("brand", "name");
    res.json({ success: true, count: models.length, data: models });
  } catch (error) {
    next(error);
  }
};
 
// 8. DELETE CAR MODEL
// export const deleteCarModel = async (req, res, next) => {
//   try {
//     const model = await CarModel.findById(req.params.id);
//     if (!model) throw new ApiError(STATUS_CODES.NOT_FOUND, "Model not found");
 
//     await model.deleteOne();
//     res.json({ success: true, message: "Car Model deleted" });
//   } catch (error) {
//     next(error);
//   }
// };

export const deleteCarModel = async (req, res, next) => {
  try {
    const model = await CarModel.findById(req.params.id);
    if (!model) throw new ApiError(STATUS_CODES.NOT_FOUND, "Model not found");

    // Variants bhi delete karo
    await Variant.deleteMany({ carModel: model._id });

    await model.deleteOne();
    res.json({ success: true, message: "Car Model aur uske Variants delete ho gaye" });
  } catch (error) {
    next(error);
  }
};
 
 
export const updateCarModel = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, brand } = req.body;
 
    const carModel = await CarModel.findById(id);
    if (!carModel) throw new ApiError(STATUS_CODES.NOT_FOUND, "Car Model not found");
 
    if (name) carModel.name = name;
   
    if (brand) {
        if (!mongoose.Types.ObjectId.isValid(brand)) throw new ApiError(STATUS_CODES.BAD_REQUEST, "Invalid Brand ID");
        const brandExists = await Brand.findById(brand);
        if (!brandExists) throw new ApiError(STATUS_CODES.NOT_FOUND, "Brand not found");
        carModel.brand = brand;
    }
 
    await carModel.save();
    res.json({ success: true, message: "Car Model updated successfully", data: carModel });
  } catch (error) {
    next(error);
  }
};
 
// --- Future APIs ---
 
 
export const updateBrandStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isTopBrand } = req.body; // Frontend se true ya false aayega
 
    if (typeof isTopBrand !== "boolean") {
      throw new ApiError(STATUS_CODES.BAD_REQUEST, "isTopBrand must be a boolean (true/false)");
    }
 
    const brand = await Brand.findById(id);
    if (!brand) throw new ApiError(STATUS_CODES.NOT_FOUND, "Brand not found");
 
    brand.isTopBrand = isTopBrand;
    await brand.save();
 
    res.json({
      success: true,
      message: `Brand marked as ${isTopBrand ? "Top Brand" : "Normal Brand"}`,
      data: brand,
    });
  } catch (error) {
    next(error);
  }
};
 
// export const getTopBrands = async (req, res, next) => {
//   try {
//     // Sirf wo brands uthayega jinka isTopBrand true hai
//     const topBrands = await Brand.find({ isTopBrand: true }).limit(10);
   
//     res.status(STATUS_CODES.OK).json({
//       success: true,
//       data: topBrands
//     });
//   } catch (error) {
//     next(error);
//   }
// };
 
 
// ================= CAR MODEL TOP STATUS =================
 
// 1. UPDATE MODEL STATUS (Mark as Top Model)
export const updateModelStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isTopModel } = req.body;
 
    const model = await CarModel.findById(id);
    if (!model) throw new ApiError(STATUS_CODES.NOT_FOUND, "Model not found");
 
    model.isTopModel = isTopModel;
    await model.save();
 
    res.json({
      success: true,
      message: `Model marked as ${isTopModel ? "Top Model" : "Normal Model"}`,
      data: model,
    });
  } catch (error) {
    next(error);
  }
};
 
// 2. GET ALL TOP MODELS (With Brand Details Populated)
export const getTopModels = async (req, res, next) => {
  try {
    // populate("brand") se Model ke sath Brand ka name aur image bhi mil jayega
    const topModels = await CarModel.find({ isTopModel: true })
      .select("-isTopModel")
      .populate("brand", "name")
      .sort({ createdAt: -1 });
 
    res.json({
      success: true,
      count: topModels.length,
      data: topModels,
    });
  } catch (error) {
    next(error);
  }
};
 



