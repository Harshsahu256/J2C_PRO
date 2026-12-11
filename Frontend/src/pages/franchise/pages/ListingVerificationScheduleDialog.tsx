// // src/components/franchise/listing-verification/dialogs/ListingVerificationScheduleDialog.tsx
// import React from "react";
// import {
//   Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
// } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { CarListing } from "../../listing-verification/ListingVerification"; // Import types

// interface ListingVerificationScheduleDialogProps {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   selectedCar: CarListing | null;
//   scheduleData: { date: string; time: string };
//   onScheduleDataChange: React.Dispatch<React.SetStateAction<{ date: string; time: string }>>;
//   onSubmit: () => Promise<void>;
// }

// const ListingVerificationScheduleDialog: React.FC<ListingVerificationScheduleDialogProps> = ({
//   open, onOpenChange, selectedCar, scheduleData, onScheduleDataChange, onSubmit
// }) => {
//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent className="sm:max-w-[425px]">
//         <DialogHeader><DialogTitle>Schedule Inspection for {selectedCar?.make} {selectedCar?.model}</DialogTitle></DialogHeader>
//         <div className="grid gap-4 py-4">
//           <div className="space-y-2">
//             <Label htmlFor="schedule-date">Date</Label>
//             <Input
//               id="schedule-date"
//               type="date"
//               className="w-full"
//               onChange={e => onScheduleDataChange({ ...scheduleData, date: e.target.value })}
//               value={scheduleData.date}
//             />
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="schedule-time">Time Slot</Label>
//             <Input
//               id="schedule-time"
//               type="time"
//               className="w-full"
//               onChange={e => onScheduleDataChange({ ...scheduleData, time: e.target.value })}
//               value={scheduleData.time}
//             />
//           </div>
//         </div>
//         <DialogFooter>
//           <Button onClick={onSubmit} className="w-full">Send Schedule to User</Button>
//         </DialogFooter>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default ListingVerificationScheduleDialog;


// import React from "react";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogFooter,
//   DialogDescription,
// } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Clock } from "lucide-react"; // आइकन के लिए
// import { CarListing } from "../../listing-verification/ListingVerification";

// interface ListingVerificationScheduleDialogProps {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   selectedCar: CarListing | null;
//   scheduleData: { date: string; time: string };
//   onScheduleDataChange: React.Dispatch<React.SetStateAction<{ date: string; time: string }>>;
//   onSubmit: () => Promise<void>;
// }

// const ListingVerificationScheduleDialog: React.FC<ListingVerificationScheduleDialogProps> = ({
//   open,
//   onOpenChange,
//   selectedCar,
//   scheduleData,
//   onScheduleDataChange,
//   onSubmit,
// }) => {
//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent className="sm:max-w-[425px] border-t-4 border-t-slate-900">
//         <DialogHeader>
//           <DialogTitle className="text-xl font-bold text-slate-900">
//             Set Inspection Schedule
//           </DialogTitle>
//           <DialogDescription>
//             Scheduling inspection for {selectedCar?.make} {selectedCar?.model}.
//           </DialogDescription>
//         </DialogHeader>

//         {/* 🔥 तुलना कार्ड: यहाँ पुरानी और नई तारीख दिखेगी */}
//         {(selectedCar?.userPreferredDate || selectedCar?.scheduledDate) && (
//           <div className="space-y-3 mb-4 mt-2">
            
//             {/* 1. जो एडमिन ने पहले भेजा था (Previous Proposal) */}
//             {selectedCar?.scheduledDate && (
//               <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg opacity-60">
//                 <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">Your Last Proposed Time</p>
//                 <p className="text-sm font-medium text-slate-700">
//                   {new Date(selectedCar.scheduledDate).toLocaleDateString("en-IN")} at {selectedCar.scheduledTime}
//                 </p>
//               </div>
//             )}

//             {/* 2. जो यूजर ने अब माँगा है (User's New Request) */}
//             {selectedCar?.userPreferredDate && (
//               <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg shadow-sm ring-1 ring-orange-500/20">
//                 <p className="text-[10px] font-black text-orange-600 uppercase tracking-tight flex items-center gap-1">
//                    <Clock className="w-3 h-3" /> User's Requested Time
//                 </p>
//                 <p className="text-sm font-black text-orange-900">
//                   {new Date(selectedCar.userPreferredDate).toLocaleDateString("en-IN")} at {selectedCar.userPreferredTime}
//                 </p>
//                 {selectedCar.rescheduleReason && (
//                   <p className="text-[11px] text-orange-700 italic mt-1 border-t border-orange-100 pt-1">
//                     "{selectedCar.rescheduleReason}"
//                   </p>
//                 )}
//               </div>
//             )}
//           </div>
//         )}

