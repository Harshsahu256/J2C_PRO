


// import React from "react";
// import { Card, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import {
//   Eye, XCircle, Loader2, UserPlus, CalendarDays,
//   ClipboardCheck, User, Phone, FileText,
//   CheckCircle2, Edit3, MessageSquareText,
//   MapPin,
//   Fuel,
//   Cog,
//   Gauge,
//   Calendar
// } from "lucide-react";
// import { CarListing, TabStatus, statusConfig, inspection } from "../listing-verification/ListingVerification";

// interface ListingVerificationCarCardProps {
//   car: CarListing;
//   activeTab: TabStatus;
//   statusConfig: typeof statusConfig;
//   inspections: inspection[];
//   getinspectionName: (id?: string) => string;
//   getinspectionPhone: (id?: string) => string;
//   formatDate: (d?: string) => string;
//   formatPrice: (price?: number) => string;
//   onScheduleClick: (car: CarListing) => void;
//   onAssignClick: (car: CarListing) => void;
//   onViewReportClick: (car: CarListing) => Promise<void>;
//   onDetailsClick: (car: CarListing) => void;
//   onEditClick: (car: CarListing) => void;
//   onRejectClick: (car: CarListing) => void;
//   onViewInquiriesClick: (car: CarListing) => Promise<void>;
//   onMarkSoldClick: (car: CarListing) => void;
// }

// const ListingVerificationCarCard: React.FC<ListingVerificationCarCardProps> = ({
//   car,
//   activeTab,
//   statusConfig,
//   getinspectionName,
//   getinspectionPhone,
//   formatDate,
//   formatPrice,
//   onScheduleClick,
//   onAssignClick,
//   onViewReportClick,
//   onDetailsClick,
//   onEditClick,
//   onRejectClick,
//   onViewInquiriesClick,
//   onMarkSoldClick   // 👈 ADD
// }) => {
//   return (
//     <Card className="overflow-hidden border-none shadow-lg group hover:shadow-xl transition-shadow duration-300 ease-in-out">
//       <div className="h-48 relative overflow-hidden">
//         <img
//           src={car.images?.[0] || "https://placehold.co/600x400?text=No+Image"}
//           className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
//           alt="car"
//         />
//         <Badge className="absolute top-3 right-3 capitalize shadow-md" variant={car.inspectionStatus === 'completed' ? 'secondary' : 'default'}>
//           {car.inspectionStatus}
//         </Badge>
//         <Badge className={`absolute top-3 left-3 capitalize shadow-md ${statusConfig[car.status]?.color || 'bg-gray-200 text-gray-800'}`}>
//           {statusConfig[car.status]?.icon} <span className="ml-1">{statusConfig[car.status]?.label}</span>
//         </Badge>
//       </div>

//       <CardContent className="p-5 space-y-4">
//         <div>
//           <h3 className="font-bold text-xl">{car.brand?.name} {car.model?.name} {car.variant}</h3>
//           <p className="text-2xl font-bold text-primary mt-1">
//             {formatPrice(car.expectedPrice)}
//           </p>
//         </div>

//         <div className="text-sm text-muted-foreground space-y-1.5">
//          <div className="flex items-center gap-1.5">
//   <MapPin className="w-4 h-4 text-gray-500" />
//   <span>{car.state?.name}</span> - 
//   <span>{car.city?.name || "N/A"}</span>
// </div>
//           <div className="flex items-center gap-3">
//             <p className="flex items-center gap-1.5">
//               <Fuel className="w-4 h-4 text-gray-500" /> {car.fuelType}
//             </p>
//             <p className="flex items-center gap-1.5">
//               <Cog className="w-4 h-4 text-gray-500" /> {car.transmission}
//             </p>
//           </div>
//           <p className="flex items-center gap-1.5">
//             <Calendar className="w-4 h-4 text-gray-500" /> {car.year}
//             <span className="mx-1">•</span>
//             <Gauge className="w-4 h-4 text-gray-500" /> {car.kmDriven?.toLocaleString()} km
//           </p>
//         </div>

