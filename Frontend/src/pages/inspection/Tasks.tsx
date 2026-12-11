// import { useEffect, useState, useRef, useMemo } from "react";
// import { useInspection } from "@/context/InspectionContext";
// import { getinspectionTasks, submitInspectionReport } from "@/services/inspectionService.js";
// import { useNavigate } from "react-router-dom";
 
// // UI Components
// import { Card, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Badge } from "@/components/ui/badge";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"; // Ensure you have this or use native select
// import { INSPECTION_STEPS, CONDITION_OPTIONS } from "@/lib/inspection-data";
 
// // Icons (Added Clock icon)
// import {
//   Car, Calendar, Play, ArrowLeft, ArrowRight, Send, X,
//   Camera, Check, MapPin, AlertCircle, Loader2, Clock
// } from "lucide-react";
 
// /* ──────────────────────────────────────────────────────────────
//    🛠️ CONFIG & HELPERS
//    ────────────────────────────────────────────────────────────── */
 
// const compressImage = (file: File): Promise<string> => {
//   return new Promise((resolve) => {
//     const reader = new FileReader();
//     reader.readAsDataURL(file);
//     reader.onload = (event) => {
//       const img = new Image();
//       img.src = event.target?.result as string;
//       img.onload = () => {
//         const canvas = document.createElement("canvas");
//         const MAX_WIDTH = 800;
//         const scaleSize = MAX_WIDTH / img.width;
//         canvas.width = MAX_WIDTH;
//         canvas.height = img.height * scaleSize;
//         const ctx = canvas.getContext("2d");
//         ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
//         resolve(canvas.toDataURL("image/jpeg", 0.7));
//       };
//     };
//   });
// };
 
// /* ─────────────────────── Sub-Component: PartField ─────────────────────── */
// const PartField = ({ field, isInvalid }: { field: any, isInvalid: boolean }) => {
//   const { inspectionData, updatePart } = useInspection();
//   // Part object structure: status, conditions, comment, image, numericValue, textValue (new)
//   const part = inspectionData[field.id] || { status: null, conditions:[], comment: "", image: null, textValue: "" };
 
//   return (
//     <div className={`p-5 bg-card border rounded-2xl space-y-4 shadow-sm transition-all duration-300 ${isInvalid ? "border-red-500 bg-red-50/30 ring-1 ring-red-500" : "border-border"}`}>
//       <div className="flex items-start justify-between gap-4">
//         <div className="space-y-1">
//           <div className="flex items-center gap-2">
//             <h4 className="font-semibold text-base text-foreground">{field.label}</h4>
//             {isInvalid && <Badge variant="destructive" className="text-[9px] h-4">Required</Badge>}
//           </div>
//           <p className="text-xs text-muted-foreground">
//              {field.requiresImage ? "Image required" : "Fill details"}
//           </p>
//         </div>
       
//         {/* Camera is only shown if requiresImage is true */}
//         {field.requiresImage && (
//          <CameraCapture
//   image={part.image} // Preview dikhane ke liye
//   onCapture={(result: { preview: string, rawFile: File }) => {
//     updatePart(field.id, {
//       image: result.preview,
//       rawFile: result.rawFile // Asli file save ho rahi hai
//     });
//   }}
//   label={field.label}
//   isRequired={field.requiresImage}
// />
//         )}
//       </div>
 
//       {/* 🟢 TYPE: STATUS (OK / NOT OK) */}
//       {(field.type === "status" || field.type === "tyre") && (
//         <div className="flex gap-3">
//           <Button
//             type="button"
//             variant={part.status === "ok" ? "default" : "outline"}
//             onClick={() => updatePart(field.id, { status: "ok", conditions:[] })}
//             className={`flex-1 h-11 ${part.status === "ok" ? "bg-green-600 hover:bg-green-700 text-white" : ""}`}
//           >
//             OK
//           </Button>
//           <Button
//             type="button"
//             variant={part.status === "not_ok" ? "destructive" : "outline"}
//             onClick={() => updatePart(field.id, { status: "not_ok" })}
//             className="flex-1 h-11"
//           >
//             Not OK
//           </Button>
//         </div>
//       )}
 
//       {/* 🟢 TYPE: NUMERIC */}
//       {field.type === "numeric" && (
//         <Input
//             type="number"
//             placeholder={`Enter ${field.label} ${field.unit ? `(${field.unit})` : ""}`}
//             value={part.numericValue || ""}
//             onChange={(e) => updatePart(field.id, { numericValue: Number(e.target.value), status: "ok" })}
//             className={`max-w-full h-11 ${isInvalid ? "border-red-500" : ""}`}
//         />
//       )}
 
//       {/* 🟢 TYPE: TEXT (Registration, RTO etc) */}
//       {field.type === "text" && (
//          <Input
//             type="text"
//             placeholder={`Enter ${field.label}`}
//             value={part.textValue || ""}
//             onChange={(e) => updatePart(field.id, { textValue: e.target.value, status: "ok" })}
//             className={`max-w-full h-11 ${isInvalid ? "border-red-500" : ""}`}
//          />
//       )}
 
//       {/* 🟢 TYPE: DATE */}
//       {field.type === "date" && (
//          <Input
//             type="date"
//             value={part.textValue || ""}
//             onChange={(e) => updatePart(field.id, { textValue: e.target.value, status: "ok" })}
//             className={`max-w-full h-11 ${isInvalid ? "border-red-500" : ""}`}
//          />
//       )}
 
//       {/* 🟢 TYPE: SELECT (Dropdowns) */}
//       {field.type === "select" && (
//         <div className="relative">
//           <select
//             className={`w-full h-11 px-3 rounded-md border bg-background text-sm ${isInvalid ? "border-red-500" : "border-input"}`}
//             value={part.textValue || ""}
//             onChange={(e) => updatePart(field.id, { textValue: e.target.value, status: "ok" })}
//           >
//             <option value="" disabled>Select {field.label}</option>
//             {field.selectOptions?.map((opt: string) => (
//               <option key={opt} value={opt}>{opt}</option>
//             ))}
//           </select>
//         </div>
//       )}
 
//       {/* 🔴 Conditions Logic (Only for Status fields when NOT OK) */}
//       {part.status === "not_ok" && (field.type === "status" || field.type === "tyre") && (
//         <div className="flex flex-wrap gap-2 pt-1 animate-in fade-in slide-in-from-top-1">
//           {CONDITION_OPTIONS.map((c) => (
//             <Badge
//               key={c.value}
//               variant={part.conditions?.includes(c.value) ? "destructive" : "outline"}
//               className="px-3 py-1 cursor-pointer transition-all"
//               onClick={() => {
//                 const updated = part.conditions?.includes(c.value)
//                   ? part.conditions.filter(item => item !== c.value)
//                   : [...(part.conditions || []), c.value];
//                 updatePart(field.id, { conditions: updated });
//               }}
//             >
//               {c.label}
//             </Badge>
//           ))}
//         </div>
//       )}
 
//       {/* Comment Box */}
//       <Textarea
//         placeholder="Add remarks..."
//         value={part.comment || ""}
//         onChange={(e) => updatePart(field.id, { comment: e.target.value })}
//         className="text-sm mt-2"
//       />
//     </div>
//   );
// };
 
// const CameraCapture = ({ image, onCapture, label, isRequired }: any) => {
//   const [isProcessing, setIsProcessing] = useState(false);
//   const inputRef = useRef<HTMLInputElement>(null);
 
//   const handleCapture = (e: any) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
 
//     // 1. Photo dikhane ke liye temporary URL banayein
//     const previewUrl = URL.createObjectURL(file);
   
//     // 2. Original file aur preview dono ko bhej dein
//     onCapture({ preview: previewUrl, rawFile: file });
//   };
 
//   return (
//     <div className="flex flex-col items-center gap-1">
//       <input
//         ref={inputRef}
//         type="file"
//         accept="image/*"
//         capture="environment"
//         className="hidden"
//         onChange={handleCapture}
//       />
//       {image ? (
//         <div className="relative w-16 h-16 rounded-lg overflow-hidden border-2 border-green-500" onClick={() => inputRef.current?.click()}>
//           <img src={image} alt={label} className="w-full h-full object-cover" />
//           <div className="absolute top-0 right-0 bg-green-500 p-0.5"><Check className="h-2.5 w-2.5 text-white" /></div>
//         </div>
//       ) : (
//         <Button
//           type="button" variant="outline" disabled={isProcessing}
//           className={`h-16 w-16 flex flex-col items-center justify-center border-dashed border-2 ${isRequired ? "border-orange-400 bg-orange-50/50" : ""}`}
//           onClick={() => inputRef.current?.click()}
//         >
//           <Camera className="h-5 w-5 text-muted-foreground" />
//           <span className="text-[8px] mt-1 uppercase font-bold text-muted-foreground">{isRequired ? "Evidence" : "Photo"}</span>
//         </Button>
//       )}
//     </div>
//   );
// };
 
