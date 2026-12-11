
// import { Dialog, DialogContent } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { AspectRatio } from "@/components/ui/aspect-ratio";
// import { ScrollArea } from "@/components/ui/scroll-area";
// import { Separator } from "@/components/ui/separator";
// import {
//   X,
//   Eye,
//   Pencil,
//   Fuel,
//   MapPin,
//   Gauge,
//   Settings2,
//   Calendar,
//   Users,
//   MessageSquare,
//   FileText,
//   ShieldCheck,
//   CalendarDays,
// } from "lucide-react";

// interface ViewDetailsModalProps {
//   isOpen: boolean;
//   onClose: () => void;
//   car: any;
//   onEdit: (car: any) => void;
// }

// const formatPrice = (price: number) => {
//   if (price >= 100000) return `₹${(price / 100000).toFixed(2)} L`;
//   return `₹${price.toLocaleString()}`;
// };

// const formatDate = (dateString: string) => {
//   if (!dateString) return "-";
//   return new Date(dateString).toLocaleDateString("en-GB");
// };

// export const ViewDetailsModal = ({ isOpen, onClose, car, onEdit }: ViewDetailsModalProps) => {
//   if (!car) return null;

//   return (
//     <Dialog open={isOpen} onOpenChange={onClose}>
//       <DialogContent className="max-w-2xl p-0 rounded-2xl overflow-hidden border-none flex flex-col max-h-[90vh] shadow-2xl bg-white">
//         <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
//           {/* Header */}
//           <div className="flex justify-between items-start">
//             <div>
//             // ✅ इसे और भी सुरक्षित बनाएँ (Fallback जोड़ें)
// <h2 className="text-2xl font-bold text-[#1a1f2c]">
//   {typeof car.brand === 'object' ? car.brand?.name : car.brand} {typeof car.model === 'object' ? car.model?.name : car.model}
// </h2>
//               <p className="text-gray-500 font-medium">
//                 {car.variant} • {car.year}
//               </p>
//             </div>
//             <Button
//               variant="ghost"
//               size="icon"
//               className="rounded-full h-8 w-8 text-gray-400"
//               onClick={onClose}
//             >
//               <X className="h-5 w-5" />
//             </Button>
//           </div>

//           {/* ✅ STEP 1: Safe Image Fix */}
//           <AspectRatio
//             ratio={16 / 9}
//             className="rounded-2xl overflow-hidden shadow-sm bg-gray-100"
//           >
//             <img
//               src={car.images?.[0] || "/placeholder-car.jpg"}
//               alt="car"
//               className="object-cover w-full h-full"
//             />
//           </AspectRatio>

//           {/* Price & Status */}
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-3">
//               <span className="text-3xl font-extrabold text-[#0052cc]">
//                 {formatPrice(car.expectedPrice)}
//               </span>
//               {car.negotiable && (
//                 <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
//                   Negotiable
//                 </span>
//               )}
//             </div>
//             <Badge className="bg-green-50 text-green-600 border-none rounded-full px-4 py-1 text-xs font-bold uppercase">
//               {car.status || "Active"}
//             </Badge>
//           </div>

//           {/* Icon Grid Style (Basic Vehicle Info) */}
//           <div className="grid grid-cols-3 gap-y-10 gap-x-4">
//             {[
//               {
//                 label: "KM Driven",
//                 value: `${car.kmDriven?.toLocaleString()} km`,
//                 icon: <Gauge className="w-4 h-4" />,
//               },
//               {
//                 label: "Fuel Type",
//                 value: car.fuelType,
//                 icon: <Fuel className="w-4 h-4" />,
//               },
//               {
//                 label: "Transmission",
//                 value: car.transmission,
//                 icon: <Settings2 className="w-4 h-4" />,
//               },
//               {
//                 label: "Owners",
//                 value: `${car.noOfOwners || 1} Owners`,
//                 icon: <Users className="w-4 h-4" />,
//               },
//               // इसे खोजें और ऐसे बदलें:
// {
//   label: "Location",
//   value: car.registrationCity || car.city?.name || "N/A", // यहाँ .name और fallback जोड़ें
//   icon: <MapPin className="w-4 h-4" />,
// },
//               {
//                 label: "Listed On",
//                 value: formatDate(car.createdAt),
//                 icon: <Calendar className="w-4 h-4" />,
//               },
//             ].map((item, idx) => (
//               <div key={idx} className="space-y-1">
//                 <div className="flex items-center gap-2 text-gray-400">
//                   {item.icon}
//                   <span className="text-[10px] font-bold uppercase tracking-wider">
//                     {item.label}
//                   </span>
//                 </div>
//                 <p className="font-bold text-base text-[#1a1f2c]">
//                   {item.value || "-"}
//                 </p>
//               </div>
//             ))}
//           </div>

