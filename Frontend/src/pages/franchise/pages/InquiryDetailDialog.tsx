
// import { useState, useEffect } from "react";
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import { Car, MapPin, User, Phone, Mail, Handshake, X, Trash2, Loader2 } from "lucide-react";

// export const InquiryDetailDialog = ({ 
//   open, setOpen, inquiry, statusStyles, formatPrice, formatDate, 
//   onUpdateStatus, onStartFinalize, onDelete, isUpdating 
// }: any) => {
  
//   // Local state for UI reflect
//   const [currentStatus, setCurrentStatus] = useState(inquiry?.status);

//   // Sync state when inquiry changes
//   useEffect(() => {
//     if (inquiry) {
//       setCurrentStatus(inquiry.status);
//     }
//   }, [inquiry?.status, inquiry?._id]);

//   if (!inquiry) return null;

//   const safeRender = (val: any) => {
//     if (!val) return "N/A";
//     if (typeof val === "object") return val.name || "N/A";
//     return val;
//   };

//   const handleStatusChange = async (id: string, newStatus: string) => {
//     setCurrentStatus(newStatus); 
//     try {
//       await onUpdateStatus(id, newStatus);
//     } catch (error) {
//       setCurrentStatus(inquiry.status);
//     }
//   };

//   return (
//     <Dialog open={open} onOpenChange={setOpen}>
//       <DialogContent className="glass-card border-border max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl">
//         <DialogHeader>
//           <DialogTitle className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
//               <Car className="h-5 w-5 text-primary" />
//             </div>
//             <span className="text-xl font-bold uppercase">
//               {safeRender(inquiry.car?.make)} {safeRender(inquiry.car?.model)}
//             </span>
//           </DialogTitle>
//           <DialogDescription className="font-medium uppercase text-[10px] tracking-widest">
//             Inquiry received on {formatDate(inquiry.createdAt)}
//           </DialogDescription>
//         </DialogHeader>

//         <div className="space-y-6 py-4">
//           {/* Car Image */}
//           <div className="relative h-48 rounded-2xl overflow-hidden shadow-md">
//             <img src={inquiry.car?.images?.[0]} className="w-full h-full object-cover" alt="car" />
//             <div className="absolute top-3 right-3">
//               <Badge className={`${statusStyles?.className || "bg-primary"} border backdrop-blur-sm uppercase px-4`}>
//                 {currentStatus}
//               </Badge>
//             </div>
//           </div>

//           {/* Details Grid */}
//           <div className="grid grid-cols-2 gap-4">
//             <div className="p-4 rounded-2xl bg-slate-50 border">
//               <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Expected Price</p>
//               <p className="text-xl font-black text-primary">{formatPrice(inquiry.car?.expectedPrice)}</p>
//             </div>
//             <div className="p-4 rounded-2xl bg-slate-50 border">
//               <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Location</p>
//               <p className="text-xl font-black flex items-center gap-2 uppercase">
//                 <MapPin className="h-5 w-5 text-slate-400" /> 
//                 {safeRender(inquiry.car?.city)}
//               </p>
//             </div>
//           </div>

//           {/* Buyer Info */}
//           <div className="p-5 rounded-2xl bg-slate-50 border space-y-4">
//             <h4 className="font-black uppercase text-xs tracking-widest flex items-center gap-2 text-primary">
//               <User className="h-4 w-4" /> Buyer Information
//             </h4>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="flex items-center gap-3 font-bold text-slate-700">
//                 <User className="h-4 w-4 text-slate-400" /> {inquiry.buyerName}
//               </div>
//               <div className="flex items-center gap-3 font-bold text-slate-700">
//                 <Phone className="h-4 w-4 text-slate-400" /> {inquiry.buyerPhone}
//               </div>
//             </div>
//           </div>

