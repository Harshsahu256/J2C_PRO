// // src/components/franchise/listing-verification/dialogs/ListingVerificationAssignDialog.tsx
// import React from "react";
// import {
//   Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
// } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import { CarListing, inspection } from "../../listing-verification/ListingVerification"; // Import types

// interface ListingVerificationAssignDialogProps {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   selectedCar: CarListing | null;
//   inspections: inspection[];
//   selectedinspectionId: string;
//   oninspectionIdChange: (id: string) => void;
//   onSubmit: () => Promise<void>;
// }

// const ListingVerificationAssignDialog: React.FC<ListingVerificationAssignDialogProps> = ({
//   open, onOpenChange, selectedCar, inspections, selectedinspectionId, oninspectionIdChange, onSubmit
// }) => {
//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent>
//         <DialogHeader><DialogTitle>Select inspection for {selectedCar?.make} {selectedCar?.model}</DialogTitle></DialogHeader>
//         <div className="py-4">
//           <select
//             className="w-full border p-3 rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-blue-500"
//             onChange={e => oninspectionIdChange(e.target.value)}
//             value={selectedinspectionId}
//           >
//             <option value="">-- Choose an inspection --</option>
//             {inspections.map(i => (
//               <option key={i._id} value={i._id}>{i.fullName} ({i.phone})</option>
//             ))}
//           </select>
//         </div>
//         <DialogFooter>
//           <Button onClick={onSubmit} disabled={!selectedinspectionId} className="w-full bg-purple-600">
//             Confirm Assignment
//           </Button>
//         </DialogFooter>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default ListingVerificationAssignDialog;
 
import React, { useState, useEffect } from "react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CarListing } from "../../listing-verification/ListingVerification";
import { getInspectorsStatusApi } from "@/services/franchiseService";
import { Loader2, AlertCircle } from "lucide-react";
 
interface ListingVerificationAssignDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedCar: CarListing | null;
  selectedinspectionId: string;
  oninspectionIdChange: (id: string) => void;
  onSubmit: () => Promise<void>;
}
 
const ListingVerificationAssignDialog: React.FC<ListingVerificationAssignDialogProps> = ({
  open, onOpenChange, selectedCar, selectedinspectionId, oninspectionIdChange, onSubmit
}) => {
  const [loading, setLoading] = useState(false);
  const [inspectorsStatus, setInspectorsStatus] = useState<any[]>([]);
 
  useEffect(() => {
    const fetchStatus = async () => {
      // 🕵️‍♂️ DEBUGGING LOGS: चेक करें कि क्या डेटा आ रहा है
      console.log("Dialog Status:", open);
      console.log("Selected Car Data:", selectedCar);
 
      // चेक करें कि क्या प्रॉपर्टीज़ मौजूद हैं
      if (open && selectedCar && (selectedCar.scheduledDate || selectedCar.userPreferredDate)) {
       
        // डेट को सही फॉर्मेट में लाएं (अगर scheduledDate नहीं है तो userPreferredDate लें)
        const rawDate = selectedCar.scheduledDate || selectedCar.userPreferredDate;
        const time = selectedCar.scheduledTime || selectedCar.userPreferredTime;
 
        if (!rawDate || !time) {
            console.error("Missing Date or Time for API Call");
            return;
        }
 
        setLoading(true);
        try {
          // Date को YYYY-MM-DD फॉर्मेट में बदलें
          const dateStr = new Date(rawDate).toISOString().split('T')[0];
         
          console.log(`Calling API with Date: ${dateStr}, Time: ${time}`);
 
          const response = await getInspectorsStatusApi(dateStr, time);
         
          if (response.success) {
            console.log("API Success Response:", response.data);
            setInspectorsStatus(response.data);
          }
        } catch (err: any) {
          console.error("API Call Failed Error:", err.response?.data || err.message);
        } finally {
          setLoading(false);
        }
      } else {
        console.warn("Conditions not met for API call. Check open, scheduledDate, and scheduledTime");
      }
    };
 
    if (open) {
        fetchStatus();
    }
  }, [open, selectedCar]);
 
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Assign Inspector</DialogTitle>
          <DialogDescription>
            Scheduling for {selectedCar?.brand?.name} {selectedCar?.model?.name}
          </DialogDescription>
        </DialogHeader>
 
        <div className="py-4 space-y-4">
          <label className="text-sm font-bold text-slate-700">Choose Available Inspector</label>
         
          {loading ? (
            <div className="flex flex-col items-center justify-center py-6 gap-2">
              <Loader2 className="w-6 h-6 animate-spin text-purple-600" />
              <span className="text-xs text-slate-500">Checking availability...</span>
            </div>
          ) : (
            <select
              className="w-full border p-3 rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-purple-500 outline-none"
              onChange={e => oninspectionIdChange(e.target.value)}
              value={selectedinspectionId}
            >
              <option value="">-- Select Inspector --</option>
              {inspectorsStatus.length > 0 ? (
                inspectorsStatus.map(ins => (
                  <option key={ins._id} value={ins._id} disabled={ins.isBusy}>
                    {ins.fullName} {ins.isBusy ? " (❌ Busy)" : " (✅ Available)"}
                  </option>
                ))
              ) : (
                <option disabled>No inspectors found</option>
              )}
            </select>
          )}
        </div>
 
        <DialogFooter>
          <Button
            onClick={onSubmit}
            disabled={!selectedinspectionId || loading}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold h-12 rounded-xl"
          >
            {loading ? "Please wait..." : "Confirm Assignment"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
 
export default ListingVerificationAssignDialog;
 