// /* ─────────────────────── Main Engine Component ─────────────────────── */
// const InspectionEngine = () => {
//   const { activeTask, currentStep, nextStep, prevStep, cancelInspection, inspectionData, updatePart } = useInspection();
//   const[isSubmitting, setIsSubmitting] = useState(false);
//   const navigate = useNavigate();
 
//   // 🟢 TIMER STATE (30 Minutes = 1800 seconds)
//   const [timeLeft, setTimeLeft] = useState(30 * 60);
 
//   // 🟢 TIMER EFFECT LOGIC
//   useEffect(() => {
//     if (timeLeft <= 0) return; // Stop at 0
//     const timerId = setInterval(() => {
//       setTimeLeft((prev) => prev - 1);
//     }, 1000);
//     return () => clearInterval(timerId); // Cleanup on unmount
//   }, [timeLeft]);
 
//   // FORMAT TIMER UI (MM:SS)
//   const formatTime = (seconds: number) => {
//     const m = Math.floor(seconds / 60);
//     const s = seconds % 60;
//     return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
//   };
 
//   // 🛠️ PRE-FILL DATA from Active Task
//   useEffect(() => {
//     if (activeTask && Object.keys(inspectionData).length === 0) {
//       console.log("Pre-filling data from activeTask", activeTask);
     
//       const fieldsToPrefill =[
//         "registrationNumber", "rtoOffice", "city", "rtoNocIssued",
//         "inspectionLocation", "underHypothecation", "branchName",
//         "cngLpgFitmentInRC", "toBeScrapped", "manufacturingMonth",
//         "registrationYear", "registrationMonth", "fitnessUpto"
//       ];
 
//       fieldsToPrefill.forEach((key) => {
//         // @ts-ignore
//         if (activeTask[key]) {
//              if (key === "registrationYear") {
//                 // @ts-ignore
//                 updatePart(key, { numericValue: Number(activeTask[key]), status: "ok" });
//              } else {
//                 // @ts-ignore
//                 updatePart(key, { textValue: String(activeTask[key]), status: "ok" });
//              }
//         }
//       });
//     }
//   },[activeTask]);
 
//   if (!activeTask) return null;
//   const step = INSPECTION_STEPS[currentStep];
 
//   // 🔴 VALIDATION LOGIC
//   const incompleteFields = useMemo(() => {
//     return step.fields.filter(field => {
//       const part = inspectionData[field.id];
//       if (!part) return true;
//       if (field.requiresImage && !part.image) return true;
 
//       if (field.type === "text" || field.type === "select" || field.type === "date") {
//           if (!part.textValue || part.textValue.toString().trim() === "") return true;
//           return false;
//       }
     
//       if (field.type === "numeric") {
//           if (part.numericValue === undefined || part.numericValue === null) return true;
//           return false;
//       }
 
//       if (field.type === "status" || field.type === "tyre") {
//           if (part.status === null) return true;
//           if (part.status === "not_ok" && (!part.conditions?.length && !part.comment?.trim())) return true;
//           return false;
//       }
 
//       return false;
//     });
//   },[step, inspectionData]);
 
//   const canProceed = incompleteFields.length === 0;
// const handleFinalSubmit = async () => {
//   if (!activeTask?._id || !canProceed) return;
//   setIsSubmitting(true);
 
//   try {
//     const formData = new FormData();
   
//     // 1. Basic details add karein
//     formData.append("taskId", activeTask._id);
//     const odo = inspectionData['odometer']?.numericValue || "0";
//     formData.append("odometerReading", String(odo));
 
//     // 2. Inspection Data ki copy banayein (JSON ke liye)
//     const cleanData = { ...inspectionData };
 
//     // 3. Loop chala kar saari files ko FormData mein daalein
//     Object.keys(inspectionData).forEach((key) => {
//       const part = inspectionData[key];
     
//       if (part.rawFile instanceof File) {
//         // Asli file ko 'fieldname' ki jagah part.id (key) dekar bhej rahe hain
//         formData.append(key, part.rawFile);
       
//         // JSON payload se heavy items delete kar dein
//         delete cleanData[key].rawFile;
//         delete cleanData[key].image;
//       }
//     });
 
//     // 4. Final JSON stringify karke bhej dein
//     formData.append("inspectionData", JSON.stringify(cleanData));
 
//     const response = await submitInspectionReport(formData);
   
//     if (response?.success) {
//       navigate("/inspection/Completedinspections");
//     }
//   } catch (error) {
//     console.error("Upload failed:", error);
//     alert("Error submitting report.");
//   } finally {
//     setIsSubmitting(false);
//   }
// };
//   return (
//     <div className="min-h-screen bg-slate-50/50 pb-32">
//       <div className="bg-white border-b px-4 py-4 shadow-sm flex items-center justify-between sticky top-0 z-50">
//         <div className="flex items-center gap-3">
          
//           <div>
//             <p className="text-lg font-bold text-slate-900 leading-tight">
//               {activeTask.make} {activeTask.model}
//             </p>
//             <p className="text-xs text-slate-500 font-medium">
//               {activeTask.registrationNumber || "New Inspection"}
//             </p>
//           </div>
//         </div>
 
//         {/* 🟢 TIMER DISPLAY START */}
//         <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-black tracking-widest border transition-colors duration-300 ${
//             timeLeft <= 300
//             ? "bg-red-50 text-red-600 border-red-200 animate-pulse" // Last 5 mins warning
//             : "bg-slate-100 text-slate-700 border-slate-200"
//           }`}
//         >
//           <Clock className="w-4 h-4" />
//           <span>{formatTime(timeLeft)}</span>
//         </div>
//         {/* 🟢 TIMER DISPLAY END */}
//       </div>
 
//       <div className="max-w-2xl mx-auto px-4 py-6">
//         <div className="mb-8 space-y-4">
//           <div className="flex justify-between items-end">
//              <h2 className="text-2xl font-black text-slate-900 tracking-tight">{step.subtitle}</h2>
//              <span className="text-xs font-bold text-slate-400">Step {currentStep + 1} / {INSPECTION_STEPS.length}</span>
//           </div>
//           <div className="flex gap-1.5 h-1.5">
//             {INSPECTION_STEPS.map((_, i) => (
//               <div key={i} className={`flex-1 rounded-full transition-all duration-500 ${i === currentStep ? "bg-primary w-4" : i < currentStep ? "bg-green-500" : "bg-slate-200"}`} />
//             ))}
//           </div>
//         </div>
 
//         <div className="space-y-6">
//           {step.fields.map((field) => (
//             <PartField
//               key={field.id}
//               field={field}
//               isInvalid={incompleteFields.some(f => f.id === field.id)}
//             />
//           ))}
//         </div>
 
//         {/* 🚨 Validation Message */}
//         {!canProceed && (
//           <div className="mt-8 p-5 bg-red-50 border border-red-200 rounded-2xl flex flex-col gap-3 text-red-600 animate-in fade-in zoom-in-95">
//             <div className="flex items-center gap-2 font-bold">
//               <AlertCircle className="h-5 w-5" />
//               <span>Missing Information</span>
//             </div>
//             <p className="text-xs font-medium leading-relaxed">
//               Please complete the following items:
//               <span className="block mt-2 font-black uppercase text-[10px]">
//                 {incompleteFields.map(f => f.label).join(" • ")}
//               </span>
//             </p>
//           </div>
//         )}
 
//         <div className="bg-white border-t p-4 mt-10 px-4">
//           <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
//             <Button variant="outline" size="lg" onClick={prevStep} disabled={currentStep === 0 || isSubmitting} className="flex-1 rounded-xl h-14 font-bold border-2">
//               <ArrowLeft className="h-5 w-5 mr-2" /> BACK
//             </Button>
           
//             {currentStep === INSPECTION_STEPS.length - 1 ? (
//               <Button onClick={handleFinalSubmit} disabled={!canProceed || isSubmitting} size="lg" className="flex-[2] rounded-xl h-14 bg-green-600 hover:bg-green-700 text-white font-black tracking-widest shadow-lg shadow-green-200">
//                 {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <><Send className="h-5 w-5 mr-2" /> SUBMIT REPORT</>}
//               </Button>
//             ) : (
//               <Button onClick={nextStep} disabled={!canProceed} size="lg" className="flex-[2] rounded-xl h-14 bg-slate-900 hover:bg-primary text-white font-black tracking-widest shadow-lg shadow-slate-200">
//                 NEXT STEP <ArrowRight className="h-5 w-5 ml-2" />
//               </Button>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };
 
// /* ─────────────────────── Tasks Selection Component ─────────────────────── */
// const InspectionTasks = () => {
//   const[tasks, setTasks] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const { activeTask, startInspection } = useInspection();
 
//   useEffect(() => {
//     fetchTasks();
//   },[]);
 
//   const fetchTasks = async () => {
//     try {
//       const res = await getinspectionTasks();
//       if (res?.success) setTasks(res.data);
//     } finally { setLoading(false); }
//   };
 
//   if (activeTask) return <InspectionEngine />;
 
