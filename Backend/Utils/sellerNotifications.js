import { sendMessage } from "./otpUtils.js";
import { Brand, CarModel } from "../Models/brand.model.js";

// Car ka naam banata hai: "2020 Hyundai i20 Sportz"
const getCarName = async (car) => {
  try {
    const [b, m] = await Promise.all([
      Brand.findById(car.brand).select("name").lean(),
      CarModel.findById(car.model).select("name").lean(),
    ]);
    return (
      [car.year, b?.name, m?.name, car.variant].filter(Boolean).join(" ") ||
      car.make ||
      "Car"
    );
  } catch {
    return car.make || "Car";
  }
};

// Date ko "15 Nov 2026" format me
const formatDate = (d) =>
  d
    ? new Date(d).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "N/A";

// ===== inspection_scheduled (Seller ko) =====
export const notifyInspectionScheduled = async (car, date, time) => {
  try {
    if (!car?.sellerMobile) return console.warn("inspection_scheduled: sellerMobile nahi mila");
    const carName = await getCarName(car);
    await sendMessage(
      car.sellerMobile,
      "inspection_scheduled",
      {
        field_1: car.sellerName || "Customer",
        field_2: carName,
        field_3: formatDate(date),
        field_4: String(time || "N/A"),
      },
      car.listedBy ? String(car.listedBy) : null
    );
  } catch (e) {
    console.error("inspection_scheduled WhatsApp error:", e.message);
  }
};

// ===== inspector_assigned (Seller ko) =====
export const notifyInspectorAssigned = async (car, inspector) => {
  try {
    if (!car?.sellerMobile) return console.warn("inspector_assigned: sellerMobile nahi mila");
    const carName = await getCarName(car);
    await sendMessage(
      car.sellerMobile,
      "inspector_assigned",
      {
        field_1: carName,
        field_2: inspector?.fullName || inspector?.name || "Inspector",
        field_3: inspector?.phone || "N/A",
      },
      car.listedBy ? String(car.listedBy) : null
    );
  } catch (e) {
    console.error("inspector_assigned WhatsApp error:", e.message);
  }
};