//         {activeTab === "pending_verification" && (car.scheduledDate || car.assignedinspection) && car.inspectionStatus !== 'completed' && (
//           <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 space-y-1.5 text-xs text-blue-800">
//             <p className="font-bold flex items-center gap-1.5">
//               <ClipboardCheck className="w-4 h-4" /> Inspection Details
//             </p>
//             {car.scheduledDate && (
//               <p className="flex items-center gap-1 font-medium">
//                 <CalendarDays className="w-3.5 h-3.5" /> {formatDate(car.scheduledDate)} at {car.scheduledTime}
//               </p>
//             )}
//             {car.assignedinspection && (
//               <div className="flex flex-col gap-1">
//                 <p className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {getinspectionName(car.assignedinspection)}</p>
//                 <p className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {getinspectionPhone(car.assignedinspection)}</p>
//               </div>
//             )}
//              {/* New status messages for pending verification */}
//             {car.inspectionStatus === "scheduled" && !car.scheduledDate && (
//                  <p className="flex items-center gap-1 font-medium text-amber-600">
//                      <Loader2 className="w-3.5 h-3.5 animate-spin" /> Schedule Request Pending...
//                  </p>
//              )}
//              {car.inspectionStatus === "user_rejected_schedule" && ( // Assuming a new status for rejected schedule
//                  <p className="flex items-center gap-1 font-medium text-red-600">
//                      <XCircle className="w-3.5 h-3.5" /> Schedule Request Rejected by User
//                  </p>
//              )}
//           </div>
//         )}

//         <div className="space-y-2 pt-2">
//           {activeTab === "pending_verification" && (
//             <>
//               {car.inspectionStatus === "pending" && (
//                 <Button className="w-full" onClick={() => onScheduleClick(car)}>
//                   <CalendarDays className="w-4 h-4 mr-2" /> Schedule Now
//                 </Button>
//               )}
//               {/* Display messages for 'scheduled' and 'user_rejected_schedule' states */}
//               {car.inspectionStatus === "scheduled" && (
//                  <p className="w-full text-center py-2 text-sm font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-md flex items-center justify-center">
//                      <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Schedule Request Pending...
//                  </p>
//               )}
//                {car.inspectionStatus === "user_rejected_schedule" && (
//                  <p className="w-full text-center py-2 text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-md flex items-center justify-center">
//                      <XCircle className="w-4 h-4 mr-2" /> Schedule Request Rejected
//                  </p>
//               )}
//               {car.inspectionStatus === "user_accepted" && (
//                 <Button className="w-full bg-purple-600 hover:bg-purple-700" onClick={() => onAssignClick(car)}>
//                   <UserPlus className="w-4 h-4 mr-2" /> Assign inspection
//                 </Button>
//               )}
//               {car.inspectionStatus === "completed" && car.status !== "live" && car.status !== "sold" && (
//                 <Button className="w-full bg-blue-600 hover:bg-blue-700 font-bold" onClick={() => onViewReportClick(car)}>
//                   <FileText className="w-4 h-4 mr-2" /> View Report & Make Live
//                 </Button>
//               )}
//               <div className="grid grid-cols-2 gap-2">
//                 <Button variant="outline" size="sm" className="w-full" onClick={() => onDetailsClick(car)}>
//                   <Eye className="w-4 h-4 mr-2" /> Details
//                 </Button>
//                 <Button variant="outline" size="sm" className="w-full" onClick={() => onEditClick(car)}>
//                    <Edit3 className="w-4 h-4 mr-2" /> Edit
//                 </Button>
//               </div>
//               <Button variant="destructive" size="sm" className="w-full" onClick={() => onRejectClick(car)}>
//                   <XCircle className="w-4 h-4 mr-2" /> Reject Listing
//               </Button>
//             </>
//           )}

//           {activeTab === "approved" && (
//             <>
//               {car.inspectionStatus === "completed" && car.status !== "live" && car.status !== "sold" && (
//                 <Button className="w-full bg-blue-600 hover:bg-blue-700 font-bold" onClick={() => onViewReportClick(car)}>
//                   <FileText className="w-4 h-4 mr-2" /> View Report & Make Live
//                 </Button>
//               )}
//               <Button variant="outline" size="sm" className="w-full" onClick={() => onDetailsClick(car)}>
//                 <Eye className="w-4 h-4 mr-2" /> View Details
//               </Button>
//             </>
//           )}

