import jwt from 'jsonwebtoken';
import { ApiError } from '../Utils/apiError.js';
import { MESSAGES, STATUS_CODES } from '../Utils/status.codes.messages.js';
import User from '../Models/user.model.js';



export const authenticate = async (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");

  if (!token) {
    return next(
      new ApiError(STATUS_CODES.UNAUTHORIZED, MESSAGES.UNAUTHORIZED)
    );
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.userId).select("_id role isActive");

    if (!user || user.isActive === false) {
      return next(
        new ApiError(STATUS_CODES.UNAUTHORIZED, "User not authorized")
      );
    }

    req.user = {
      id: user._id,
      role: user.role,
      franchiseId: decoded.franchiseId || null,
      dealerId: decoded.dealerId || null,
    };

    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return next(
        new ApiError(STATUS_CODES.UNAUTHORIZED, MESSAGES.TOKEN_EXPIRED)
      );
    }
    next(new ApiError(STATUS_CODES.UNAUTHORIZED, MESSAGES.TOKEN_INVALID));
  }
};

// ================= ROLE CHECK =================
export const isAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return next(new ApiError(STATUS_CODES.FORBIDDEN, `${MESSAGES.FORBIDDEN}: Admin access required.`));
  }
  next();
};

export const isSubAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== "subadmin") {
    return next(new ApiError(STATUS_CODES.FORBIDDEN, `${MESSAGES.FORBIDDEN}: Subadmin access required.`));
  }
  next();
};

export const isDealer = (req, res, next) => {
  if (!req.user || req.user.role !== "dealer") {
    return next(new ApiError(STATUS_CODES.FORBIDDEN, `${MESSAGES.FORBIDDEN}: Dealer access required.`));
  }
  next();
};

// export const isFranchise = (req, res, next) => {
//   if (!req.user || req.user.role !== "franchise") {
//     return next(new ApiError(STATUS_CODES.FORBIDDEN, `${MESSAGES.FORBIDDEN}: Franchise access required.`));
//   }
//   next();
// };

export const isFranchise = (req, res, next) => {
  if (
    !req.user ||
    req.user.role !== "franchise" ||
    !req.user.franchiseId
  ) {
    return next(new ApiError(403, "Franchise access required"));
  }
  next();
};

// export const isFranchise = (req, res, next) => {
//   if (req.role !== "franchise" || !req.franchiseId) {
//     return next(new ApiError(403, "Franchise access required"));
//   }
//   next();
// };

export const isUser = (req, res, next) => {
  if (!req.user || req.user.role !== "user") {
    return next(new ApiError(STATUS_CODES.FORBIDDEN, `${MESSAGES.FORBIDDEN}: User role required.`));
  }
  next();
};


export const isinspection = (req, res, next) => {
  if (!req.user || req.user.role !== "inspection") {
    return next(new ApiError(STATUS_CODES.FORBIDDEN, `${MESSAGES.FORBIDDEN}: inspection access required.`));
  }
  next();
}
 


 
// ================= OPTIONAL AUTHENTICATE (Guest Access) =================
 
// Ye middleware agar token ho toh user ki detail nikal lega,
// aur agar na ho toh error nahi dega, bas next() kar dega.
export const optionalAuthenticate = async (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");
 
  if (!token) {
    return next(); // Token nahi hai toh koi baat nahi, aage badho
  }
 
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = {
      id: decoded.userId, // Dhyaan dein: Aapke payload mein 'userId' hai
      role: decoded.role
    };
    next();
  } catch (err) {
    // Token galat hai toh bhi ignore karo, guest ki tarah treat karo
    next();
  }
};
 