//           {/* Description */}
//           <div className="space-y-2">
//             <h4 className="text-sm font-bold text-[#1a1f2c]">Description</h4>
//             <p className="text-sm text-gray-500 leading-relaxed font-medium">
//               {car.description || "Well maintained vehicle in pristine condition."}
//             </p>
//           </div>

//           {/* ✅ STEP 2: Registration & Legal Section */}
//           <div className="space-y-4">
//             <h4 className="text-sm font-bold text-[#1a1f2c] border-b pb-1 flex items-center gap-2">
//               <FileText className="w-4 h-4 text-[#0052cc]" /> Registration & Legal
//             </h4>
//             <div className="grid grid-cols-2 gap-4 text-sm">
//               <div>
//                 <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">Reg. Number</p>
//                 <p className="font-bold text-[#1a1f2c]">{car.registrationNumber || "-"}</p>
//               </div>
//               <div>
//                 <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">Reg. State</p>
//                 <p className="font-bold text-[#1a1f2c]">{car.registrationState || "-"}</p>
//               </div>
//               <div>
//                 <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">RC Available</p>
//                 <Badge variant="secondary" className="mt-1">
//                   {car.rcAvailable ? "Yes" : "No"}
//                 </Badge>
//               </div>
//             </div>
//           </div>

//           {/* ✅ STEP 3: Insurance Details Section */}
//           <div className="space-y-4">
//             <h4 className="text-sm font-bold text-[#1a1f2c] border-b pb-1 flex items-center gap-2">
//               <ShieldCheck className="w-4 h-4 text-[#0052cc]" /> Insurance Details
//             </h4>
//             <div className="grid grid-cols-2 gap-4 text-sm">
//               <div>
//                 <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">Insurance Type</p>
//                 <p className="font-bold text-[#1a1f2c]">{car.insuranceType || "-"}</p>
//               </div>
//               <div>
//                 <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">Insurance Expiry</p>
//                 <p className="font-bold text-[#1a1f2c]">{formatDate(car.insuranceExpiry)}</p>
//               </div>
//               <div className="col-span-2">
//                 <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">Insurance Mismatch</p>
//                 <p className="font-bold text-[#1a1f2c]">{car.insuranceMismatch || "No Mismatch"}</p>
//               </div>
//             </div>
//           </div>

//           {/* ✅ STEP 4: Road Tax & Extra Info Section */}
//           <div className="space-y-4">
//             <h4 className="text-sm font-bold text-[#1a1f2c] border-b pb-1 flex items-center gap-2">
//               <CalendarDays className="w-4 h-4 text-[#0052cc]" /> Road Tax & Extra Info
//             </h4>
//             <div className="grid grid-cols-2 gap-4 text-sm">
//               <div>
//                 <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">Road Tax Status</p>
//                 <p className="font-bold text-[#1a1f2c]">{car.roadTaxPaid || "-"}</p>
//               </div>
//               <div>
//                 <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">Road Tax Validity</p>
//                 <p className="font-bold text-[#1a1f2c]">{formatDate(car.roadTaxValidity)}</p>
//               </div>
//               <div>
//                 <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">Duplicate Key</p>
//                 <p className="font-bold text-[#1a1f2c]">
//                   {car.duplicateKey ? "Available" : "Not Available"}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">CNG/LPG in RC</p>
//                 <p className="font-bold text-[#1a1f2c]">
//                   {car.cngLpgFitmentInRC ? "Yes" : "No"}
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Footer Stats */}
//           <div className="flex items-center gap-6 text-xs text-gray-400 pt-4 font-medium border-t">
//             <span className="flex items-center gap-1.5">
//               <Eye className="h-4 w-4" /> {car.views || 0} Views
//             </span>
//             <span className="flex items-center gap-1.5">
//               <MessageSquare className="h-4 w-4" /> {car.inquiries || 0} Inquiries
//             </span>
//           </div>
//         </div>