//           {activeTab === "live" && (
//             <>
//               {car.inspectionStatus === "completed" && (
//                 <Button className="w-full bg-blue-600 hover:bg-blue-700 font-bold" onClick={() => onViewReportClick(car)}>
//                   <FileText className="w-4 h-4 mr-2" /> View Report
//                 </Button>
//               )}
//               <Button variant="outline" size="sm" className="w-full" onClick={() => onDetailsClick(car)}>
//                 <Eye className="w-4 h-4 mr-2" /> View Details
//               </Button>
//               <Button className="w-full bg-teal-600 hover:bg-teal-700 font-bold mt-2" onClick={() => onViewInquiriesClick(car)}>
//                   <MessageSquareText className="w-4 h-4 mr-2" /> View Inquiries
//               </Button>
//               <Button
//   className="w-full bg-indigo-600 hover:bg-indigo-700 font-bold"
//   onClick={() => onMarkSoldClick(car)}
// >
//   <CheckCircle2 className="w-4 h-4 mr-2" />
//   Mark as Sold
// </Button>
//             </>
//           )}

//           {activeTab === "sold" && (
//             <>
//               {car.inspectionStatus === "completed" && (
//                 <Button className="w-full bg-blue-600 hover:bg-blue-700 font-bold" onClick={() => onViewReportClick(car)}>
//                   <FileText className="w-4 h-4 mr-2" /> View Report
//                 </Button>
//               )}
//                <Button variant="outline" size="sm" className="w-full" onClick={() => onDetailsClick(car)}>
//                   <Eye className="w-4 h-4 mr-2" /> View Details
//                 </Button>
//             </>
//           )}

//           {activeTab === "rejected" && (
//             <Button variant="outline" size="sm" className="w-full" onClick={() => onDetailsClick(car)}>
//                <Eye className="w-4 h-4 mr-2" /> View Details
//             </Button>
//           )}
//         </div>
//       </CardContent>
//     </Card>
//   );
// };

// export default ListingVerificationCarCard;

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Eye, XCircle, Loader2, UserPlus, CalendarDays,
  ClipboardCheck, User, Phone, FileText,
  CheckCircle2, Edit3, MessageSquareText,
  MapPin, Fuel, Cog, Gauge, Calendar, Receipt,
} from "lucide-react";
import { CarListing, TabStatus, statusConfig, inspection } from "../listing-verification/ListingVerification";

interface ListingVerificationCarCardProps {
  car: CarListing;
  activeTab: TabStatus;
  statusConfig: typeof statusConfig;
  inspections: inspection[];
  getinspectionName: (id?: string) => string;
  getinspectionPhone: (id?: string) => string;
  formatDate: (d?: string) => string;
  formatPrice: (price?: number) => string;
  onScheduleClick: (car: CarListing) => void;
  onAssignClick: (car: CarListing) => void;
  onViewReportClick: (car: CarListing) => Promise<void>;
  onDetailsClick: (car: CarListing) => void;
  onEditClick: (car: CarListing) => void;
  onRejectClick: (car: CarListing) => void;
  onViewInquiriesClick: (car: CarListing) => Promise<void>;
  onMarkSoldClick: (car: CarListing) => void;
  // ── NEW: Invoice button handler ──
  onViewInvoiceClick: (car: CarListing) => void;
}

