// import { Country, State, City } from '../Models/lookupData.model.js';
// import { ApiError } from '../Utils/apiError.js';
// import { STATUS_CODES, MESSAGES } from '../Utils/status.codes.messages.js';

// export const getAllCountries = async (req, res, next) => {
//   try {
//     const countries = await Country.find({}).sort({ name: 1 });
//     res.status(STATUS_CODES.SUCCESS).json({
//       success: true,
//       count: countries.length,
//       data: countries,
//     });
//   } catch (error) {
//     next(new ApiError(STATUS_CODES.INTERNAL_SERVER_ERROR, MESSAGES.SERVER_ERROR_FETCHING_COUNTRIES, [error.message]));
//   }
// };

// export const getStatesByCountry = async (req, res, next) => {
//   try {
//     const { countryId } = req.params;

//     if (!countryId || !countryId.match(/^[0-9a-fA-F]{24}$/)) {
//       throw new ApiError(STATUS_CODES.BAD_REQUEST, MESSAGES.BAD_REQUEST + ": Invalid Country ID format.");
//     }

//     const countryExists = await Country.findById(countryId);
//     if (!countryExists) {
//       throw new ApiError(STATUS_CODES.NOT_FOUND, MESSAGES.COUNTRY_NOT_FOUND);
//     }

//     const states = await State.find({ country: countryId }).sort({ name: 1 });
//     res.status(STATUS_CODES.SUCCESS).json({
//       success: true,
//       count: states.length,
//       data: states,
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// export const getCitiesByState = async (req, res, next) => {
//   try {
//     const { stateId } = req.params;

//     if (!stateId || !stateId.match(/^[0-9a-fA-F]{24}$/)) {
//       throw new ApiError(STATUS_CODES.BAD_REQUEST, MESSAGES.BAD_REQUEST + ": Invalid State ID format.");
//     }

//     const stateExists = await State.findById(stateId);
//     if (!stateExists) {
//       throw new ApiError(STATUS_CODES.NOT_FOUND, MESSAGES.STATE_NOT_FOUND);
//     }

//     const cities = await City.find({ state: stateId }).sort({ name: 1 });
//     res.status(STATUS_CODES.SUCCESS).json({
//       success: true,
//       count: cities.length,
//       data: cities,
//     });
//   } catch (error) {
//     next(error);
//   }
// };




import mongoose from "mongoose";
import { State, City } from "../Models/lookupData.model.js";
import { ApiError } from "../Utils/apiError.js";
import { STATUS_CODES, MESSAGES } from "../Utils/status.codes.messages.js";


// ================= STATE =================

// CREATE STATE
export const createState = async (req, res, next) => {
  try {
    const { name } = req.body;

    if (!name)
      throw new ApiError(STATUS_CODES.BAD_REQUEST, "State name is required");

    const existing = await State.findOne({ name });
    if (existing)
      throw new ApiError(STATUS_CODES.CONFLICT, "State already exists");

    const state = await State.create({ name });

    res.status(STATUS_CODES.CREATED).json({
      success: true,
      message: MESSAGES.CREATED,
      data: state,
    });
  } catch (error) {
    next(error);
  }
};

// GET ALL STATES
export const getAllStates = async (req, res, next) => {
  try {
    const states = await State.find().sort({ name: 1 });

    res.json({
      success: true,
      message: MESSAGES.SUCCESS,
      count: states.length,
      data: states,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE STATE
export const updateState = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id))
      throw new ApiError(STATUS_CODES.BAD_REQUEST, "Invalid State ID");

    const state = await State.findById(id);
    if (!state)
      throw new ApiError(STATUS_CODES.NOT_FOUND, "State not found");

    state.name = name || state.name;
    await state.save();

    res.json({
      success: true,
      message: "State updated successfully",
      data: state,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE STATE
export const deleteState = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id))
      throw new ApiError(STATUS_CODES.BAD_REQUEST, "Invalid State ID");

    const state = await State.findById(id);
    if (!state)
      throw new ApiError(STATUS_CODES.NOT_FOUND, "State not found");

    await City.deleteMany({ state: id });
    await state.deleteOne();

    res.json({
      success: true,
      message: "State deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};



// ================= CITY =================

// CREATE CITY
export const createCity = async (req, res, next) => {
  try {
    const { name, state } = req.body;

    if (!name || !state)
      throw new ApiError(
        STATUS_CODES.BAD_REQUEST,
        "City name and state are required"
      );

    if (!mongoose.Types.ObjectId.isValid(state))
      throw new ApiError(STATUS_CODES.BAD_REQUEST, "Invalid State ID");

    const stateExists = await State.findById(state);
    if (!stateExists)
      throw new ApiError(STATUS_CODES.NOT_FOUND, "State not found");

    const existing = await City.findOne({ name, state });
    if (existing)
      throw new ApiError(
        STATUS_CODES.CONFLICT,
        "City already exists in this state"
      );

    const city = await City.create({ name, state });

    res.status(STATUS_CODES.CREATED).json({
      success: true,
      message: MESSAGES.CREATED,
      data: city,
    });
  } catch (error) {
    next(error);
  }
};

// GET ALL CITIES
export const getAllCities = async (req, res, next) => {
  try {
    const cities = await City.find()
      .populate("state", "name")
      .sort({ name: 1 });

    res.json({
      success: true,
      message: MESSAGES.SUCCESS,
      count: cities.length,
      data: cities,
    });
  } catch (error) {
    next(error);
  }
};

// GET CITIES BY STATE
export const getCitiesByState = async (req, res, next) => {
  try {
    const { stateId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(stateId))
      throw new ApiError(STATUS_CODES.BAD_REQUEST, "Invalid State ID");

    const cities = await City.find({ state: stateId }).sort({ name: 1 });

    res.json({
      success: true,
      message: MESSAGES.SUCCESS,
      count: cities.length,
      data: cities,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE CITY
export const deleteCity = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id))
      throw new ApiError(STATUS_CODES.BAD_REQUEST, "Invalid City ID");

    const city = await City.findById(id);
    if (!city)
      throw new ApiError(STATUS_CODES.NOT_FOUND, "City not found");

    await city.deleteOne();

    res.json({
      success: true,
      message: "City deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};