//         {/* नया टाइम इनपुट करने के लिए फॉर्म */}
//         <div className="grid gap-5 py-2">
//           <div className="space-y-2">
//             <Label htmlFor="date" className="font-bold text-slate-700 text-sm">New Inspection Date</Label>
//             <Input
//               id="date"
//               type="date"
//               className="focus-visible:ring-slate-900 h-11"
//               onChange={e => onScheduleDataChange({ ...scheduleData, date: e.target.value })}
//               value={scheduleData.date}
//             />
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="time" className="font-bold text-slate-700 text-sm">New Time Slot</Label>
//             <Input
//               id="time"
//               type="time"
//               className="focus-visible:ring-slate-900 h-11"
//               onChange={e => onScheduleDataChange({ ...scheduleData, time: e.target.value })}
//               value={scheduleData.time}
//             />
//           </div>
//         </div>

//         <DialogFooter className="mt-4">
//           <Button 
//             onClick={onSubmit} 
//             className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold h-12 rounded-xl transition-all active:scale-95"
//           >
//             Confirm & Send to User
//           </Button>
//         </DialogFooter>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default ListingVerificationScheduleDialog;




 
import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Clock, Loader2, Info } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { CarListing } from "../../listing-verification/ListingVerification";
 
// ✅ अपनी सर्विस फ़ाइल से API इम्पोर्ट करें (पाथ चेक कर लें)
import { getSlotAvailabilityApi } from "@/services/franchiseService";
 
interface ListingVerificationScheduleDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedCar: CarListing | null;
  scheduleData: { date: string; time: string };
  onScheduleDataChange: React.Dispatch<React.SetStateAction<{ date: string; time: string }>>;
  onSubmit: () => Promise<void>;
}
 
const TIME_SLOTS = [
  { label: "10:00 AM - 11:30 AM", value: "10:00 AM" },
  { label: "11:30 AM - 01:00 PM", value: "11:30 AM" },
  { label: "01:00 PM - 02:30 PM", value: "01:00 PM" },
  { label: "02:30 PM - 04:00 PM", value: "02:30 PM" },
  { label: "04:00 PM - 05:30 PM", value: "04:00 PM" },
];
 