const ListingVerificationCarCard: React.FC<ListingVerificationCarCardProps> = ({
  car,
  activeTab,
  statusConfig,
  getinspectionName,
  getinspectionPhone,
  formatDate,
  formatPrice,
  onScheduleClick,
  onAssignClick,
  onViewReportClick,
  onDetailsClick,
  onEditClick,
  onRejectClick,
  onViewInquiriesClick,
  onMarkSoldClick,
  onViewInvoiceClick,   // ← NEW
}) => {
  return (
    <Card className="overflow-hidden border-none shadow-lg group hover:shadow-xl transition-shadow duration-300 ease-in-out">
      <div className="h-48 relative overflow-hidden">
        <img
          src={car.images?.[0] || "https://placehold.co/600x400?text=No+Image"}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          alt="car"
        />
        <Badge className="absolute top-3 right-3 capitalize shadow-md" variant={car.inspectionStatus === 'completed' ? 'secondary' : 'default'}>
          {car.inspectionStatus}
        </Badge>
        <Badge className={`absolute top-3 left-3 capitalize shadow-md ${statusConfig[car.status]?.color || 'bg-gray-200 text-gray-800'}`}>
          {statusConfig[car.status]?.icon} <span className="ml-1">{statusConfig[car.status]?.label}</span>
        </Badge>
      </div>

      <CardContent className="p-5 space-y-4">
        <div>
          <h3 className="font-bold text-xl">
            {typeof car.brand === 'object' ? (car.brand as any)?.name : car.make}{' '}
            {typeof car.model === 'object' ? (car.model as any)?.name : car.model}{' '}
            {car.variant}
          </h3>
          <p className="text-2xl font-bold text-primary mt-1">
            {formatPrice(car.expectedPrice)}
          </p>
        </div>

        <div className="text-sm text-muted-foreground space-y-1.5">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-gray-500" />
            <span>{car.state?.name}</span> -
            <span>{car.city?.name || "N/A"}</span>
          </div>
          <div className="flex items-center gap-3">
            <p className="flex items-center gap-1.5">
              <Fuel className="w-4 h-4 text-gray-500" /> {car.fuelType}
            </p>
            <p className="flex items-center gap-1.5">
              <Cog className="w-4 h-4 text-gray-500" /> {car.transmission}
            </p>
          </div>
          <p className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-gray-500" /> {car.year}
            <span className="mx-1">•</span>
            <Gauge className="w-4 h-4 text-gray-500" /> {car.kmDriven?.toLocaleString()} km
          </p>
        </div>

        {/* Inspection details for pending tab */}
        {activeTab === "pending_verification" && (car.scheduledDate || car.assignedinspection) && car.inspectionStatus !== 'completed' && (
          <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 space-y-1.5 text-xs text-blue-800">
            <p className="font-bold flex items-center gap-1.5">
              <ClipboardCheck className="w-4 h-4" /> Inspection Details
            </p>
            {car.scheduledDate && (
              <p className="flex items-center gap-1 font-medium">
                <CalendarDays className="w-3.5 h-3.5" /> {formatDate(car.scheduledDate)} at {car.scheduledTime}
              </p>
            )}
            {car.assignedinspection && (
              <div className="flex flex-col gap-1">
                <p className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {getinspectionName(car.assignedinspection)}</p>
                <p className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {getinspectionPhone(car.assignedinspection)}</p>
              </div>
            )}
            {car.inspectionStatus === "scheduled" && !car.scheduledDate && (
              <p className="flex items-center gap-1 font-medium text-amber-600">
                <Loader2 className="w-3.5 h-3.5 animate-spin" /> Schedule Request Pending...
              </p>
            )}
            {car.inspectionStatus === "user_rejected_schedule" && (
              <p className="flex items-center gap-1 font-medium text-red-600">
                <XCircle className="w-3.5 h-3.5" /> Schedule Request Rejected by User
              </p>
            )}
          </div>
        )}

        {/* ── ACTION BUTTONS ── */}
        <div className="space-y-2 pt-2">

          {/* PENDING TAB */}
          {activeTab === "pending_verification" && (
            <>
              {car.inspectionStatus === "pending" && (
                <Button className="w-full" onClick={() => onScheduleClick(car)}>
                  <CalendarDays className="w-4 h-4 mr-2" /> Schedule Now
                </Button>
              )}
              {car.inspectionStatus === "scheduled" && (
                <p className="w-full text-center py-2 text-sm font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-md flex items-center justify-center">
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Schedule Request Pending...
                </p>
              )}
              {car.inspectionStatus === "user_rejected_schedule" && (
                <p className="w-full text-center py-2 text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-md flex items-center justify-center">
                  <XCircle className="w-4 h-4 mr-2" /> Schedule Request Rejected
                </p>
              )}
              {car.inspectionStatus === "user_accepted" && (
                <Button className="w-full bg-purple-600 hover:bg-purple-700" onClick={() => onAssignClick(car)}>
                  <UserPlus className="w-4 h-4 mr-2" /> Assign inspection
                </Button>
              )}
              {car.inspectionStatus === "completed" && car.status !== "live" && car.status !== "sold" && (
                <Button className="w-full bg-blue-600 hover:bg-blue-700 font-bold" onClick={() => onViewReportClick(car)}>
                  <FileText className="w-4 h-4 mr-2" /> View Report & Make Live
                </Button>
              )}
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm" className="w-full" onClick={() => onDetailsClick(car)}>
                  <Eye className="w-4 h-4 mr-2" /> Details
                </Button>
                <Button variant="outline" size="sm" className="w-full" onClick={() => onEditClick(car)}>
                  <Edit3 className="w-4 h-4 mr-2" /> Edit
                </Button>
              </div>
              <Button variant="destructive" size="sm" className="w-full" onClick={() => onRejectClick(car)}>
                <XCircle className="w-4 h-4 mr-2" /> Reject Listing
              </Button>
            </>
          )}

          {/* APPROVED TAB */}
          {activeTab === "approved" && (
            <>
              {car.inspectionStatus === "completed" && car.status !== "live" && car.status !== "sold" && (
                <Button className="w-full bg-blue-600 hover:bg-blue-700 font-bold" onClick={() => onViewReportClick(car)}>
                  <FileText className="w-4 h-4 mr-2" /> View Report & Make Live
                </Button>
              )}
              <Button variant="outline" size="sm" className="w-full" onClick={() => onDetailsClick(car)}>
                <Eye className="w-4 h-4 mr-2" /> View Details
              </Button>
            </>
          )}

          {/* LIVE TAB */}
          {activeTab === "live" && (
            <>
              {car.inspectionStatus === "completed" && (
                <Button className="w-full bg-blue-600 hover:bg-blue-700 font-bold" onClick={() => onViewReportClick(car)}>
                  <FileText className="w-4 h-4 mr-2" /> View Report
                </Button>
              )}
              <Button variant="outline" size="sm" className="w-full" onClick={() => onDetailsClick(car)}>
                <Eye className="w-4 h-4 mr-2" /> View Details
              </Button>
              <Button className="w-full bg-teal-600 hover:bg-teal-700 font-bold mt-2" onClick={() => onViewInquiriesClick(car)}>
                <MessageSquareText className="w-4 h-4 mr-2" /> View Inquiries
              </Button>
              <Button
                className="w-full bg-indigo-600 hover:bg-indigo-700 font-bold"
                onClick={() => onMarkSoldClick(car)}
              >
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Mark as Sold
              </Button>
            </>
          )}

          {/* ── SOLD TAB ── */}
          {activeTab === "sold" && (
            <>
              {/* ── NEW: Invoice / Payment History button ── */}
              <Button
                className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold shadow-sm"
                onClick={() => onViewInvoiceClick(car)}
              >
                <Receipt className="w-4 h-4 mr-2" />
                Payment History / Invoice
              </Button>

              {car.inspectionStatus === "completed" && (
                <Button className="w-full bg-blue-600 hover:bg-blue-700 font-bold" onClick={() => onViewReportClick(car)}>
                  <FileText className="w-4 h-4 mr-2" /> View Report
                </Button>
              )}
              <Button variant="outline" size="sm" className="w-full" onClick={() => onDetailsClick(car)}>
                <Eye className="w-4 h-4 mr-2" /> View Details
              </Button>
            </>
          )}

          {/* REJECTED TAB */}
          {activeTab === "rejected" && (
            <Button variant="outline" size="sm" className="w-full" onClick={() => onDetailsClick(car)}>
              <Eye className="w-4 h-4 mr-2" /> View Details
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ListingVerificationCarCard;