//   return (
//    <div className="w-full px-6 py-10 space-y-10">
//       <div className="space-y-2">
//         {/* <h2 className="text-4xl font-black tracking-tighter text-slate-900 uppercase italic">Task center</h2> */}
//           <h1 className="text-2xl font-bold text-foreground tracking-tight">Task center</h1>
//         <div className="h-1 w-20 bg-primary rounded-full"></div>
//         <p className="text-slate-500 font-medium tracking-tight">You have {tasks.length} vehicle inspections assigned to you.</p>
//       </div>
 
//       <div className="grid gap-6">
//         {loading ? [1,2,3].map(i => <div key={i} className="h-40 w-full bg-slate-100 animate-pulse rounded-3xl" />) :
//           tasks.length > 0 ? tasks.map((task) => (
//             <Card key={task._id} className="group overflow-hidden border-slate-200 hover:border-primary/40 transition-all duration-500 rounded-[2rem] shadow-sm hover:shadow-2xl hover:-translate-y-1 bg-white">
//               <CardContent className="p-0">
//                 <div className="flex flex-col sm:flex-row">
//                   <div className="w-full sm:w-56 h-48 sm:h-auto bg-slate-100 relative overflow-hidden">
//                     <img src={task.images?.[0] || "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=400"} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="car" />
//                     <Badge className="absolute top-4 left-4 bg-white/90 text-primary backdrop-blur-md border-none shadow-xl font-black">NEW</Badge>
//                   </div>
//                   <div className="p-8 flex-1 flex flex-col justify-between gap-6">
//                     <div className="space-y-1">
//                       <h3 className="font-black text-2xl text-slate-900 uppercase tracking-tighter leading-none">{task.make} {task.model}</h3>
//                       <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{task.variant} • {task.year}</p>
//                     </div>
//                     <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6">
//                       <div className="flex gap-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">
//                         <span className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full"><MapPin className="w-3 h-3 text-primary" /> {task.city.name}</span>
//                         <span className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full"><Calendar className="w-3 h-3 text-primary" /> {new Date(task.scheduledDate).toLocaleDateString('en-IN', {day:'2-digit', month:'short'})}</span>
//                       </div>
//                       <Button size="lg" className="rounded-2xl px-10 bg-slate-900 hover:bg-primary transition-all duration-300 font-black tracking-widest shadow-xl group/btn" onClick={() => startInspection(task)}>
//                         START <Play className="w-4 h-4 ml-2 fill-current group-hover/btn:scale-125 transition-transform" />
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           )) : (
//             <div className="text-center py-24 bg-slate-50 border-4 border-dashed border-slate-200 rounded-[3rem] space-y-4">
//               <Car className="h-16 w-16 mx-auto text-slate-200" />
//               <h3 className="text-slate-900 font-black text-xl uppercase italic">Clean Slate!</h3>
//               <p className="text-slate-400 font-bold text-sm max-w-xs mx-auto uppercase tracking-tighter">All assigned vehicle inspections have been completed.</p>
//             </div>
//           )
//         }
//       </div>
//     </div>
//   );
// };
 
// export default InspectionTasks;
 
 
// import { useEffect, useState, useRef, useMemo } from "react";
// import { useInspection } from "@/context/InspectionContext";
// import { getinspectionTasks, submitInspectionReport } from "@/services/inspectionService.js";
// import { useNavigate } from "react-router-dom";
 
// // UI Components
// import { Card, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Badge } from "@/components/ui/badge";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { INSPECTION_STEPS, CONDITION_OPTIONS } from "@/lib/inspection-data";
 
// // Icons
// import {
//   Car, Calendar, Play, ArrowLeft, ArrowRight, Send, X,
//   Camera, Check, MapPin, AlertCircle, Loader2, Clock,
//   Search, Filter, RotateCcw, ChevronDown, Bike, Truck
// } from "lucide-react";
 
// /* ──────────────────────────────────────────────────────────────
//    🛠️ CONFIG & HELPERS  (unchanged)
//    ────────────────────────────────────────────────────────────── */
 
// const compressImage = (file: File): Promise<string> => {
//   return new Promise((resolve) => {
//     const reader = new FileReader();
//     reader.readAsDataURL(file);
//     reader.onload = (event) => {
//       const img = new Image();
//       img.src = event.target?.result as string;
//       img.onload = () => {
//         const canvas = document.createElement("canvas");
//         const MAX_WIDTH = 800;
//         const scaleSize = MAX_WIDTH / img.width;
//         canvas.width = MAX_WIDTH;
//         canvas.height = img.height * scaleSize;
//         const ctx = canvas.getContext("2d");
//         ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
//         resolve(canvas.toDataURL("image/jpeg", 0.7));
//       };
//     };
//   });
// };
 
// /* ─────────────────────── Sub-Component: PartField (unchanged) ─────────────────────── */
// const PartField = ({ field, isInvalid }: { field: any, isInvalid: boolean }) => {
//   const { inspectionData, updatePart } = useInspection();
//   const part = inspectionData[field.id] || { status: null, conditions:[], comment: "", image: null, textValue: "" };
 
//   return (
//     <div className={`p-5 bg-card border rounded-2xl space-y-4 shadow-sm transition-all duration-300 ${isInvalid ? "border-red-500 bg-red-50/30 ring-1 ring-red-500" : "border-border"}`}>
//       <div className="flex items-start justify-between gap-4">
//         <div className="space-y-1">
//           <div className="flex items-center gap-2">
//             <h4 className="font-semibold text-base text-foreground">{field.label}</h4>
//             {isInvalid && <Badge variant="destructive" className="text-[9px] h-4">Required</Badge>}
//           </div>
//           <p className="text-xs text-muted-foreground">
//              {field.requiresImage ? "Image required" : "Fill details"}
//           </p>
//         </div>
//         {field.requiresImage && (
//           <CameraCapture
//             image={part.image}
//             onCapture={(result: { preview: string, rawFile: File }) => {
//               updatePart(field.id, {
//                 image: result.preview,
//                 rawFile: result.rawFile
//               });
//             }}
//             label={field.label}
//             isRequired={field.requiresImage}
//           />
//         )}
//       </div>
 
//       {(field.type === "status" || field.type === "tyre") && (
//         <div className="flex gap-3">
//           <Button
//             type="button"
//             variant={part.status === "ok" ? "default" : "outline"}
//             onClick={() => updatePart(field.id, { status: "ok", conditions:[] })}
//             className={`flex-1 h-11 ${part.status === "ok" ? "bg-green-600 hover:bg-green-700 text-white" : ""}`}
//           >
//             OK
//           </Button>
//           <Button
//             type="button"
//             variant={part.status === "not_ok" ? "destructive" : "outline"}
//             onClick={() => updatePart(field.id, { status: "not_ok" })}
//             className="flex-1 h-11"
//           >
//             Not OK
//           </Button>
//         </div>
//       )}
 
//       {field.type === "numeric" && (
//         <Input
//             type="number"
//             placeholder={`Enter ${field.label} ${field.unit ? `(${field.unit})` : ""}`}
//             value={part.numericValue || ""}
//             onChange={(e) => updatePart(field.id, { numericValue: Number(e.target.value), status: "ok" })}
//             className={`max-w-full h-11 ${isInvalid ? "border-red-500" : ""}`}
//         />
//       )}
 
//       {field.type === "text" && (
//          <Input
//             type="text"
//             placeholder={`Enter ${field.label}`}
//             value={part.textValue || ""}
//             onChange={(e) => updatePart(field.id, { textValue: e.target.value, status: "ok" })}
//             className={`max-w-full h-11 ${isInvalid ? "border-red-500" : ""}`}
//          />
//       )}
 
//       {field.type === "date" && (
//          <Input
//             type="date"
//             value={part.textValue || ""}
//             onChange={(e) => updatePart(field.id, { textValue: e.target.value, status: "ok" })}
//             className={`max-w-full h-11 ${isInvalid ? "border-red-500" : ""}`}
//          />
//       )}
 
//       {field.type === "select" && (
//         <div className="relative">
//           <select
//             className={`w-full h-11 px-3 rounded-md border bg-background text-sm ${isInvalid ? "border-red-500" : "border-input"}`}
//             value={part.textValue || ""}
//             onChange={(e) => updatePart(field.id, { textValue: e.target.value, status: "ok" })}
//           >
//             <option value="" disabled>Select {field.label}</option>
//             {field.selectOptions?.map((opt: string) => (
//               <option key={opt} value={opt}>{opt}</option>
//             ))}
//           </select>
//         </div>
//       )}
 
//       {part.status === "not_ok" && (field.type === "status" || field.type === "tyre") && (
//         <div className="flex flex-wrap gap-2 pt-1 animate-in fade-in slide-in-from-top-1">
//           {CONDITION_OPTIONS.map((c) => (
//             <Badge
//               key={c.value}
//               variant={part.conditions?.includes(c.value) ? "destructive" : "outline"}
//               className="px-3 py-1 cursor-pointer transition-all"
//               onClick={() => {
//                 const updated = part.conditions?.includes(c.value)
//                   ? part.conditions.filter(item => item !== c.value)
//                   : [...(part.conditions || []), c.value];
//                 updatePart(field.id, { conditions: updated });
//               }}
//             >
//               {c.label}
//             </Badge>
//           ))}
//         </div>
//       )}
 
//       <Textarea
//         placeholder="Add remarks..."
//         value={part.comment || ""}
//         onChange={(e) => updatePart(field.id, { comment: e.target.value })}
//         className="text-sm mt-2"
//       />
//     </div>
//   );
// };
 
// /* ─────────────────────── CameraCapture (unchanged) ─────────────────────── */
// const CameraCapture = ({ image, onCapture, label, isRequired }: any) => {
//   const [isProcessing, setIsProcessing] = useState(false);
//   const inputRef = useRef<HTMLInputElement>(null);
 
//   const handleCapture = (e: any) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     const previewUrl = URL.createObjectURL(file);
//     onCapture({ preview: previewUrl, rawFile: file });
//   };
 
//   return (
//     <div className="flex flex-col items-center gap-1">
//       <input
//         ref={inputRef}
//         type="file"
//         accept="image/*"
//         capture="environment"
//         className="hidden"
//         onChange={handleCapture}
//       />
//       {image ? (
//         <div className="relative w-16 h-16 rounded-lg overflow-hidden border-2 border-green-500" onClick={() => inputRef.current?.click()}>
//           <img src={image} alt={label} className="w-full h-full object-cover" />
//           <div className="absolute top-0 right-0 bg-green-500 p-0.5"><Check className="h-2.5 w-2.5 text-white" /></div>
//         </div>
//       ) : (
//         <Button
//           type="button" variant="outline" disabled={isProcessing}
//           className={`h-16 w-16 flex flex-col items-center justify-center border-dashed border-2 ${isRequired ? "border-orange-400 bg-orange-50/50" : ""}`}
//           onClick={() => inputRef.current?.click()}
//         >
//           <Camera className="h-5 w-5 text-muted-foreground" />
//           <span className="text-[8px] mt-1 uppercase font-bold text-muted-foreground">{isRequired ? "Evidence" : "Photo"}</span>
//         </Button>
//       )}
//     </div>
//   );
// };
 
// /* ─────────────────────── InspectionEngine (completely unchanged) ─────────────────────── */
// const InspectionEngine = () => {
//   const { activeTask, currentStep, nextStep, prevStep, cancelInspection, inspectionData, updatePart } = useInspection();
//   const[isSubmitting, setIsSubmitting] = useState(false);
//   const navigate = useNavigate();
 
//   const [timeLeft, setTimeLeft] = useState(30 * 60);
 
//   useEffect(() => {
//     if (timeLeft <= 0) return;
//     const timerId = setInterval(() => {
//       setTimeLeft((prev) => prev - 1);
//     }, 1000);
//     return () => clearInterval(timerId);
//   }, [timeLeft]);
 
//   const formatTime = (seconds: number) => {
//     const m = Math.floor(seconds / 60);
//     const s = seconds % 60;
//     return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
//   };
 
//   useEffect(() => {
//     if (activeTask && Object.keys(inspectionData).length === 0) {
//       const fieldsToPrefill = [
//         "registrationNumber", "rtoOffice", "city", "rtoNocIssued",
//         "inspectionLocation", "underHypothecation", "branchName",
//         "cngLpgFitmentInRC", "toBeScrapped", "manufacturingMonth",
//         "registrationYear", "registrationMonth", "fitnessUpto"
//       ];
//       fieldsToPrefill.forEach((key) => {
//         // @ts-ignore
//         if (activeTask[key]) {
//           if (key === "registrationYear") {
//             // @ts-ignore
//             updatePart(key, { numericValue: Number(activeTask[key]), status: "ok" });
//           } else {
//             // @ts-ignore
//             updatePart(key, { textValue: String(activeTask[key]), status: "ok" });
//           }
//         }
//       });
//     }
//   }, [activeTask]);
 
//   if (!activeTask) return null;
//   const step = INSPECTION_STEPS[currentStep];
 
//   const incompleteFields = useMemo(() => {
//     return step.fields.filter(field => {
//       const part = inspectionData[field.id];
//       if (!part) return true;
//       if (field.requiresImage && !part.image) return true;
//       if (field.type === "text" || field.type === "select" || field.type === "date") {
//         if (!part.textValue || part.textValue.toString().trim() === "") return true;
//         return false;
//       }
//       if (field.type === "numeric") {
//         if (part.numericValue === undefined || part.numericValue === null) return true;
//         return false;
//       }
//       if (field.type === "status" || field.type === "tyre") {
//         if (part.status === null) return true;
//         if (part.status === "not_ok" && (!part.conditions?.length && !part.comment?.trim())) return true;
//         return false;
//       }
//       return false;
//     });
//   }, [step, inspectionData]);
 
//   const canProceed = incompleteFields.length === 0;

//   const handleFinalSubmit = async () => {
//     if (!activeTask?._id || !canProceed) return;
//     setIsSubmitting(true);
//     try {
//       const formData = new FormData();
//       formData.append("taskId", activeTask._id);
//       const odo = inspectionData['odometer']?.numericValue || "0";
//       formData.append("odometerReading", String(odo));
//       const cleanData = { ...inspectionData };
//       Object.keys(inspectionData).forEach((key) => {
//         const part = inspectionData[key];
//         if (part.rawFile instanceof File) {
//           formData.append(key, part.rawFile);
//           delete cleanData[key].rawFile;
//           delete cleanData[key].image;
//         }
//       });
//       formData.append("inspectionData", JSON.stringify(cleanData));
//       const response = await submitInspectionReport(formData);
//       if (response?.success) {
//         navigate("/inspection/Completedinspections");
//       }
//     } catch (error) {
//       console.error("Upload failed:", error);
//       alert("Error submitting report.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-50/50 pb-32">
//       <div className="bg-white border-b px-4 py-4 shadow-sm flex items-center justify-between sticky top-0 z-50">
//         <div className="flex items-center gap-3">
//           <div>
//             <p className="text-lg font-bold text-slate-900 leading-tight">
//               {activeTask.make} {activeTask.model}
//             </p>
//             <p className="text-xs text-slate-500 font-medium">
//               {activeTask.registrationNumber || "New Inspection"}
//             </p>
//           </div>
//         </div>
//         <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-black tracking-widest border transition-colors duration-300 ${
//           timeLeft <= 300
//             ? "bg-red-50 text-red-600 border-red-200 animate-pulse"
//             : "bg-slate-100 text-slate-700 border-slate-200"
//         }`}>
//           <Clock className="w-4 h-4" />
//           <span>{formatTime(timeLeft)}</span>
//         </div>
//       </div>
 
//       <div className="max-w-2xl mx-auto px-4 py-6">
//         <div className="mb-8 space-y-4">
//           <div className="flex justify-between items-end">
//             <h2 className="text-2xl font-black text-slate-900 tracking-tight">{step.subtitle}</h2>
//             <span className="text-xs font-bold text-slate-400">Step {currentStep + 1} / {INSPECTION_STEPS.length}</span>
//           </div>
//           <div className="flex gap-1.5 h-1.5">
//             {INSPECTION_STEPS.map((_, i) => (
//               <div key={i} className={`flex-1 rounded-full transition-all duration-500 ${i === currentStep ? "bg-primary w-4" : i < currentStep ? "bg-green-500" : "bg-slate-200"}`} />
//             ))}
//           </div>
//         </div>
 
//         <div className="space-y-6">
//           {step.fields.map((field) => (
//             <PartField
//               key={field.id}
//               field={field}
//               isInvalid={incompleteFields.some(f => f.id === field.id)}
//             />
//           ))}
//         </div>
 
//         {!canProceed && (
//           <div className="mt-8 p-5 bg-red-50 border border-red-200 rounded-2xl flex flex-col gap-3 text-red-600 animate-in fade-in zoom-in-95">
//             <div className="flex items-center gap-2 font-bold">
//               <AlertCircle className="h-5 w-5" />
//               <span>Missing Information</span>
//             </div>
//             <p className="text-xs font-medium leading-relaxed">
//               Please complete the following items:
//               <span className="block mt-2 font-black uppercase text-[10px]">
//                 {incompleteFields.map(f => f.label).join(" • ")}
//               </span>
//             </p>
//           </div>
//         )}
 
//         <div className="bg-white border-t p-4 mt-10 px-4">
//           <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
//             <Button variant="outline" size="lg" onClick={prevStep} disabled={currentStep === 0 || isSubmitting} className="flex-1 rounded-xl h-14 font-bold border-2">
//               <ArrowLeft className="h-5 w-5 mr-2" /> BACK
//             </Button>
//             {currentStep === INSPECTION_STEPS.length - 1 ? (
//               <Button onClick={handleFinalSubmit} disabled={!canProceed || isSubmitting} size="lg" className="flex-[2] rounded-xl h-14 bg-green-600 hover:bg-green-700 text-white font-black tracking-widest shadow-lg shadow-green-200">
//                 {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <><Send className="h-5 w-5 mr-2" /> SUBMIT REPORT</>}
//               </Button>
//             ) : (
//               <Button onClick={nextStep} disabled={!canProceed} size="lg" className="flex-[2] rounded-xl h-14 bg-slate-900 hover:bg-primary text-white font-black tracking-widest shadow-lg shadow-slate-200">
//                 NEXT STEP <ArrowRight className="h-5 w-5 ml-2" />
//               </Button>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };
 
// /* ─────────────────────── 🆕 Filter Bar Sub-Component ─────────────────────── */
// const DATE_FILTERS = [
//   { label: "All", value: "all" },
//   { label: "Today", value: "today" },
//   { label: "Upcoming", value: "upcoming" },
//   { label: "Past", value: "past" },
// ];

// const VEHICLE_TYPES = ["All", "Car", "Bike", "Truck", "SUV", "Van"];

// interface TaskFilters {
//   search: string;
//   city: string;
//   date: string;
//   vehicleType: string;
//   showFilters: boolean;
// }

// const FilterBar = ({
//   filters,
//   setFilters,
//   cities,
//   totalCount,
//   filteredCount,
// }: {
//   filters: TaskFilters;
//   setFilters: React.Dispatch<React.SetStateAction<TaskFilters>>;
//   cities: string[];
//   totalCount: number;
//   filteredCount: number;
// }) => {
//   const hasActiveFilters =
//     filters.search.trim() !== "" ||
//     filters.city !== "all" ||
//     filters.date !== "all" ||
//     filters.vehicleType !== "All";

//   const resetAll = () => {
//     setFilters(f => ({
//       ...f,
//       search: "",
//       city: "all",
//       date: "all",
//       vehicleType: "All",
//     }));
//   };

//   return (
//     <div className="space-y-3">
//       {/* ── Search Bar ── */}
//       <div className="relative">
//         <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
//         <Input
//           placeholder="Search by registration number or vehicle name..."
//           value={filters.search}
//           onChange={(e) => setFilters(f => ({ ...f, search: e.target.value }))}
//           className="pl-10 pr-4 h-11 rounded-xl border-slate-200 bg-white shadow-sm"
//         />
//         {filters.search && (
//           <button
//             onClick={() => setFilters(f => ({ ...f, search: "" }))}
//             className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
//           >
//             <X className="h-4 w-4" />
//           </button>
//         )}
//       </div>

//       {/* ── Filter Toggle + Active Count ── */}
//       <div className="flex items-center justify-between gap-3">
//         <button
//           onClick={() => setFilters(f => ({ ...f, showFilters: !f.showFilters }))}
//           className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-semibold transition-all ${
//             filters.showFilters || hasActiveFilters
//               ? "bg-primary text-primary-foreground border-primary shadow-sm"
//               : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
//           }`}
//         >
//           <Filter className="h-4 w-4" />
//           Filters
//           {hasActiveFilters && (
//             <span className="ml-1 bg-white/20 text-xs px-1.5 py-0.5 rounded-full font-bold">
//               {[filters.search, filters.city !== "all", filters.date !== "all", filters.vehicleType !== "All"].filter(Boolean).length}
//             </span>
//           )}
//           <ChevronDown className={`h-3.5 w-3.5 transition-transform ${filters.showFilters ? "rotate-180" : ""}`} />
//         </button>

//         <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
//           {hasActiveFilters ? (
//             <>
//               <span className="text-primary font-bold">{filteredCount}</span> of {totalCount} tasks
//               <button
//                 onClick={resetAll}
//                 className="flex items-center gap-1 text-slate-400 hover:text-slate-600 ml-1 underline underline-offset-2"
//               >
//                 <RotateCcw className="h-3 w-3" /> Reset
//               </button>
//             </>
//           ) : (
//             <span>{totalCount} tasks assigned</span>
//           )}
//         </div>
//       </div>

//       {/* ── Expanded Filter Panel ── */}
//       {filters.showFilters && (
//         <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-4 shadow-sm animate-in fade-in slide-in-from-top-2 duration-200">

//           {/* Date Filter — pill row */}
//           <div className="space-y-2">
//             <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Date</p>
//             <div className="flex flex-wrap gap-2">
//               {DATE_FILTERS.map((d) => (
//                 <button
//                   key={d.value}
//                   onClick={() => setFilters(f => ({ ...f, date: d.value }))}
//                   className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
//                     filters.date === d.value
//                       ? "bg-primary text-primary-foreground border-primary"
//                       : "bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300"
//                   }`}
//                 >
//                   {d.label}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Vehicle Type Filter — pill row */}
//           <div className="space-y-2">
//             <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Vehicle Type</p>
//             <div className="flex flex-wrap gap-2">
//               {VEHICLE_TYPES.map((v) => (
//                 <button
//                   key={v}
//                   onClick={() => setFilters(f => ({ ...f, vehicleType: v }))}
//                   className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
//                     filters.vehicleType === v
//                       ? "bg-slate-900 text-white border-slate-900"
//                       : "bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300"
//                   }`}
//                 >
//                   {v}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* City Filter — dropdown */}
//           <div className="space-y-2">
//             <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">City</p>
//             <select
//               value={filters.city}
//               onChange={(e) => setFilters(f => ({ ...f, city: e.target.value }))}
//               className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/20"
//             >
//               <option value="all">All Cities</option>
//               {cities.map((c) => (
//                 <option key={c} value={c}>{c}</option>
//               ))}
//             </select>
//           </div>

//           {/* Reset button inside panel */}
//           {hasActiveFilters && (
//             <button
//               onClick={resetAll}
//               className="w-full h-9 rounded-xl border border-slate-200 text-xs font-bold text-slate-500 hover:bg-slate-50 flex items-center justify-center gap-2 transition-all"
//             >
//               <RotateCcw className="h-3.5 w-3.5" /> Clear All Filters
//             </button>
//           )}
//         </div>
//       )}

//       {/* ── Active Filter Chips (always visible when filters active) ── */}
//       {hasActiveFilters && (
//         <div className="flex flex-wrap gap-2">
//           {filters.search && (
//             <span className="inline-flex items-center gap-1.5 bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full">
//               "{filters.search}"
//               <button onClick={() => setFilters(f => ({ ...f, search: "" }))}><X className="h-3 w-3" /></button>
//             </span>
//           )}
//           {filters.date !== "all" && (
//             <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
//               {DATE_FILTERS.find(d => d.value === filters.date)?.label}
//               <button onClick={() => setFilters(f => ({ ...f, date: "all" }))}><X className="h-3 w-3" /></button>
//             </span>
//           )}
//           {filters.vehicleType !== "All" && (
//             <span className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
//               {filters.vehicleType}
//               <button onClick={() => setFilters(f => ({ ...f, vehicleType: "All" }))}><X className="h-3 w-3" /></button>
//             </span>
//           )}
//           {filters.city !== "all" && (
//             <span className="inline-flex items-center gap-1.5 bg-orange-50 text-orange-700 text-xs font-semibold px-3 py-1 rounded-full">
//               <MapPin className="h-3 w-3" /> {filters.city}
//               <button onClick={() => setFilters(f => ({ ...f, city: "all" }))}><X className="h-3 w-3" /></button>
//             </span>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// /* ─────────────────────── Tasks Selection Component (updated with filters) ─────────────────────── */
// const InspectionTasks = () => {
//   const [tasks, setTasks] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const { activeTask, startInspection } = useInspection();

//   const [filters, setFilters] = useState<TaskFilters>({
//     search: "",
//     city: "all",
//     date: "all",
//     vehicleType: "All",
//     showFilters: false,
//   });
 
//   useEffect(() => {
//     fetchTasks();
//   }, []);
 
//   const fetchTasks = async () => {
//     try {
//       const res = await getinspectionTasks();
//       if (res?.success) setTasks(res.data);
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* ── Unique cities from tasks ── */
//   const cities = useMemo(() => {
//     const set = new Set(tasks.map((t: any) => t.city?.name || t.city).filter(Boolean));
//     return Array.from(set).sort() as string[];
//   }, [tasks]);

//   /* ── Filter Logic ── */
//   const filteredTasks = useMemo(() => {
//     const today = new Date();
//     today.setHours(0, 0, 0, 0);
//     const tomorrow = new Date(today);
//     tomorrow.setDate(tomorrow.getDate() + 1);

//     return tasks.filter((task: any) => {
//       /* Search — reg number or make+model */
//       if (filters.search.trim()) {
//         const q = filters.search.toLowerCase();
//         const regMatch = task.registrationNumber?.toLowerCase().includes(q);
//         const nameMatch = `${task.make} ${task.model}`.toLowerCase().includes(q);
//         if (!regMatch && !nameMatch) return false;
//       }

//       /* City */
//       if (filters.city !== "all") {
//         const taskCity = task.city?.name || task.city || "";
//         if (taskCity !== filters.city) return false;
//       }

//       /* Date */
//       if (filters.date !== "all") {
//         const scheduled = new Date(task.scheduledDate);
//         scheduled.setHours(0, 0, 0, 0);
//         if (filters.date === "today" && scheduled.getTime() !== today.getTime()) return false;
//         if (filters.date === "upcoming" && scheduled < tomorrow) return false;
//         if (filters.date === "past" && scheduled >= today) return false;
//       }

//       /* Vehicle type — matched against make/model/variant loosely */
//       if (filters.vehicleType !== "All") {
//         const vt = filters.vehicleType.toLowerCase();
//         const haystack = `${task.make} ${task.model} ${task.variant || ""} ${task.vehicleType || ""}`.toLowerCase();
//         if (!haystack.includes(vt)) return false;
//       }

//       return true;
//     });
//   }, [tasks, filters]);

//   if (activeTask) return <InspectionEngine />;
 
//   return (
//     <div className="w-full px-6 py-10 space-y-8">
//       {/* ── Header ── */}
//       <div className="space-y-1">
//         <h1 className="text-2xl font-bold text-foreground tracking-tight">Task Center</h1>
//         <div className="h-1 w-20 bg-primary rounded-full" />
//       </div>

//       {/* ── Filter Bar ── */}
//       <FilterBar
//         filters={filters}
//         setFilters={setFilters}
//         cities={cities}
//         totalCount={tasks.length}
//         filteredCount={filteredTasks.length}
//       />

//       {/* ── Task List ── */}
//       <div className="grid gap-6">
//         {loading ? (
//           [1, 2, 3].map(i => (
//             <div key={i} className="h-40 w-full bg-slate-100 animate-pulse rounded-3xl" />
//           ))
//         ) : filteredTasks.length > 0 ? (
//           filteredTasks.map((task: any) => (
//             <Card
//               key={task._id}
//               className="group overflow-hidden border-slate-200 hover:border-primary/40 transition-all duration-500 rounded-[2rem] shadow-sm hover:shadow-2xl hover:-translate-y-1 bg-white"
//             >
//               <CardContent className="p-0">
//                 <div className="flex flex-col sm:flex-row">
//                   <div className="w-full sm:w-56 h-48 sm:h-auto bg-slate-100 relative overflow-hidden">
//                     <img
//                       src={task.images?.[0] || "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=400"}
//                       className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
//                       alt="car"
//                     />
//                     <Badge className="absolute top-4 left-4 bg-white/90 text-primary backdrop-blur-md border-none shadow-xl font-black">
//                       NEW
//                     </Badge>
//                   </div>
//                   <div className="p-8 flex-1 flex flex-col justify-between gap-6">
//                     <div className="space-y-1">
//                       <h3 className="font-black text-2xl text-slate-900 uppercase tracking-tighter leading-none">
//                         {task.make} {task.model}
//                       </h3>
//                       <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
//                         {task.variant} • {task.year}
//                       </p>
//                     </div>
//                     <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6">
//                       <div className="flex gap-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">
//                         <span className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full">
//                           <MapPin className="w-3 h-3 text-primary" />
//                           {task.city?.name || task.city}
//                         </span>
//                         <span className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full">
//                           <Calendar className="w-3 h-3 text-primary" />
//                           {new Date(task.scheduledDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
//                         </span>
//                       </div>
//                       <Button
//                         size="lg"
//                         className="rounded-2xl px-10 bg-slate-900 hover:bg-primary transition-all duration-300 font-black tracking-widest shadow-xl group/btn"
//                         onClick={() => startInspection(task)}
//                       >
//                         START <Play className="w-4 h-4 ml-2 fill-current group-hover/btn:scale-125 transition-transform" />
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           ))
//         ) : (
//           /* Empty state — two variants */
//           tasks.length === 0 ? (
//             /* No tasks at all */
//             <div className="text-center py-24 bg-slate-50 border-4 border-dashed border-slate-200 rounded-[3rem] space-y-4">
//               <Car className="h-16 w-16 mx-auto text-slate-200" />
//               <h3 className="text-slate-900 font-black text-xl uppercase italic">Clean Slate!</h3>
//               <p className="text-slate-400 font-bold text-sm max-w-xs mx-auto uppercase tracking-tighter">
//                 All assigned vehicle inspections have been completed.
//               </p>
//             </div>
//           ) : (
//             /* Tasks exist but filters returned nothing */
//             <div className="text-center py-20 bg-slate-50 border-2 border-dashed border-slate-200 rounded-[3rem] space-y-4">
//               <Search className="h-12 w-12 mx-auto text-slate-300" />
//               <h3 className="text-slate-700 font-black text-lg uppercase italic">No Match Found</h3>
//               <p className="text-slate-400 font-medium text-sm max-w-xs mx-auto">
//                 No tasks match your current filters.
//               </p>
//               <button
//                 onClick={() => setFilters(f => ({ ...f, search: "", city: "all", date: "all", vehicleType: "All" }))}
//                 className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all"
//               >
//                 <RotateCcw className="h-4 w-4" /> Clear Filters
//               </button>
//             </div>
//           )
//         )}
//       </div>
//     </div>
//   );
// };
 
