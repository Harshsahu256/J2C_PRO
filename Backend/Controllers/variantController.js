import { Brand, CarModel, Variant } from "../Models/brand.model.js";
import { ApiError } from "../Utils/apiError.js";
import { STATUS_CODES } from "../Utils/status.codes.messages.js";

// ================= VARIANT CRUD =================

// 1. CREATE VARIANT
export const createVariant = async (req, res, next) => {
  try {
    const { name, carModel, brand } = req.body;

    if (!name || !carModel || !brand)
      throw new ApiError(STATUS_CODES.BAD_REQUEST, "Name, CarModel ID aur Brand ID required hain");

    const brandExists = await Brand.findById(brand);
    if (!brandExists) throw new ApiError(STATUS_CODES.NOT_FOUND, "Brand not found");

    const modelExists = await CarModel.findById(carModel);
    if (!modelExists) throw new ApiError(STATUS_CODES.NOT_FOUND, "Car Model not found");

    // Check karo ki yeh model usi brand ka hai
    if (modelExists.brand.toString() !== brand)
      throw new ApiError(STATUS_CODES.BAD_REQUEST, "Yeh Model is Brand ka nahi hai");

    const existing = await Variant.findOne({ name, carModel });
    if (existing)
      throw new ApiError(STATUS_CODES.CONFLICT, "Is Model mein yeh Variant already exist karta hai");

    const variant = await Variant.create({ name, carModel, brand });

    res.status(STATUS_CODES.CREATED).json({
      success: true,
      message: "Variant created successfully",
      data: variant,
    });
  } catch (error) {
    next(error);
  }
};

// 2. GET ALL VARIANTS (By CarModel ID)
export const getVariantsByModel = async (req, res, next) => {
  try {
    const { modelId } = req.params;

    const modelExists = await CarModel.findById(modelId);
    if (!modelExists) throw new ApiError(STATUS_CODES.NOT_FOUND, "Car Model not found");

    const variants = await Variant.find({ carModel: modelId })
      .populate("brand", "name image")
      .populate("carModel", "name")
      .sort({ name: 1 });

    res.json({
      success: true,
      count: variants.length,
      data: variants,
    });
  } catch (error) {
    next(error);
  }
};

// 3. GET ALL VARIANTS (By Brand ID) — agar brand ke saare variants chahiye
export const getVariantsByBrand = async (req, res, next) => {
  try {
    const { brandId } = req.params;

    const brandExists = await Brand.findById(brandId);
    if (!brandExists) throw new ApiError(STATUS_CODES.NOT_FOUND, "Brand not found");

    const variants = await Variant.find({ brand: brandId })
      .populate("carModel", "name")
      .sort({ name: 1 });

    res.json({
      success: true,
      count: variants.length,
      data: variants,
    });
  } catch (error) {
    next(error);
  }
};

// 4. GET SINGLE VARIANT
export const getVariantById = async (req, res, next) => {
  try {
    const variant = await Variant.findById(req.params.id)
      .populate("brand", "name image")
      .populate("carModel", "name");

    if (!variant) throw new ApiError(STATUS_CODES.NOT_FOUND, "Variant not found");

    res.json({ success: true, data: variant });
  } catch (error) {
    next(error);
  }
};

// 5. UPDATE VARIANT
export const updateVariant = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, carModel, brand } = req.body;

    const variant = await Variant.findById(id);
    if (!variant) throw new ApiError(STATUS_CODES.NOT_FOUND, "Variant not found");

    // Agar brand change ho raha hai toh validate karo
    if (brand) {
      const brandExists = await Brand.findById(brand);
      if (!brandExists) throw new ApiError(STATUS_CODES.NOT_FOUND, "Brand not found");
      variant.brand = brand;
    }

    // Agar model change ho raha hai toh validate karo
    if (carModel) {
      const modelExists = await CarModel.findById(carModel);
      if (!modelExists) throw new ApiError(STATUS_CODES.NOT_FOUND, "Car Model not found");

      // Model usi brand ka hona chahiye
      const activeBrand = brand || variant.brand;
      if (modelExists.brand.toString() !== activeBrand.toString())
        throw new ApiError(STATUS_CODES.BAD_REQUEST, "Yeh Model is Brand ka nahi hai");

      variant.carModel = carModel;
    }

    if (name) {
      // Duplicate check — same model mein same name
      const duplicate = await Variant.findOne({
        name,
        carModel: variant.carModel,
        _id: { $ne: id }, // khud ko exclude karo
      });
      if (duplicate)
        throw new ApiError(STATUS_CODES.CONFLICT, "Is Model mein yeh Variant naam already exist karta hai");

      variant.name = name;
    }

    await variant.save();

    res.json({
      success: true,
      message: "Variant updated successfully",
      data: variant,
    });
  } catch (error) {
    next(error);
  }
};

// 6. DELETE VARIANT
export const deleteVariant = async (req, res, next) => {
  try {
    const variant = await Variant.findById(req.params.id);
    if (!variant) throw new ApiError(STATUS_CODES.NOT_FOUND, "Variant not found");

    await variant.deleteOne();

    res.json({ success: true, message: "Variant deleted successfully" });
  } catch (error) {
    next(error);
  }
};

// 7. DELETE ALL VARIANTS BY MODEL — jab model delete ho toh saath mein variants bhi jayein
export const deleteVariantsByModel = async (req, res, next) => {
  try {
    const { modelId } = req.params;

    const result = await Variant.deleteMany({ carModel: modelId });

    res.json({
      success: true,
      message: `${result.deletedCount} variants deleted`,
    });
  } catch (error) {
    next(error);
  }
};