//         {/* Footer actions */}
//         <div className="p-5 bg-gray-50/50 border-t flex justify-end gap-3 px-8 shrink-0">
//           <Button
//             variant="outline"
//             className="rounded-lg h-10 px-6 font-bold border-gray-200 text-gray-600 hover:bg-gray-100"
//             onClick={onClose}
//           >
//             Close
//           </Button>
//           <Button
//             className="bg-[#0052cc] hover:bg-[#0041a3] rounded-lg h-10 px-6 font-bold flex items-center gap-2 shadow-sm"
//             onClick={() => {
//               onClose();
//               onEdit(car);
//             }}
//           >
//             <Pencil className="w-4 h-4" /> Edit Listing
//           </Button>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// };

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  X,
  Eye,
  Pencil,
  Fuel,
  MapPin,
  Gauge,
  Settings2,
  Calendar,
  Users,
  MessageSquare,
  FileText,
  ShieldCheck,
  CalendarDays,
} from "lucide-react";

interface ViewDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  car: any;
  onEdit: (car: any) => void;
}

const formatPrice = (price: number) => {
  if (price >= 100000) return `₹${(price / 100000).toFixed(2)} L`;
  return `₹${price.toLocaleString()}`;
};

const formatDate = (dateString: string) => {
  if (!dateString) return "-";
  return new Date(dateString).toLocaleDateString("en-GB");
};