//           {/* Update Status Buttons */}
//           {currentStatus !== "sold" && (
//             <div className="space-y-3">
//               <div className="flex items-center gap-2">
//                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Update Status</p>
//                 {isUpdating && <Loader2 className="w-3 h-3 animate-spin text-primary" />}
//               </div>
//               <div className="flex flex-wrap gap-2">
//                 {["pending", "contacted", "closed", "converted"].map((s) => (
//                   <Button 
//                     key={s} 
//                     variant={currentStatus === s ? "default" : "outline"} 
//                     size="sm" 
//                     className="rounded-full uppercase font-bold text-[10px] px-4 transition-all"
//                     onClick={() => handleStatusChange(inquiry._id, s)} 
//                     disabled={isUpdating}
//                   >
//                     {s}
//                   </Button>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Finalize Logic */}
//           {currentStatus === "converted" && (
//             <div className="p-4 rounded-2xl bg-green-50 border border-green-100 space-y-4">
//               <h4 className="font-black uppercase text-xs text-green-700 flex items-center gap-2 italic">
//                 <Handshake className="h-5 w-5" /> Negotiation Stage
//               </h4>
//               <Button className="w-full bg-green-600 hover:bg-green-700 rounded-xl font-bold uppercase h-12 shadow-lg" onClick={onStartFinalize}>
//                 Finalize Deal Now
//               </Button>
//             </div>
//           )}
//         </div>

//         <DialogFooter className="gap-2 border-t pt-4">
//           <Button variant="outline" className="rounded-xl font-bold uppercase text-xs" onClick={() => setOpen(false)}>
//             <X className="h-4 w-4 mr-2" /> Close
//           </Button>
//           <Button variant="destructive" className="rounded-xl font-bold uppercase text-xs" onClick={() => { setOpen(false); onDelete(inquiry); }}>
//             <Trash2 className="h-4 w-4 mr-2" /> Delete
//           </Button>
//         </DialogFooter>
//       </DialogContent>
//     </Dialog>
//   );
// };

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Car, MapPin, User, Phone, Mail, X, Trash2, Loader2, CalendarDays, DollarSign } from "lucide-react";