const ListingVerificationScheduleDialog: React.FC<ListingVerificationScheduleDialogProps> = ({
  open,
  onOpenChange,
  selectedCar,
  scheduleData,
  onScheduleDataChange,
  onSubmit,
}) => {
  const [loadingAvailability, setLoadingAvailability] = useState(false);
  const [availabilityData, setAvailabilityData] = useState<{ [key: string]: number }>({});
  const [totalInspectors, setTotalInspectors] = useState(0);
 
  useEffect(() => {
    const checkAvailability = async () => {
      // अगर डेट नहीं है या डायलॉग बंद है तो कॉल न करें
      if (!scheduleData.date || !open) return;
     
      setLoadingAvailability(true);
      try {
        // ✅ अब हम डायरेक्ट API सर्विस का इस्तेमाल कर रहे हैं
        const response = await getSlotAvailabilityApi(scheduleData.date);
 
        if (response.success) {
          setTotalInspectors(response.totalInspectors);
          const counts: { [key: string]: number } = {};
         
          // बुकिंग्स डेटा को मैप करें
          if (response.bookings) {
            response.bookings.forEach((b: any) => {
              counts[b._id] = b.count;
            });
          }
          setAvailabilityData(counts);
        }
      } catch (error: any) {
        console.error("Error fetching availability:", error.message);
      } finally {
        setLoadingAvailability(false);
      }
    };
 
    checkAvailability();
  }, [scheduleData.date, open]);
 
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[450px] border-t-4 border-t-slate-900 overflow-hidden">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-slate-900">
            Set Inspection Schedule
          </DialogTitle>
          <DialogDescription>
            Scheduling inspection for {selectedCar?.brand?.name} {selectedCar?.model?.name}.
          </DialogDescription>
        </DialogHeader>
 
        {/* तुलना कार्ड (User Preferred vs Proposed Time) */}
        {(selectedCar?.userPreferredDate || selectedCar?.scheduledDate) && (
          <div className="space-y-3 mb-4 mt-2">
            {selectedCar?.scheduledDate && (
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg opacity-60">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">Your Last Proposed Time</p>
                <p className="text-sm font-medium text-slate-700">
                  {new Date(selectedCar.scheduledDate).toLocaleDateString("en-IN")} at {selectedCar.scheduledTime}
                </p>
              </div>
            )}
 
            {selectedCar?.userPreferredDate && (
              <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg shadow-sm ring-1 ring-orange-500/20">
                <p className="text-[10px] font-black text-orange-600 uppercase tracking-tight flex items-center gap-1">
                   <Clock className="w-3 h-3" /> User's Requested Time
                </p>
                <p className="text-sm font-black text-orange-900">
                  {new Date(selectedCar.userPreferredDate).toLocaleDateString("en-IN")} at {selectedCar.userPreferredTime}
                </p>
                {selectedCar.rescheduleReason && (
                  <p className="text-[11px] text-orange-700 italic mt-1 border-t border-orange-100 pt-1">
                    "{selectedCar.rescheduleReason}"
                  </p>
                )}
              </div>
            )}
          </div>
        )}
 
        <div className="grid gap-5 py-2">
          {/* तारीख का चुनाव */}
          <div className="space-y-2">
            <Label htmlFor="date" className="font-bold text-slate-700 text-sm">New Inspection Date</Label>
            <Input
              id="date"
              type="date"
              className="focus-visible:ring-slate-900 h-11"
              onChange={e => onScheduleDataChange({ ...scheduleData, date: e.target.value, time: "" })}
              value={scheduleData.date}
              min={new Date().toISOString().split("T")[0]}
            />
          </div>
 
          {/* टाइम स्लॉट का चुनाव */}
          <div className="space-y-2">
            <div className="flex justify-between text-center items-center">
              <Label htmlFor="time" className="font-bold text-slate-700 text-sm">Select Time Slot</Label>
              {scheduleData.date && !loadingAvailability && (
                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-md border border-blue-100">
                  Total Inspectors: {totalInspectors}
                </span>
              )}
            </div>
           
            <Select
              onValueChange={(value) => onScheduleDataChange({ ...scheduleData, time: value })}
              value={scheduleData.time}
              disabled={!scheduleData.date || loadingAvailability}
            >
              <SelectTrigger className="h-14 focus:ring-slate-900">
                {loadingAvailability ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-slate-500" />
                    <span>Checking availability...</span>
                  </div>
                ) : (
                  <SelectValue placeholder={scheduleData.date ? "Choose a time" : "Select date first"} />
                )}
              </SelectTrigger>
              <SelectContent className="max-h-[300px]">
                {TIME_SLOTS.map((slot) => {
                  const bookedCount = availabilityData[slot.value] || 0;
                  const isFull = bookedCount >= totalInspectors && totalInspectors > 0;
                 
                  return (
                    <SelectItem
                      key={slot.value}
                      value={slot.value}
                      disabled={isFull}
                      className="py-3 border-b last:border-0 cursor-pointer"
                    >
                      <div className="flex items-center justify-between w-full min-w-[340px] pr-2">
                        <div className="flex flex-col gap-0.5">
                          <span className={`${isFull ? "text-slate-400 line-through" : "font-semibold text-slate-900"}`}>
                            {slot.label}
                          </span>
                          <div className="flex items-center gap-1.5">
                             <div className={`w-2 h-2 rounded-full ${isFull ? 'bg-red-500' : bookedCount > 0 ? 'bg-orange-500' : 'bg-green-500'}`} />
                             <span className={`text-[11px] font-medium ${isFull ? 'text-red-500' : bookedCount > 0 ? 'text-orange-600' : 'text-green-600'}`}>
                                {isFull ? "Fully Booked" : bookedCount > 0 ? `${bookedCount} Booked` : "Available"}
                             </span>
                          </div>
                        </div>
                       
                        <div className="bg-slate-100 px-2 py-1 rounded text-[11px] font-mono font-bold text-slate-600">
                           {bookedCount}/{totalInspectors}
                        </div>
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
            <div className="flex items-start gap-1 text-[10px] text-slate-500 italic px-1 mt-1 bg-slate-50 p-2 rounded">
               <Info className="w-3.5 h-3.5 text-blue-500 shrink-0" />
               <p>Slot status is based on your franchise inspectors availability. Please choose an available slot to avoid overlaps.</p>
            </div>
          </div>
        </div>
 
        <DialogFooter className="mt-4">
          <Button
            onClick={onSubmit}
            disabled={!scheduleData.date || !scheduleData.time || loadingAvailability}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold h-12 rounded-xl transition-all active:scale-95 disabled:opacity-50"
          >
            {loadingAvailability ? "Please wait..." : "Confirm & Send to User"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
 
export default ListingVerificationScheduleDialog;
 