// export default InspectionTasks;


import { useEffect, useState, useRef, useMemo } from "react";
import { useInspection } from "@/context/InspectionContext";
import { getinspectionTasks, submitInspectionReport } from "@/services/inspectionService.js";
import { useNavigate } from "react-router-dom";
 
// UI Components
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { INSPECTION_STEPS, CONDITION_OPTIONS } from "@/lib/inspection-data";
 
// Icons
import {
  Car, Calendar, Play, ArrowLeft, ArrowRight, Send, X,
  Camera, Check, MapPin, AlertCircle, Loader2, Clock,
  Search, RotateCcw
} from "lucide-react";
 
/* ──────────────────────────────────────────────────────────────
   🛠️ CONFIG & HELPERS  (unchanged)
   ────────────────────────────────────────────────────────────── */
 
const compressImage = (file: File): Promise<string> => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const MAX_WIDTH = 800;
        const scaleSize = MAX_WIDTH / img.width;
        canvas.width = MAX_WIDTH;
        canvas.height = img.height * scaleSize;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.7));
      };
    };
  });
};
 
/* ─────────────────────── Sub-Component: PartField (unchanged) ─────────────────────── */
const PartField = ({ field, isInvalid }: { field: any, isInvalid: boolean }) => {
  const { inspectionData, updatePart } = useInspection();
  const part = inspectionData[field.id] || { status: null, conditions:[], comment: "", image: null, textValue: "" };
 
  return (
    <div className={`p-5 bg-card border rounded-2xl space-y-4 shadow-sm transition-all duration-300 ${isInvalid ? "border-red-500 bg-red-50/30 ring-1 ring-red-500" : "border-border"}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h4 className="font-semibold text-base text-foreground">{field.label}</h4>
            {isInvalid && <Badge variant="destructive" className="text-[9px] h-4">Required</Badge>}
          </div>
          <p className="text-xs text-muted-foreground">
             {field.requiresImage ? "Image required" : "Fill details"}
          </p>
        </div>
        {field.requiresImage && (
          <CameraCapture
            image={part.image}
            onCapture={(result: { preview: string, rawFile: File }) => {
              updatePart(field.id, {
                image: result.preview,
                rawFile: result.rawFile
              });
            }}
            label={field.label}
            isRequired={field.requiresImage}
          />
        )}
      </div>
 
      {(field.type === "status" || field.type === "tyre") && (
        <div className="flex gap-3">
          <Button
            type="button"
            variant={part.status === "ok" ? "default" : "outline"}
            onClick={() => updatePart(field.id, { status: "ok", conditions:[] })}
            className={`flex-1 h-11 ${part.status === "ok" ? "bg-green-600 hover:bg-green-700 text-white" : ""}`}
          >
            OK
          </Button>
          <Button
            type="button"
            variant={part.status === "not_ok" ? "destructive" : "outline"}
            onClick={() => updatePart(field.id, { status: "not_ok" })}
            className="flex-1 h-11"
          >
            Not OK
          </Button>
        </div>
      )}
 
      {field.type === "numeric" && (
        <Input
            type="number"
            placeholder={`Enter ${field.label} ${field.unit ? `(${field.unit})` : ""}`}
            value={part.numericValue || ""}
            onChange={(e) => updatePart(field.id, { numericValue: Number(e.target.value), status: "ok" })}
            className={`max-w-full h-11 ${isInvalid ? "border-red-500" : ""}`}
        />
      )}
 
      {field.type === "text" && (
         <Input
            type="text"
            placeholder={`Enter ${field.label}`}
            value={part.textValue || ""}
            onChange={(e) => updatePart(field.id, { textValue: e.target.value, status: "ok" })}
            className={`max-w-full h-11 ${isInvalid ? "border-red-500" : ""}`}
         />
      )}
 
      {field.type === "date" && (
         <Input
            type="date"
            value={part.textValue || ""}
            onChange={(e) => updatePart(field.id, { textValue: e.target.value, status: "ok" })}
            className={`max-w-full h-11 ${isInvalid ? "border-red-500" : ""}`}
         />
      )}
 
      {field.type === "select" && (
        <div className="relative">
          <select
            className={`w-full h-11 px-3 rounded-md border bg-background text-sm ${isInvalid ? "border-red-500" : "border-input"}`}
            value={part.textValue || ""}
            onChange={(e) => updatePart(field.id, { textValue: e.target.value, status: "ok" })}
          >
            <option value="" disabled>Select {field.label}</option>
            {field.selectOptions?.map((opt: string) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
      )}
 
      {part.status === "not_ok" && (field.type === "status" || field.type === "tyre") && (
        <div className="flex flex-wrap gap-2 pt-1 animate-in fade-in slide-in-from-top-1">
          {CONDITION_OPTIONS.map((c) => (
            <Badge
              key={c.value}
              variant={part.conditions?.includes(c.value) ? "destructive" : "outline"}
              className="px-3 py-1 cursor-pointer transition-all"
              onClick={() => {
                const updated = part.conditions?.includes(c.value)
                  ? part.conditions.filter(item => item !== c.value)
                  : [...(part.conditions || []), c.value];
                updatePart(field.id, { conditions: updated });
              }}
            >
              {c.label}
            </Badge>
          ))}
        </div>
      )}
 
      <Textarea
        placeholder="Add remarks..."
        value={part.comment || ""}
        onChange={(e) => updatePart(field.id, { comment: e.target.value })}
        className="text-sm mt-2"
      />
    </div>
  );
};
 
/* ─────────────────────── CameraCapture (unchanged) ─────────────────────── */
const CameraCapture = ({ image, onCapture, label, isRequired }: any) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
 
  const handleCapture = (e: any) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    onCapture({ preview: previewUrl, rawFile: file });
  };
 
  return (
    <div className="flex flex-col items-center gap-1">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleCapture}
      />
      {image ? (
        <div className="relative w-16 h-16 rounded-lg overflow-hidden border-2 border-green-500" onClick={() => inputRef.current?.click()}>
          <img src={image} alt={label} className="w-full h-full object-cover" />
          <div className="absolute top-0 right-0 bg-green-500 p-0.5"><Check className="h-2.5 w-2.5 text-white" /></div>
        </div>
      ) : (
        <Button
          type="button" variant="outline" disabled={isProcessing}
          className={`h-16 w-16 flex flex-col items-center justify-center border-dashed border-2 ${isRequired ? "border-orange-400 bg-orange-50/50" : ""}`}
          onClick={() => inputRef.current?.click()}
        >
          <Camera className="h-5 w-5 text-muted-foreground" />
          <span className="text-[8px] mt-1 uppercase font-bold text-muted-foreground">{isRequired ? "Evidence" : "Photo"}</span>
        </Button>
      )}
    </div>
  );
};
 
/* ─────────────────────── InspectionEngine (completely unchanged) ─────────────────────── */
const InspectionEngine = () => {
  const { activeTask, currentStep, nextStep, prevStep, cancelInspection, inspectionData, updatePart } = useInspection();
  const[isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
 
  const [timeLeft, setTimeLeft] = useState(30 * 60);
 
  useEffect(() => {
    if (timeLeft <= 0) return;
    const timerId = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timerId);
  }, [timeLeft]);
 
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };
 
  useEffect(() => {
    if (activeTask && Object.keys(inspectionData).length === 0) {
      const fieldsToPrefill = [
        "registrationNumber", "rtoOffice", "city", "rtoNocIssued",
        "inspectionLocation", "underHypothecation", "branchName",
        "cngLpgFitmentInRC", "toBeScrapped", "manufacturingMonth",
        "registrationYear", "registrationMonth", "fitnessUpto"
      ];
      fieldsToPrefill.forEach((key) => {
        // @ts-ignore
        if (activeTask[key]) {
          if (key === "registrationYear") {
            // @ts-ignore
            updatePart(key, { numericValue: Number(activeTask[key]), status: "ok" });
          } else {
            // @ts-ignore
            updatePart(key, { textValue: String(activeTask[key]), status: "ok" });
          }
        }
      });
    }
  }, [activeTask]);
 
  if (!activeTask) return null;
  const step = INSPECTION_STEPS[currentStep];
 
  const incompleteFields = useMemo(() => {
    return step.fields.filter(field => {
      const part = inspectionData[field.id];
      if (!part) return true;
      if (field.requiresImage && !part.image) return true;
      if (field.type === "text" || field.type === "select" || field.type === "date") {
        if (!part.textValue || part.textValue.toString().trim() === "") return true;
        return false;
      }
      if (field.type === "numeric") {
        if (part.numericValue === undefined || part.numericValue === null) return true;
        return false;
      }
      if (field.type === "status" || field.type === "tyre") {
        if (part.status === null) return true;
        if (part.status === "not_ok" && (!part.conditions?.length && !part.comment?.trim())) return true;
        return false;
      }
      return false;
    });
  }, [step, inspectionData]);
 
  const canProceed = incompleteFields.length === 0;

  const handleFinalSubmit = async () => {
    if (!activeTask?._id || !canProceed) return;
    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("taskId", activeTask._id);
      const odo = inspectionData['odometer']?.numericValue || "0";
      formData.append("odometerReading", String(odo));
      const cleanData = { ...inspectionData };
      Object.keys(inspectionData).forEach((key) => {
        const part = inspectionData[key];
        if (part.rawFile instanceof File) {
          formData.append(key, part.rawFile);
          delete cleanData[key].rawFile;
          delete cleanData[key].image;
        }
      });
      formData.append("inspectionData", JSON.stringify(cleanData));
      const response = await submitInspectionReport(formData);
      if (response?.success) {
        navigate("/inspection/Completedinspections");
      }
    } catch (error) {
      console.error("Upload failed:", error);
      alert("Error submitting report.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pb-32">
      <div className="bg-white border-b px-4 py-4 shadow-sm flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div>
            <p className="text-lg font-bold text-slate-900 leading-tight">
              {activeTask.brand?.name} {activeTask.model?.name}
            </p>
            <p className="text-xs text-slate-500 font-medium">
              {activeTask.registrationNumber || "New Inspection"}
            </p>
          </div>
        </div>
        <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-black tracking-widest border transition-colors duration-300 ${
          timeLeft <= 300
            ? "bg-red-50 text-red-600 border-red-200 animate-pulse"
            : "bg-slate-100 text-slate-700 border-slate-200"
        }`}>
          <Clock className="w-4 h-4" />
          <span>{formatTime(timeLeft)}</span>
        </div>
      </div>
 
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="mb-8 space-y-4">
          <div className="flex justify-between items-end">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">{step.subtitle}</h2>
            <span className="text-xs font-bold text-slate-400">Step {currentStep + 1} / {INSPECTION_STEPS.length}</span>
          </div>
          <div className="flex gap-1.5 h-1.5">
            {INSPECTION_STEPS.map((_, i) => (
              <div key={i} className={`flex-1 rounded-full transition-all duration-500 ${i === currentStep ? "bg-primary w-4" : i < currentStep ? "bg-green-500" : "bg-slate-200"}`} />
            ))}
          </div>
        </div>
 
        <div className="space-y-6">
          {step.fields.map((field) => (
            <PartField
              key={field.id}
              field={field}
              isInvalid={incompleteFields.some(f => f.id === field.id)}
            />
          ))}
        </div>
 
        {!canProceed && (
          <div className="mt-8 p-5 bg-red-50 border border-red-200 rounded-2xl flex flex-col gap-3 text-red-600 animate-in fade-in zoom-in-95">
            <div className="flex items-center gap-2 font-bold">
              <AlertCircle className="h-5 w-5" />
              <span>Missing Information</span>
            </div>
            <p className="text-xs font-medium leading-relaxed">
              Please complete the following items:
              <span className="block mt-2 font-black uppercase text-[10px]">
                {incompleteFields.map(f => f.label).join(" • ")}
              </span>
            </p>
          </div>
        )}
 
        <div className="bg-white border-t p-4 mt-10 px-4">
          <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
            <Button variant="outline" size="lg" onClick={prevStep} disabled={currentStep === 0 || isSubmitting} className="flex-1 rounded-xl h-14 font-bold border-2">
              <ArrowLeft className="h-5 w-5 mr-2" /> BACK
            </Button>
            {currentStep === INSPECTION_STEPS.length - 1 ? (
              <Button onClick={handleFinalSubmit} disabled={!canProceed || isSubmitting} size="lg" className="flex-[2] rounded-xl h-14 bg-green-600 hover:bg-green-700 text-white font-black tracking-widest shadow-lg shadow-green-200">
                {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <><Send className="h-5 w-5 mr-2" /> SUBMIT REPORT</>}
              </Button>
            ) : (
              <Button onClick={nextStep} disabled={!canProceed} size="lg" className="flex-[2] rounded-xl h-14 bg-slate-900 hover:bg-primary text-white font-black tracking-widest shadow-lg shadow-slate-200">
                NEXT STEP <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
 
/* ─────────────────────── 🆕 Simple Filter Bar ─────────────────────── */
const DATE_FILTERS = [
  { label: "All", value: "all" },
  { label: "Today", value: "today" },
  { label: "Upcoming", value: "upcoming" },
  { label: "Past", value: "past" },
];

interface TaskFilters {
  search: string;
  city: string;
  date: string;
}

const FilterBar = ({
  filters,
  setFilters,
  cities,
  totalCount,
  filteredCount,
}: {
  filters: TaskFilters;
  setFilters: React.Dispatch<React.SetStateAction<TaskFilters>>;
  cities: string[];
  totalCount: number;
  filteredCount: number;
}) => {
  const hasActiveFilters =
    filters.search.trim() !== "" ||
    filters.city !== "all" ||
    filters.date !== "all";

  const resetAll = () =>
    setFilters({ search: "", city: "all", date: "all" });

  return (
    <div className="space-y-3">

      {/* ── Row 1: Search Bar ── */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <Input
          placeholder="Search by reg. number or vehicle name..."
          value={filters.search}
          onChange={(e) => setFilters(f => ({ ...f, search: e.target.value }))}
          className="pl-10 pr-10 h-11 rounded-xl border-slate-200 bg-white shadow-sm"
        />
        {filters.search && (
          <button
            onClick={() => setFilters(f => ({ ...f, search: "" }))}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* ── Row 2: Date Pills + City Dropdown side by side ── */}
      <div className="flex flex-wrap items-center gap-2">

        {/* Date pills */}
        {DATE_FILTERS.map((d) => (
          <button
            key={d.value}
            onClick={() => setFilters(f => ({ ...f, date: d.value }))}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all whitespace-nowrap ${
              filters.date === d.value
                ? "bg-primary text-primary-foreground border-primary shadow-sm"
                : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
            }`}
          >
            {d.label}
          </button>
        ))}

        {/* Divider */}
        <div className="h-5 w-px bg-slate-200 mx-1 hidden sm:block" />

        {/* City Dropdown */}
        <div className="relative">
          <MapPin className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400 pointer-events-none" />
          <select
            value={filters.city}
            onChange={(e) => setFilters(f => ({ ...f, city: e.target.value }))}
            className="pl-8 pr-3 h-8 rounded-full border border-slate-200 bg-white text-xs font-bold text-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer hover:border-slate-300 transition-all"
          >
            <option value="all">All Cities</option>
            {cities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Result count + Reset */}
        <div className="ml-auto flex items-center gap-2 text-xs text-muted-foreground font-medium">
          {hasActiveFilters ? (
            <>
              <span>
                <span className="text-primary font-bold">{filteredCount}</span> / {totalCount}
              </span>
              <button
                onClick={resetAll}
                className="flex items-center gap-1 text-slate-400 hover:text-slate-700 transition-colors"
              >
                <RotateCcw className="h-3 w-3" />
                <span className="underline underline-offset-2">Reset</span>
              </button>
            </>
          ) : (
            <span>{totalCount} tasks</span>
          )}
        </div>
      </div>

    </div>
  );
};

/* ─────────────────────── Tasks Selection Component (updated with filters) ─────────────────────── */
const InspectionTasks = () => {
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { activeTask, startInspection } = useInspection();

  const [filters, setFilters] = useState<TaskFilters>({
    search: "",
    city: "all",
    date: "all",
  });
 
  useEffect(() => {
    fetchTasks();
  }, []);
 
  const fetchTasks = async () => {
    try {
      const res = await getinspectionTasks();
      if (res?.success) setTasks(res.data);
    } finally {
      setLoading(false);
    }
  };

  /* ── Unique cities from tasks ── */
  const cities = useMemo(() => {
    const set = new Set(tasks.map((t: any) => t.city?.name || t.city).filter(Boolean));
    return Array.from(set).sort() as string[];
  }, [tasks]);

  /* ── Filter Logic ── */
  const filteredTasks = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    return tasks.filter((task: any) => {
      /* Search — reg number or make+model */
      if (filters.search.trim()) {
        const q = filters.search.toLowerCase();
        const regMatch = task.registrationNumber?.toLowerCase().includes(q);
        const nameMatch = `${task.brand?.name} ${task.model?.name}`.toLowerCase().includes(q);
        if (!regMatch && !nameMatch) return false;
      }

      /* City */
      if (filters.city !== "all") {
        const taskCity = task.city?.name || task.city || "";
        if (taskCity !== filters.city) return false;
      }

      /* Date */
      if (filters.date !== "all") {
        const scheduled = new Date(task.scheduledDate);
        scheduled.setHours(0, 0, 0, 0);
        if (filters.date === "today" && scheduled.getTime() !== today.getTime()) return false;
        if (filters.date === "upcoming" && scheduled < tomorrow) return false;
        if (filters.date === "past" && scheduled >= today) return false;
      }

      return true;
    });
  }, [tasks, filters]);

  if (activeTask) return <InspectionEngine />;
 
  return (
    <div className="w-full px-6 py-10 space-y-8">
      {/* ── Header ── */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-foreground tracking-tight">Task Center</h1>
        <div className="h-1 w-20 bg-primary rounded-full" />
      </div>

      {/* ── Filter Bar ── */}
      <FilterBar
        filters={filters}
        setFilters={setFilters}
        cities={cities}
        totalCount={tasks.length}
        filteredCount={filteredTasks.length}
      />

      {/* ── Task List ── */}
      <div className="grid gap-6">
        {loading ? (
          [1, 2, 3].map(i => (
            <div key={i} className="h-40 w-full bg-slate-100 animate-pulse rounded-3xl" />
          ))
        ) : filteredTasks.length > 0 ? (
          filteredTasks.map((task: any) => (
            <Card
              key={task._id}
              className="group overflow-hidden border-slate-200 hover:border-primary/40 transition-all duration-500 rounded-[2rem] shadow-sm hover:shadow-2xl hover:-translate-y-1 bg-white"
            >
              <CardContent className="p-0">
                <div className="flex flex-col sm:flex-row">
                  <div className="w-full sm:w-56 h-48 sm:h-auto bg-slate-100 relative overflow-hidden">
                    <img
                      src={task.images?.[0] || "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=400"}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      alt="car"
                    />
                    <Badge className="absolute top-4 left-4 bg-white/90 text-primary backdrop-blur-md border-none shadow-xl font-black">
                      NEW
                    </Badge>
                  </div>
                  <div className="p-8 flex-1 flex flex-col justify-between gap-6">
                    <div className="space-y-1">
                      <h3 className="font-black text-2xl text-slate-900 uppercase tracking-tighter leading-none">
                        {task.brand?.name} {task.model?.name}
                      </h3>
                      <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                        {task.variant} • {task.year}
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6">
                      <div className="flex gap-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        <span className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full">
                          <MapPin className="w-3 h-3 text-primary" />
                          {task.city?.name || task.city}
                        </span>
                        <span className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full">
                          <Calendar className="w-3 h-3 text-primary" />
                          {new Date(task.scheduledDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                        </span>
                      </div>
                      <Button
                        size="lg"
                        className="rounded-2xl px-10 bg-slate-900 hover:bg-primary transition-all duration-300 font-black tracking-widest shadow-xl group/btn"
                        onClick={() => startInspection(task)}
                      >
                        START <Play className="w-4 h-4 ml-2 fill-current group-hover/btn:scale-125 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          /* Empty state — two variants */
          tasks.length === 0 ? (
            /* No tasks at all */
            <div className="text-center py-24 bg-slate-50 border-4 border-dashed border-slate-200 rounded-[3rem] space-y-4">
              <Car className="h-16 w-16 mx-auto text-slate-200" />
              <h3 className="text-slate-900 font-black text-xl uppercase italic">Clean Slate!</h3>
              <p className="text-slate-400 font-bold text-sm max-w-xs mx-auto uppercase tracking-tighter">
                All assigned vehicle inspections have been completed.
              </p>
            </div>
          ) : (
            /* Tasks exist but filters returned nothing */
            <div className="text-center py-20 bg-slate-50 border-2 border-dashed border-slate-200 rounded-[3rem] space-y-4">
              <Search className="h-12 w-12 mx-auto text-slate-300" />
              <h3 className="text-slate-700 font-black text-lg uppercase italic">No Match Found</h3>
              <p className="text-slate-400 font-medium text-sm max-w-xs mx-auto">
                No tasks match your current filters.
              </p>
              <button
                onClick={() => setFilters({ search: "", city: "all", date: "all" })}
                className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all"
              >
                <RotateCcw className="h-4 w-4" /> Clear Filters
              </button>
            </div>
          )
        )}
      </div>
    </div>
  );
};
 
export default InspectionTasks;