export const ViewDetailsModal = ({ isOpen, onClose, car, onEdit }: ViewDetailsModalProps) => {
  if (!car) return null;

  // Insurance Expiry sirf Comprehensive / Third Party par dikhega
  const showInsuranceExpiry =
    car.insuranceType === "Comprehensive" || car.insuranceType === "Third Party";

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl p-0 rounded-2xl overflow-hidden border-none flex flex-col max-h-[90vh] shadow-2xl bg-white">
        <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold text-[#1a1f2c]">
                {typeof car.brand === 'object' ? car.brand?.name : car.brand} {typeof car.model === 'object' ? car.model?.name : car.model}
              </h2>
              <p className="text-gray-500 font-medium">
                {car.variant} • {car.year}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full h-8 w-8 text-gray-400"
              onClick={onClose}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Safe Image */}
          <AspectRatio
            ratio={16 / 9}
            className="rounded-2xl overflow-hidden shadow-sm bg-gray-100"
          >
            <img
              src={car.images?.[0] || "/placeholder-car.jpg"}
              alt="car"
              className="object-cover w-full h-full"
            />
          </AspectRatio>

          {/* Price & Status */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl font-extrabold text-[#0052cc]">
                {formatPrice(car.expectedPrice)}
              </span>
              {car.negotiable && (
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  Negotiable
                </span>
              )}
            </div>
            <Badge className="bg-green-50 text-green-600 border-none rounded-full px-4 py-1 text-xs font-bold uppercase">
              {car.status || "Active"}
            </Badge>
          </div>

          {/* Icon Grid Style (Basic Vehicle Info) */}
          <div className="grid grid-cols-3 gap-y-10 gap-x-4">
            {[
              {
                label: "KM Driven",
                value: `${car.kmDriven?.toLocaleString()} km`,
                icon: <Gauge className="w-4 h-4" />,
              },
              {
                label: "Fuel Type",
                value: car.fuelType,
                icon: <Fuel className="w-4 h-4" />,
              },
              {
                label: "Transmission",
                value: car.transmission,
                icon: <Settings2 className="w-4 h-4" />,
              },
              {
                label: "Owners",
                value: `${car.noOfOwners || 1} Owners`,
                icon: <Users className="w-4 h-4" />,
              },
              {
                label: "Location",
                value: car.registrationCity || car.city?.name || "N/A",
                icon: <MapPin className="w-4 h-4" />,
              },
              {
                label: "Listed On",
                value: formatDate(car.createdAt),
                icon: <Calendar className="w-4 h-4" />,
              },
            ].map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center gap-2 text-gray-400">
                  {item.icon}
                  <span className="text-[10px] font-bold uppercase tracking-wider">
                    {item.label}
                  </span>
                </div>
                <p className="font-bold text-base text-[#1a1f2c]">
                  {item.value || "-"}
                </p>
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-[#1a1f2c]">Description</h4>
            <p className="text-sm text-gray-500 leading-relaxed font-medium">
              {car.description || "Well maintained vehicle in pristine condition."}
            </p>
          </div>

          {/* Registration & Legal Section */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-[#1a1f2c] border-b pb-1 flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#0052cc]" /> Registration & Legal
            </h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">Reg. Number</p>
                <p className="font-bold text-[#1a1f2c] uppercase">{car.registrationNumber ? String(car.registrationNumber).toUpperCase() : "-"}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">Reg. State</p>
                <p className="font-bold text-[#1a1f2c]">{car.registrationState || "-"}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">RC Available</p>
                <Badge variant="secondary" className="mt-1">
                  {car.rcAvailable ? "Yes" : "No"}
                </Badge>
              </div>
            </div>
          </div>

          {/* Insurance Details Section */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-[#1a1f2c] border-b pb-1 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#0052cc]" /> Insurance Details
            </h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">Insurance Type</p>
                <p className="font-bold text-[#1a1f2c]">{car.insuranceType || "-"}</p>
              </div>
              {showInsuranceExpiry && (
                <div>
                  <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">Insurance Expiry</p>
                  <p className="font-bold text-[#1a1f2c]">{formatDate(car.insuranceExpiry)}</p>
                </div>
              )}
              <div className="col-span-2">
                <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">Insurance Mismatch</p>
                <p className="font-bold text-[#1a1f2c]">{car.insuranceMismatch || "No Mismatch"}</p>
              </div>
            </div>
          </div>

          {/* Road Tax & Extra Info Section */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-[#1a1f2c] border-b pb-1 flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-[#0052cc]" /> Road Tax & Extra Info
            </h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">Road Tax Status</p>
                <p className="font-bold text-[#1a1f2c]">{car.roadTaxPaid || "-"}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">Road Tax Validity</p>
                <p className="font-bold text-[#1a1f2c]">{formatDate(car.roadTaxValidity)}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">Duplicate Key</p>
                <p className="font-bold text-[#1a1f2c]">
                  {car.duplicateKey ? "Available" : "Not Available"}
                </p>
              </div>
              <div>
                <p className="text-gray-400 text-xs uppercase font-bold tracking-wider">CNG/LPG in RC</p>
                <p className="font-bold text-[#1a1f2c]">
                  {car.cngLpgFitmentInRC ? "Yes" : "No"}
                </p>
              </div>
            </div>
          </div>

          {/* Footer Stats */}
          <div className="flex items-center gap-6 text-xs text-gray-400 pt-4 font-medium border-t">
            <span className="flex items-center gap-1.5">
              <Eye className="h-4 w-4" /> {car.views || 0} Views
            </span>
            <span className="flex items-center gap-1.5">
              <MessageSquare className="h-4 w-4" /> {car.inquiries || 0} Inquiries
            </span>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-5 bg-gray-50/50 border-t flex justify-end gap-3 px-8 shrink-0">
          <Button
            variant="outline"
            className="rounded-lg h-10 px-6 font-bold border-gray-200 text-gray-600 hover:bg-gray-100"
            onClick={onClose}
          >
            Close
          </Button>
          <Button
            className="bg-[#0052cc] hover:bg-[#0041a3] rounded-lg h-10 px-6 font-bold flex items-center gap-2 shadow-sm"
            onClick={() => {
              onClose();
              onEdit(car);
            }}
          >
            <Pencil className="w-4 h-4" /> Edit Listing
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};