export const InquiryDetailDialog = ({ open, setOpen, inquiry, statusStyles, formatPrice, formatDate, onUpdateStatus, onDelete, isUpdating }: any) => {

  // Local state for UI reflect
  const [currentStatus, setCurrentStatus] = useState(inquiry?.status);

  // Sync state when inquiry changes
  useEffect(() => {
    if (inquiry) {
      setCurrentStatus(inquiry.status);
    }
  }, [inquiry?.status, inquiry?._id]);

  if (!inquiry) return null;

  const safeRender = (val: any) => {
    if (!val) return "N/A";
    if (typeof val === "object") return val.name || "N/A";
    return val;
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    setCurrentStatus(newStatus);
    try {
      await onUpdateStatus(id, newStatus);
    } catch (error) {
      // Revert if error
      setCurrentStatus(inquiry.status);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* max-h-[95vh] and flex-col added to prevent overflow */}
      <DialogContent className="sm:max-w-[550px] w-[95vw] max-h-[95vh] p-0 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
        
        {/* Scrollable Area */}
        <div className="overflow-y-auto flex-1">
          <div className="relative">
            {/* Car Image */}
            <div className="h-60 overflow-hidden relative">
              <img 
                src={inquiry.car?.images?.[0] || "https://via.placeholder.com/600x400?text=Car+Image"} 
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" 
                alt={`${safeRender(inquiry.car?.make)} ${safeRender(inquiry.car?.model)}`} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 text-white w-full">
                <DialogTitle className="text-2xl sm:text-3xl font-extrabold mb-1 flex items-center gap-2">
                  <Car className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
                  {safeRender(inquiry.car?.make)} {safeRender(inquiry.car?.model)}
                </DialogTitle>
                <DialogDescription className="text-sm flex items-center gap-2 text-gray-300">
                  <CalendarDays className="h-4 w-4" /> Inquiry received on {formatDate(inquiry.createdAt)}
                </DialogDescription>
              </div>
            </div>

            {/* Status Badge */}
            <div className="absolute top-4 right-4">
              <Badge className={`${statusStyles?.className || "bg-blue-500"} text-white border-2 border-white backdrop-blur-sm uppercase px-4 py-1.5 text-xs font-bold rounded-full shadow-lg`}>
                {currentStatus}
              </Badge>
            </div>
          </div>

          <div className="p-6 space-y-7">
            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-gradient-to-br from-green-50 to-green-100 border border-green-200">
                <p className="text-[11px] font-bold text-green-700 uppercase tracking-widest mb-1">Expected Price</p>
                <p className="text-2xl font-black text-green-800 flex items-center gap-1">
                  <DollarSign className="h-6 w-6" /> {formatPrice(inquiry.car?.expectedPrice)}
                </p>
              </div>
              <div className="p-5 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200">
                <p className="text-[11px] font-bold text-blue-700 uppercase tracking-widest mb-1">Location</p>
                <p className="text-xl font-black flex items-center gap-2 uppercase text-blue-800">
                  <MapPin className="h-5 w-5" /> 
                  {safeRender(inquiry.car?.city)}
                </p>
              </div>
            </div>

            {/* Buyer Information */}
            <div className="p-5 rounded-xl bg-gray-50 border border-gray-200 shadow-sm space-y-4">
              <h4 className="font-black uppercase text-sm tracking-widest flex items-center gap-2 text-gray-700 border-b pb-3 mb-3">
                <User className="h-5 w-5 text-gray-500" /> Buyer Information
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                <div className="flex items-center gap-3 font-semibold text-gray-800">
                  <User className="h-4 w-4 text-gray-400 shrink-0" /> {inquiry.buyerName}
                </div>
                <div className="flex items-center gap-3 font-semibold text-gray-800">
                  <Phone className="h-4 w-4 text-gray-400 shrink-0" /> {inquiry.buyerPhone}
                </div>
                {inquiry.buyer?.email && (
                  <div className="flex items-center gap-3 font-semibold text-gray-800 sm:col-span-2">
                    <Mail className="h-4 w-4 text-gray-400 shrink-0" /> {inquiry.buyer.email}
                  </div>
                )}
              </div>
              {inquiry.buyerMessage && (
                  <div className="mt-4 p-3 bg-gray-100 rounded-lg border border-gray-200 text-sm italic text-gray-600">
                      "{inquiry.buyerMessage}"
                  </div>
              )}
            </div>

            {/* Status Update Buttons - No special Finalize box anymore */}
            {currentStatus !== "sold" && (
              <div className="space-y-4 p-5 rounded-xl bg-white border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-black text-gray-500 uppercase tracking-[0.2em]">Update Status</p>
                  {isUpdating && <Loader2 className="w-4 h-4 animate-spin text-primary" />}
                </div>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {["pending", "contacted", "closed", "converted"].map((s) => (
                    <Button 
                      key={s} 
                      variant={currentStatus === s ? "default" : "outline"} 
                      size="sm" 
                      className="rounded-full uppercase font-bold text-[10px] sm:text-[11px] px-4 sm:px-5 py-2 transition-all shadow-sm"
                      onClick={() => handleStatusChange(inquiry._id, s)} 
                      disabled={isUpdating}
                    >
                      {s}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <DialogFooter className="flex flex-col sm:flex-row gap-3 p-6 border-t bg-gray-50 shrink-0">
          <Button 
            variant="outline" 
            className="rounded-xl font-bold uppercase text-xs px-5 py-3 border-gray-300 text-gray-700 w-full sm:w-auto" 
            onClick={() => setOpen(false)}
          >
            <X className="h-4 w-4 mr-2" /> Close
          </Button>
          <Button 
            variant="destructive" 
            className="rounded-xl font-bold uppercase text-xs px-5 py-3 hover:bg-red-700 w-full sm:w-auto" 
            onClick={() => { setOpen(false); onDelete(inquiry); }}
          >
            <Trash2 className="h-4 w-4 mr-2" /> Delete Inquiry
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};