
// import React, { useState, useEffect, useMemo } from "react";
// import {
//   FileUp, Plus, Trash2, Search, RefreshCw, Edit3, MapPin,
//   Users, X, Check, ChevronDown, Filter, SlidersHorizontal,
//   Building2, Phone, Mail, Car, Tag, IndianRupee, Fuel,
//   UploadCloud, AlertCircle, Loader2, ChevronLeft, ChevronRight,
//   ArrowUpDown, Eye, FileText, User, Calendar, Gauge,
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
// import { useToast } from "@/hooks/use-toast";

// // API Services — UNCHANGED + Added getSubmittedInspections
// import {
//   getAllLeads, createManualLead, importLeadsExcel,
//   deleteLead, updateLead, getFranchiseNames, getSubmittedInspections,
// } from "../../services/adminService.js";

// // ─── Design tokens ─────────────────────────────────────────────
// const FUEL_OPTS = ["Petrol", "Diesel", "CNG", "Electric", "Hybrid"];
// const EASE = [0.16, 1, 0.3, 1] as const;
// const rise = (i = 0) => ({
//   initial: { opacity: 0, y: 20 },
//   animate: { opacity: 1, y: 0 },
//   transition: { duration: 0.4, delay: i * 0.06, ease: EASE },
// });

// // ─── Helpers ───────────────────────────────────────────────────
// const fmtBudget = (min: number, max: number) =>
//   `₹${min}L – ₹${max}L`;

// const INITIAL_FORM = {
//   title: "", name: "", phone: "", email: "",
//   franchiseIds: [] as string[],
//   cityName: "", budgetMin: 2, budgetMax: 10,
//   interestedBrand: "", interestedModel: "",
//   fuelType: "Petrol", requirements: "", price: 0, maxPurchasers: 2,
//   leadType: "Buy",              // 🔥 Lead Type (Buy / Sell)
//   expectedPrice: 0,             // 🔥 Car Expected Price
//   year: 2021,                   // 🔥 Manufacturing Year
//   kmDriven: 25000,              // 🔥 KM Driven
//   inspectionPdf: null as any,   // 🔥 PDF File or Report URL
// };

// // ─── Small atoms ───────────────────────────────────────────────
// // ─── Small atoms (upgraded — icon-labelled fields) ──────────────
// const Label = ({ children, required, icon: Icon }: { children: React.ReactNode; required?: boolean; icon?: any }) => (
//   <p className="flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
//     {Icon && <Icon size={12} className="text-slate-400 shrink-0" />}
//     {children}{required && <span className="text-rose-400 ml-0.5">*</span>}
//   </p>
// );

// const Field = ({
//   label, required, icon, children,
// }: { label: string; required?: boolean; icon?: any; children: React.ReactNode }) => (
//   <div>
//     <Label required={required} icon={icon}>{label}</Label>
//     {children}
//   </div>
// );

// const Inp = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
//   <input
//     {...props}
//     className={`w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 bg-white text-[13.5px] text-slate-900 font-semibold
//       placeholder:text-slate-300 placeholder:font-medium outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-400 transition ${props.className ?? ""}`}
//   />
// );

// const Sel = (props: React.SelectHTMLAttributes<HTMLSelectElement>) => (
//   <select
//     {...props}
//     className={`w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 bg-white text-[13.5px] text-slate-900 font-semibold
//       outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-400 transition appearance-none cursor-pointer ${props.className ?? ""}`}
//   />
// );
// // ─── Slot progress ─────────────────────────────────────────────
// const SlotBar = ({ used, max }: { used: number; max: number }) => {
//   const pct = max > 0 ? (used / max) * 100 : 0;
//   const color = pct >= 100 ? "bg-rose-500" : pct >= 60 ? "bg-amber-400" : "bg-emerald-400";
//   return (
//     <div className="min-w-[90px]">
//       <div className="flex items-center justify-between mb-1">
//         <span className="text-[10px] font-bold text-slate-400">{used}/{max}</span>
//         <span className={`text-[10px] font-bold ${pct >= 100 ? "text-rose-500" : "text-slate-400"}`}>
//           {pct >= 100 ? "Full" : `${Math.round(pct)}%`}
//         </span>
//       </div>
//       <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
//         <motion.div
//           initial={{ width: 0 }}
//           animate={{ width: `${pct}%` }}
//           transition={{ duration: 0.8, ease: EASE }}
//           className={`h-full rounded-full ${color}`}
//         />
//       </div>
//     </div>
//   );
// };

// // ─── Franchise checkbox list ───────────────────────────────────
// const FranchisePicker = ({
//   franchises, selected, onToggle,
// }: { franchises: any[]; selected: string[]; onToggle: (id: string) => void }) => (
//   <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1"
//     style={{ scrollbarWidth: "thin" }}>
//     {franchises.length === 0 && (
//       <p className="text-center text-[12px] text-slate-400 py-4">No franchises found</p>
//     )}
//     {franchises.map(f => {
//       const checked = selected.includes(f._id);
//       return (
//         <button key={f._id} type="button" onClick={() => onToggle(f._id)}
//           className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-left transition-all
//             ${checked ? "border-indigo-300 bg-indigo-50" : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"}`}>
//           <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-lg border-2 transition-all
//             ${checked ? "border-indigo-500 bg-indigo-500" : "border-slate-300"}`}>
//             {checked && <Check size={11} className="text-white" strokeWidth={3} />}
//           </div>
//           <div className="min-w-0">
//             <p className="text-[12px] font-bold text-slate-800 truncate">{f.franchiseName}</p>
//             <p className="text-[10px] text-slate-400 truncate">
//               {f.managedCities?.map((c: any) => c.name).join(", ")}
//             </p>
//           </div>
//         </button>
//       );
//     })}
//   </div>
// );

// // ─── Lead Card (kept as-is, unused in table view but not removed) ──
// const LeadCard = ({
//   lead, idx, onEdit, onDelete, onView,
// }: { lead: any; idx: number; onEdit: () => void; onDelete: () => void; onView: () => void }) => {
//   const used = lead.purchasedBy?.length || 0;
//   const max = lead.maxPurchasers || 1;
//   const full = used >= max;
//   const isSell = lead.leadType === "Sell";

//   return (
//     <motion.div {...rise(idx % 10 * 0.5)}
//       className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all duration-200 overflow-hidden">
//       <div className={`h-0.5 ${full ? "bg-rose-400" : isSell ? "bg-gradient-to-r from-emerald-400 to-teal-400" : "bg-gradient-to-r from-indigo-400 to-violet-400"}`} />
//       <div className="p-5">
//         <div className="flex items-start justify-between gap-3 mb-4">
//           <div className="flex-1 min-w-0">
//             <div className="flex items-center gap-2 mb-1 flex-wrap">
//               <h3 className="font-black text-slate-900 text-[15px] leading-tight truncate">
//                 {lead.name}
//               </h3>
//               <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${isSell ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-indigo-50 text-indigo-600 border-indigo-100"}`}>
//                 {lead.leadType || "Buy"}
//               </span>
//               {lead.title && (
//                 <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100 shrink-0">
//                   {lead.title}
//                 </span>
//               )}
//               {full && (
//                 <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-100 shrink-0">
//                   FULL
//                 </span>
//               )}
//             </div>
//             <div className="flex flex-wrap gap-3 text-[11px] text-slate-400 font-medium">
//               {lead.phone && (
//                 <span className="flex items-center gap-1"><Phone size={10} />{lead.phone}</span>
//               )}
//               {lead.email && (
//                 <span className="flex items-center gap-1 truncate"><Mail size={10} />{lead.email}</span>
//               )}
//             </div>
//           </div>
//           <div className="flex gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
//             <button onClick={onView}
//               className="h-8 w-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition">
//               <Eye size={13} />
//             </button>
//             <button onClick={onEdit}
//               className="h-8 w-8 rounded-xl bg-indigo-50 hover:bg-indigo-100 flex items-center justify-center text-indigo-600 transition">
//               <Edit3 size={13} />
//             </button>
//             <button onClick={onDelete}
//               className="h-8 w-8 rounded-xl bg-rose-50 hover:bg-rose-100 flex items-center justify-center text-rose-500 transition">
//               <Trash2 size={13} />
//             </button>
//           </div>
//         </div>

//         <div className="grid grid-cols-2 gap-2 mb-4">
//           <div className="flex items-center gap-1.5 bg-slate-50 rounded-xl px-3 py-2">
//             <Car size={11} className="text-slate-400 shrink-0" />
//             <span className="text-[11px] font-bold text-slate-700 truncate">
//               {lead.interestedBrand || lead.carDetails?.brand} {lead.interestedModel || lead.carDetails?.model}
//             </span>
//           </div>
//           <div className="flex items-center gap-1.5 bg-slate-50 rounded-xl px-3 py-2">
//             <IndianRupee size={11} className="text-slate-400 shrink-0" />
//             <span className="text-[11px] font-bold text-slate-700">
//               {isSell ? `₹${lead.budgetMin || lead.price || 0}` : fmtBudget(lead.budgetMin, lead.budgetMax)}
//             </span>
//           </div>
//           {lead.city && (
//             <div className="flex items-center gap-1.5 bg-slate-50 rounded-xl px-3 py-2">
//               <MapPin size={11} className="text-rose-400 shrink-0" />
//               <span className="text-[11px] font-bold text-slate-700 truncate">{lead.city}</span>
//             </div>
//           )}
//           {lead.fuelType && (
//             <div className="flex items-center gap-1.5 bg-slate-50 rounded-xl px-3 py-2">
//               <Fuel size={11} className="text-slate-400 shrink-0" />
//               <span className="text-[11px] font-bold text-slate-700">{lead.fuelType}</span>
//             </div>
//           )}
//           {isSell && lead.inspectionPdf && (
//             <div className="col-span-2">
//               <a href={lead.inspectionPdf} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-1.5 bg-blue-50 rounded-xl px-3 py-2 text-blue-600 font-bold text-[11px] border border-blue-100">
//                 <FileText size={12} /> View Inspection Report PDF
//               </a>
//             </div>
//           )}
//         </div>

//         {lead.assignedFranchises?.length > 0 && (
//           <div className="flex flex-wrap gap-1.5 mb-4">
//             {lead.assignedFranchises.map((f: any, i: number) => (
//               <span key={i}
//                 className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-lg bg-violet-50 text-violet-700 border border-violet-100">
//                 <Building2 size={9} />
//                 {f.franchiseName}
//               </span>
//             ))}
//           </div>
//         )}

//         <div className="flex items-end gap-4">
//           <div className="flex-1">
//             <SlotBar used={used} max={max} />
//           </div>
//           {lead.price > 0 && (
//             <div className="text-right shrink-0">
//               <p className="text-[10px] text-slate-400 font-medium">Price</p>
//               <p className="text-[13px] font-black text-indigo-600">₹{Number(lead.price).toLocaleString("en-IN")}</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// // ─── View Modal ────────────────────────────────────────────────
// // ─── View Modal ────────────────────────────────────────────────
// const ViewModal = ({ lead, onClose }: { lead: any; onClose: () => void }) => {
//   if (!lead) return null;
//   const isSell = lead.leadType === "Sell";
//   const used = lead.purchasedBy?.length || 0;
//   const max = lead.maxPurchasers || 1;
//   const full = used >= max;

//   const infoRows = [
//     { icon: Phone, label: "Phone", value: lead.phone },
//     { icon: Mail, label: "Email", value: lead.email },
//     { icon: MapPin, label: "City", value: lead.city },
//     { icon: Fuel, label: "Fuel", value: lead.fuelType },
//   ].filter(r => r.value);

//   return (
//     <Dialog open onOpenChange={onClose}>
//       <DialogContent className="max-w-lg rounded-2xl p-0 overflow-hidden border-0 max-h-[88vh] overflow-y-auto"
//         style={{ scrollbarWidth: "thin" }}>
//         <div className={`h-1.5 ${isSell ? "bg-gradient-to-r from-emerald-400 to-teal-400" : "bg-gradient-to-r from-indigo-400 to-violet-400"}`} />

//         {/* Header */}
//         <div className="px-6 pt-6 pb-5 border-b border-slate-50">
//           <div className="flex items-start justify-between gap-3">
//             <div className="min-w-0">
//               <div className="flex items-center gap-2 flex-wrap mb-1.5">
//                 <DialogTitle className="font-black text-slate-900 text-xl leading-tight">{lead.name}</DialogTitle>
//                 <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${isSell ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-indigo-50 text-indigo-600 border-indigo-100"}`}>
//                   {lead.leadType || "Buy"}
//                 </span>
//                 {full && (
//                   <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-100 shrink-0">FULL</span>
//                 )}
//               </div>
//               {lead.title && <p className="text-[12px] text-slate-400 font-medium">{lead.title}</p>}
//             </div>
//           </div>

//           {/* Quick contact chips */}
//           {infoRows.length > 0 && (
//             <div className="flex flex-wrap gap-2 mt-3.5">
//               {infoRows.map(r => (
//                 <span key={r.label} className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 bg-slate-50 border border-slate-100 rounded-lg px-2.5 py-1.5">
//                   <r.icon size={11} className="text-slate-400" />{r.value}
//                 </span>
//               ))}
//             </div>
//           )}
//         </div>

//         <div className="px-6 py-5 space-y-5">
//           {/* Car + Budget highlight cards */}
//           <div className="grid grid-cols-2 gap-3">
//             <div className="rounded-xl bg-slate-50 border border-slate-100 p-3.5">
//               <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
//                 <Car size={11} /> Vehicle
//               </p>
//               <p className="text-[13px] font-bold text-slate-800">
//                 {`${lead.interestedBrand || lead.carDetails?.brand || ""} ${lead.interestedModel || lead.carDetails?.model || ""}`.trim() || "—"}
//               </p>
//             </div>
//             <div className="rounded-xl bg-slate-50 border border-slate-100 p-3.5">
//               <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
//                 <IndianRupee size={11} /> {isSell ? "Expected Price" : "Budget Range"}
//               </p>
//               <p className="text-[13px] font-bold text-slate-800">
//                 {isSell ? `₹${lead.budgetMin || lead.price || 0}` : fmtBudget(lead.budgetMin, lead.budgetMax)}
//               </p>
//             </div>
//             {isSell && lead.carDetails?.year && (
//               <div className="rounded-xl bg-slate-50 border border-slate-100 p-3.5">
//                 <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Year</p>
//                 <p className="text-[13px] font-bold text-slate-800">{lead.carDetails.year}</p>
//               </div>
//             )}
//             {isSell && lead.carDetails?.kmDriven && (
//               <div className="rounded-xl bg-slate-50 border border-slate-100 p-3.5">
//                 <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">KM Driven</p>
//                 <p className="text-[13px] font-bold text-slate-800">{Number(lead.carDetails.kmDriven).toLocaleString("en-IN")} km</p>
//               </div>
//             )}
//           </div>

//           {/* Unlock price + slots */}
//           <div className="flex items-center gap-4 rounded-xl border border-slate-100 p-4">
//             <div className="flex-1">
//               <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Lead Unlock Price</p>
//               <p className="text-[16px] font-black text-indigo-600">
//                 {lead.price ? `₹${Number(lead.price).toLocaleString("en-IN")}` : "—"}
//               </p>
//             </div>
//             <div className="w-32">
//               <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Slots</p>
//               <SlotBar used={used} max={max} />
//             </div>
//           </div>

//           {/* Requirements */}
//           {lead.requirements && (
//             <div>
//               <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Requirements</p>
//               <p className="text-[13px] text-slate-700 font-medium bg-slate-50 border border-slate-100 rounded-xl p-3.5 leading-relaxed">
//                 {lead.requirements}
//               </p>
//             </div>
//           )}

//           {/* Inspection PDF */}
//           {isSell && lead.inspectionPdf && (
//             <a href={lead.inspectionPdf} target="_blank" rel="noreferrer"
//               className="flex items-center justify-center gap-2 bg-blue-50 hover:bg-blue-100 transition rounded-xl px-4 py-3 text-blue-600 font-bold text-[12px] border border-blue-100">
//               <FileText size={14} /> View Inspection Report PDF
//             </a>
//           )}

//           {/* Assigned franchises */}
//           {lead.assignedFranchises?.length > 0 && (
//             <div>
//               <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
//                 <Building2 size={11} /> Assigned Franchises
//               </p>
//               <div className="flex flex-wrap gap-2">
//                 {lead.assignedFranchises.map((f: any, i: number) => (
//                   <div key={i} className="text-[11px] font-bold px-3 py-1.5 rounded-xl bg-violet-50 text-violet-700 border border-violet-100">
//                     {f.franchiseName}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// };


// // ─── Lead Form Modal ───────────────────────────────────────────
// const SectionCard = ({
//   icon: Icon, title, tone = "slate", children,
// }: { icon: any; title: string; tone?: "slate" | "indigo" | "emerald"; children: React.ReactNode }) => {
//   const toneMap = {
//     slate:   "bg-slate-50/80 border-slate-100 text-slate-500",
//     indigo:  "bg-indigo-50/70 border-indigo-100 text-indigo-600",
//     emerald: "bg-emerald-50/70 border-emerald-100 text-emerald-700",
//   } as const;
//   return (
//     <div className={`rounded-2xl border p-4 space-y-3.5 ${toneMap[tone]}`}>
//       <div className="flex items-center gap-2">
//         <div className="h-7 w-7 rounded-lg bg-white/70 flex items-center justify-center shrink-0 shadow-sm">
//           <Icon size={13} />
//         </div>
//         <p className="text-[11px] font-black uppercase tracking-widest">{title}</p>
//       </div>
//       {children}
//     </div>
//   );
// };

// const LeadFormModal = ({
//   open, onClose, onSubmit, franchises, formData, setFormData, isEdit, loading,
// }: {
//   open: boolean; onClose: () => void; onSubmit: () => void;
//   franchises: any[]; formData: typeof INITIAL_FORM;
//   setFormData: React.Dispatch<React.SetStateAction<typeof INITIAL_FORM>>;
//   isEdit: boolean; loading: boolean;
// }) => {
//   const [reportSource, setReportSource] = useState<"system" | "manual">("system");
//   const [inspectedReports, setInspectedReports] = useState<any[]>([]);

//   useEffect(() => {
//     if (open) {
//       getSubmittedInspections()
//         .then(res => setInspectedReports(res.data || []))
//         .catch(() => setInspectedReports([]));
//     }
//   }, [open]);

//   const set = (k: string, v: any) => setFormData(p => ({ ...p, [k]: v }));
//   const toggleF = (id: string) =>
//     set("franchiseIds", formData.franchiseIds.includes(id)
//       ? formData.franchiseIds.filter(x => x !== id) : [...formData.franchiseIds, id]);

//   const isSell = formData.leadType === "Sell";

//   return (
//     <Dialog open={open} onOpenChange={onClose}>
//       <DialogContent className="max-w-4xl max-h-[92vh] overflow-hidden rounded-2xl p-0 border-0 flex flex-col">
//         <div className={`h-1.5 shrink-0 ${isSell ? "bg-gradient-to-r from-emerald-400 to-teal-400" : "bg-gradient-to-r from-indigo-500 to-violet-500"}`} />
//         <div className="px-6 pt-5 pb-4 border-b border-slate-100 shrink-0">
//           <DialogHeader>
//             <div className="flex items-center gap-3">
//               <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${isSell ? "bg-emerald-50 text-emerald-600" : "bg-indigo-50 text-indigo-600"}`}>
//                 {isSell ? <Tag size={18} /> : <Users size={18} />}
//               </div>
//               <div>
//                 <DialogTitle className="font-black text-slate-900 text-xl leading-tight">
//                   {isEdit ? "Edit Lead" : "Create New Lead"}
//                 </DialogTitle>
//                 <p className="text-[12px] text-slate-400 mt-0.5">
//                   {isEdit ? "Update lead information and franchise assignment" : "Fill in the details below and assign to franchise(s)"}
//                 </p>
//               </div>
//             </div>
//           </DialogHeader>

//           <div className="mt-4 grid grid-cols-2 gap-2.5 p-1 bg-slate-100 rounded-2xl">
//             <button
//               type="button"
//               onClick={() => set("leadType", "Buy")}
//               className={`h-11 rounded-xl text-[12.5px] font-bold transition-all flex items-center justify-center gap-2
//                 ${formData.leadType === "Buy" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-400 hover:text-slate-600"}`}
//             >
//               <Users size={14} /> Buy Lead
//               <span className="hidden sm:inline font-medium text-[10px] opacity-60">— wants to buy</span>
//             </button>
//             <button
//               type="button"
//               onClick={() => set("leadType", "Sell")}
//               className={`h-11 rounded-xl text-[12.5px] font-bold transition-all flex items-center justify-center gap-2
//                 ${formData.leadType === "Sell" ? "bg-white text-emerald-600 shadow-sm" : "text-slate-400 hover:text-slate-600"}`}
//             >
//               <Tag size={14} /> Sell Lead
//               <span className="hidden sm:inline font-medium text-[10px] opacity-60">— wants to sell</span>
//             </button>
//           </div>
//         </div>

//         <div className="flex-1 overflow-y-auto px-6 py-5" style={{ scrollbarWidth: "thin" }}>
//           <div className="grid md:grid-cols-2 gap-5">
//             <div className="space-y-4">
//               {/* Customer details */}
//               <SectionCard icon={User} title="Customer Details" tone="slate">
//                 <div className="grid grid-cols-2 gap-3">
//                   <Field label="Name" required icon={User}>
//                     <Inp placeholder="Customer name" value={formData.name} onChange={e => set("name", e.target.value)} />
//                   </Field>
//                   <Field label="Phone" required icon={Phone}>
//                     <Inp placeholder="9XXXXXXXXX" value={formData.phone} onChange={e => set("phone", e.target.value)} />
//                   </Field>
//                 </div>
//                 <div className="grid grid-cols-2 gap-3">
//                   <Field label="Email" icon={Mail}>
//                     <Inp type="email" placeholder="email@example.com" value={formData.email} onChange={e => set("email", e.target.value)} />
//                   </Field>
//                   <Field label="City" icon={MapPin}>
//                     <Inp placeholder="City name" value={formData.cityName} onChange={e => set("cityName", e.target.value)} />
//                   </Field>
//                 </div>
//               </SectionCard>

//               {/* Vehicle details — Sell */}
//               {isSell && (
//                 <SectionCard icon={Car} title="Vehicle Details (Sell Lead)" tone="emerald">
//                   <div className="grid grid-cols-2 gap-3">
//                     <Field label="Car Brand" required icon={Car}>
//                       <Inp placeholder="e.g. Kia, Honda, Maruti" value={formData.interestedBrand} onChange={e => set("interestedBrand", e.target.value)} />
//                     </Field>
//                     <Field label="Car Model" required icon={Tag}>
//                       <Inp placeholder="e.g. Seltos, City, Swift" value={formData.interestedModel} onChange={e => set("interestedModel", e.target.value)} />
//                     </Field>
//                   </div>

//                   <div className="grid grid-cols-3 gap-2">
//                     <Field label="Year" icon={Calendar}>
//                       <Inp type="number" placeholder="2021" value={formData.year} onChange={e => set("year", e.target.value)} />
//                     </Field>
//                     <Field label="KM Driven" icon={Gauge}>
//                       <Inp type="number" placeholder="25000" value={formData.kmDriven} onChange={e => set("kmDriven", e.target.value)} />
//                     </Field>
//                     <Field label="Expected Price (₹)" icon={IndianRupee}>
//                       <Inp type="number" placeholder="1100000" value={formData.expectedPrice} onChange={e => set("expectedPrice", e.target.value)} />
//                     </Field>
//                   </div>

//                   <div className="pt-3 border-t border-emerald-100/80">
//                     <Label required icon={FileText}>Inspection Report Source</Label>
//                     <div className="flex gap-2 my-2">
//                       <button type="button" onClick={() => setReportSource("system")}
//                         className={`flex-1 h-9 rounded-lg text-[11px] font-bold transition-all border
//                           ${reportSource === "system" ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-slate-500 border-emerald-200 hover:border-emerald-300"}`}>
//                         System Inspections
//                       </button>
//                       <button type="button" onClick={() => setReportSource("manual")}
//                         className={`flex-1 h-9 rounded-lg text-[11px] font-bold transition-all border
//                           ${reportSource === "manual" ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-slate-500 border-emerald-200 hover:border-emerald-300"}`}>
//                         Upload Manual PDF
//                       </button>
//                     </div>

//                     {reportSource === "system" ? (
//                       <Sel onChange={e => set("inspectionPdf", e.target.value)}>
//                         <option value="">-- Select Completed Car Inspection --</option>
//                         {inspectedReports.map((rep: any) => (
//                           <option key={rep._id} value={rep.pdfReportUrl || rep._id}>
//                             {rep.car?.brand?.name} {rep.car?.model?.name} ({rep.car?.registrationNumber || "N/A"}) - Score: {rep.overallScore}/10
//                           </option>
//                         ))}
//                       </Sel>
//                     ) : (
//                       <label
//                         htmlFor="inspection-pdf-up"
//                         className="flex items-center gap-2.5 w-full rounded-xl border-2 border-dashed border-emerald-300 bg-white px-3.5 py-3 cursor-pointer hover:bg-emerald-50/50 transition"
//                       >
//                         <div className="h-8 w-8 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
//                           <UploadCloud size={14} className="text-emerald-600" />
//                         </div>
//                         <div className="min-w-0">
//                           <p className="text-[11px] font-bold text-emerald-700 truncate">
//                             {formData.inspectionPdf instanceof File ? formData.inspectionPdf.name : "Click to upload PDF"}
//                           </p>
//                           <p className="text-[10px] text-slate-400">PDF format only</p>
//                         </div>
//                         <input
//                           id="inspection-pdf-up"
//                           type="file"
//                           accept="application/pdf"
//                           className="hidden"
//                           onChange={e => set("inspectionPdf", e.target.files?.[0] || null)}
//                         />
//                       </label>
//                     )}
//                   </div>
//                 </SectionCard>
//               )}

//               {/* Buyer requirements — Buy */}
//               {!isSell && (
//                 <SectionCard icon={IndianRupee} title="Buyer Requirements" tone="indigo">
//                   <div className="grid grid-cols-2 gap-3">
//                     <Field label="Budget Min (L)" icon={IndianRupee}><Inp type="number" value={formData.budgetMin} onChange={e => set("budgetMin", e.target.value)} /></Field>
//                     <Field label="Budget Max (L)" icon={IndianRupee}><Inp type="number" value={formData.budgetMax} onChange={e => set("budgetMax", e.target.value)} /></Field>
//                   </div>
//                   <div className="grid grid-cols-2 gap-3">
//                     <Field label="Brand Interested" icon={Car}><Inp placeholder="Maruti, Hyundai..." value={formData.interestedBrand} onChange={e => set("interestedBrand", e.target.value)} /></Field>
//                     <Field label="Model Interested" icon={Tag}><Inp placeholder="Swift, Creta..." value={formData.interestedModel} onChange={e => set("interestedModel", e.target.value)} /></Field>
//                   </div>
//                 </SectionCard>
//               )}

//               {/* Fuel + unlock price */}
//               <SectionCard icon={Fuel} title="Fuel & Pricing" tone="slate">
//                 <div className="grid grid-cols-2 gap-3">
//                   <Field label="Fuel Type" icon={Fuel}>
//                     <Sel value={formData.fuelType} onChange={e => set("fuelType", e.target.value)}>
//                       {FUEL_OPTS.map(f => <option key={f} value={f}>{f}</option>)}
//                     </Sel>
//                   </Field>
//                   <Field label="Lead Unlock Price (₹)" required icon={IndianRupee}>
//                     <Inp type="number" placeholder="500" value={formData.price} onChange={e => set("price", e.target.value)} />
//                   </Field>
//                 </div>
//               </SectionCard>
//             </div>

//             {/* Right column — franchise picker */}
//             <div>
//               <SectionCard icon={Building2} title="Assign Franchises" tone="slate">
//                 <div className="flex items-center justify-between -mt-1">
//                   {formData.franchiseIds.length > 0 ? (
//                     <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-600">
//                       {formData.franchiseIds.length} selected
//                     </span>
//                   ) : (
//                     <span className="text-[10px] font-medium text-slate-400">Choose at least one</span>
//                   )}
//                 </div>
//                 <FranchisePicker
//                   franchises={franchises}
//                   selected={formData.franchiseIds}
//                   onToggle={toggleF}
//                 />
//                 {formData.franchiseIds.length === 0 && (
//                   <p className="text-[11px] text-amber-500 flex items-center gap-1 font-medium">
//                     <AlertCircle size={11} /> Select at least one franchise
//                   </p>
//                 )}
//               </SectionCard>
//             </div>
//           </div>
//         </div>

//         <div className="px-6 py-4 border-t border-slate-100 shrink-0 flex gap-3 bg-white">
//           <button onClick={onClose}
//             className="flex-1 h-12 rounded-xl border border-slate-200 text-[13px] font-bold text-slate-600 hover:bg-slate-50 transition">
//             Cancel
//           </button>
//           <button onClick={onSubmit} disabled={loading}
//             className={`flex-[2] h-12 rounded-xl text-white text-[13px] font-bold transition disabled:opacity-60 flex items-center justify-center gap-2 shadow-lg
//               ${isSell ? "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200" : "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200"}`}>
//             {loading ? <Loader2 size={16} className="animate-spin" /> : <Check size={15} />}
//             {isEdit ? "Save Changes" : "Create & Assign Lead"}
//           </button>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// };

// // ─── Excel Import Modal ────────────────────────────────────────
// const ExcelModal = ({
//   open, onClose, onSubmit, franchises, selected, onToggle, file, setFile, loading,
// }: {
//   open: boolean; onClose: () => void; onSubmit: () => void;
//   franchises: any[]; selected: string[]; onToggle: (id: string) => void;
//   file: File | null; setFile: (f: File | null) => void; loading: boolean;
// }) => (
//   <Dialog open={open} onOpenChange={onClose}>
//     <DialogContent className="max-w-md rounded-2xl p-0 border-0">
//       <div className="h-1 bg-gradient-to-r from-emerald-400 to-teal-400" />
//       <div className="p-6">
//         <DialogHeader>
//           <DialogTitle className="font-black text-slate-900 text-lg">Bulk Import Leads</DialogTitle>
//           <p className="text-[12px] text-slate-400 mt-0.5">Upload Excel and assign to franchises</p>
//         </DialogHeader>

//         <div className="mt-5 space-y-5">
//           <div>
//             <Label required>Assign to Franchises</Label>
//             <FranchisePicker franchises={franchises} selected={selected} onToggle={onToggle} />
//           </div>

//           <div>
//             <Label required>Excel File (.xlsx)</Label>
//             <label htmlFor="excel-up"
//               className={`flex flex-col items-center justify-center gap-2 h-32 rounded-2xl border-2 border-dashed cursor-pointer transition-all
//                 ${file ? "border-emerald-300 bg-emerald-50" : "border-slate-200 bg-slate-50 hover:border-indigo-300 hover:bg-indigo-50/30"}`}>
//               <input id="excel-up" type="file" className="hidden" accept=".xlsx,.xls"
//                 onChange={e => setFile(e.target.files?.[0] ?? null)} />
//               {file ? (
//                 <>
//                   <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100">
//                     <Check size={18} className="text-emerald-600" />
//                   </div>
//                   <p className="text-[12px] font-bold text-emerald-700 text-center px-4 truncate max-w-full">{file.name}</p>
//                   <p className="text-[10px] text-emerald-500 font-medium">Click to change file</p>
//                 </>
//               ) : (
//                 <>
//                   <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
//                     <UploadCloud size={18} className="text-slate-400" />
//                   </div>
//                   <p className="text-[12px] font-bold text-slate-500">Click to upload Excel</p>
//                   <p className="text-[10px] text-slate-400">.xlsx or .xls format</p>
//                 </>
//               )}
//             </label>
//           </div>
//         </div>

//         <div className="mt-6 flex gap-3">
//           <button onClick={onClose}
//             className="flex-1 h-11 rounded-xl border border-slate-200 text-[13px] font-bold text-slate-600 hover:bg-slate-50 transition">
//             Cancel
//           </button>
//           <button onClick={onSubmit} disabled={loading || !file || selected.length === 0}
//             className="flex-[2] h-11 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[13px] font-bold transition disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg shadow-emerald-200">
//             {loading ? <Loader2 size={15} className="animate-spin" /> : <UploadCloud size={15} />}
//             Start Import
//           </button>
//         </div>
//       </div>
//     </DialogContent>
//   </Dialog>
// );

// // ─── Filter Bar (NEW) ───────────────────────────────────────────
// const FilterBar = ({
//   search, setSearch, filterLeadType, setFilterLeadType, filterFuel, setFilterFuel,
//   filterCity, setFilterCity, filterSlot, setFilterSlot, sortBy, setSortBy,
//   cities, hasFilters, resetFilters, resultCount,
// }: {
//   search: string; setSearch: (v: string) => void;
//   filterLeadType: string; setFilterLeadType: (v: string) => void;
//   filterFuel: string; setFilterFuel: (v: string) => void;
//   filterCity: string; setFilterCity: (v: string) => void;
//   filterSlot: string; setFilterSlot: (v: string) => void;
//   sortBy: string; setSortBy: (v: string) => void;
//   cities: string[]; hasFilters: boolean; resetFilters: () => void; resultCount: number;
// }) => (
//   <motion.div {...rise(0.5)} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 space-y-3">
//     <div className="flex items-center gap-2">
//       <div className="flex items-center gap-2 flex-1 min-w-[220px] px-3.5 h-11 rounded-xl border border-slate-200 bg-slate-50">
//         <Search size={15} className="text-slate-400 shrink-0" />
//         <input
//           value={search}
//           onChange={e => setSearch(e.target.value)}
//           placeholder="Search by name, phone, city, brand, model..."
//           className="w-full bg-transparent outline-none text-[13px] font-medium text-slate-700 placeholder:text-slate-400"
//         />
//         {search && (
//           <button onClick={() => setSearch("")} className="text-slate-400 hover:text-slate-600 shrink-0">
//             <X size={14} />
//           </button>
//         )}
//       </div>
//       <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-bold text-slate-400 px-3 shrink-0">
//         <SlidersHorizontal size={13} />
//         {resultCount} result{resultCount !== 1 ? "s" : ""}
//       </div>
//     </div>

//     <div className="flex flex-wrap items-center gap-2.5">
//       <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 shrink-0">
//         <Filter size={12} /> Filters:
//       </div>

//       <Sel value={filterLeadType} onChange={e => setFilterLeadType(e.target.value)} className="!w-auto min-w-[120px]">
//         <option value="all">All Lead Types</option>
//         <option value="Buy">Buy Leads</option>
//         <option value="Sell">Sell Leads</option>
//       </Sel>

//       <Sel value={filterFuel} onChange={e => setFilterFuel(e.target.value)} className="!w-auto min-w-[120px]">
//         <option value="all">All Fuel Types</option>
//         {FUEL_OPTS.map(f => <option key={f} value={f}>{f}</option>)}
//       </Sel>

//       <Sel value={filterCity} onChange={e => setFilterCity(e.target.value)} className="!w-auto min-w-[120px]">
//         <option value="all">All Cities</option>
//         {cities.map(c => <option key={c} value={c}>{c}</option>)}
//       </Sel>

//       <Sel value={filterSlot} onChange={e => setFilterSlot(e.target.value)} className="!w-auto min-w-[130px]">
//         <option value="all">All Slot Status</option>
//         <option value="available">Slots Available</option>
//         <option value="full">Full</option>
//       </Sel>

//       <div className="flex items-center gap-1.5 ml-auto">
//         <ArrowUpDown size={12} className="text-slate-400" />
//         <Sel value={sortBy} onChange={e => setSortBy(e.target.value)} className="!w-auto min-w-[130px]">
//           <option value="newest">Newest First</option>
//           <option value="oldest">Oldest First</option>
//           <option value="priceDesc">Price: High to Low</option>
//           <option value="priceAsc">Price: Low to High</option>
//         </Sel>
//       </div>

//       {hasFilters && (
//         <button onClick={resetFilters}
//           className="flex items-center gap-1.5 h-[38px] px-3 rounded-xl border border-slate-200 text-[11px] font-bold text-slate-500 hover:bg-slate-50 transition shrink-0">
//           <RefreshCw size={12} /> Reset
//         </button>
//       )}
//     </div>
//   </motion.div>
// );

// // ─── Leads Table (NEW — replaces box/card grid) ─────────────────
// const LeadsTable = ({
//   leads, onEdit, onDelete, onView,
// }: { leads: any[]; onEdit: (l: any) => void; onDelete: (id: string) => void; onView: (l: any) => void }) => (
//   <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
//     <div className="overflow-x-auto" style={{ scrollbarWidth: "thin" }}>
//       <table className="w-full text-left border-collapse min-w-[900px]">
//         <thead>
//           <tr className="bg-slate-50/80 border-b border-slate-100">
//             <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Customer</th>
//             <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Type</th>
//             <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Car</th>
//             <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Budget / Price</th>
//             <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">City</th>
//             <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Fuel</th>
//             <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Franchises</th>
//             <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Slots</th>
//             <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 text-right">Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {leads.map((lead, i) => {
//             const used = lead.purchasedBy?.length || 0;
//             const max = lead.maxPurchasers || 1;
//             const full = used >= max;
//             const isSell = lead.leadType === "Sell";
//             return (
//               <motion.tr key={lead._id} {...rise(i % 12 * 0.4)}
//                 className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60 transition-colors">
//                 <td className="px-4 py-3.5 align-top">
//                   <div className="flex items-center gap-2 flex-wrap mb-1">
//                     <span className="font-bold text-slate-800 text-[13px]">{lead.name}</span>
//                     {full && (
//                       <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-100">FULL</span>
//                     )}
//                   </div>
//                   <div className="flex flex-col gap-0.5 text-[11px] text-slate-400 font-medium">
//                     {lead.phone && <span className="flex items-center gap-1"><Phone size={10} />{lead.phone}</span>}
//                     {lead.email && <span className="flex items-center gap-1 truncate max-w-[160px]"><Mail size={10} />{lead.email}</span>}
//                   </div>
//                 </td>
//                 <td className="px-4 py-3.5 align-top">
//                   <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${isSell ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-indigo-50 text-indigo-600 border-indigo-100"}`}>
//                     {lead.leadType || "Buy"}
//                   </span>
//                 </td>
//                 <td className="px-4 py-3.5 align-top">
//                   <span className="flex items-center gap-1.5 text-[12px] font-semibold text-slate-700">
//                     <Car size={12} className="text-slate-400 shrink-0" />
//                     {(lead.interestedBrand || lead.carDetails?.brand || "—")} {lead.interestedModel || lead.carDetails?.model || ""}
//                   </span>
//                 </td>
//                 <td className="px-4 py-3.5 align-top">
//                   <span className="flex items-center gap-1 text-[12px] font-bold text-slate-700">
//                     <IndianRupee size={11} className="text-slate-400" />
//                     {isSell ? `${lead.budgetMin || lead.price || 0}` : fmtBudget(lead.budgetMin, lead.budgetMax).replace("₹", "")}
//                   </span>
//                   {lead.price > 0 && (
//                     <span className="text-[10px] text-indigo-500 font-bold">Unlock ₹{Number(lead.price).toLocaleString("en-IN")}</span>
//                   )}
//                 </td>
//                 <td className="px-4 py-3.5 align-top">
//                   {lead.city ? (
//                     <span className="flex items-center gap-1 text-[12px] font-semibold text-slate-700">
//                       <MapPin size={11} className="text-rose-400" />{lead.city}
//                     </span>
//                   ) : <span className="text-slate-300 text-[12px]">—</span>}
//                 </td>
//                 <td className="px-4 py-3.5 align-top">
//                   {lead.fuelType ? (
//                     <span className="flex items-center gap-1 text-[12px] font-semibold text-slate-700">
//                       <Fuel size={11} className="text-slate-400" />{lead.fuelType}
//                     </span>
//                   ) : <span className="text-slate-300 text-[12px]">—</span>}
//                 </td>
//                 <td className="px-4 py-3.5 align-top">
//                   <div className="flex flex-wrap gap-1 max-w-[160px]">
//                     {lead.assignedFranchises?.length > 0 ? (
//                       lead.assignedFranchises.slice(0, 2).map((f: any, idx: number) => (
//                         <span key={idx} className="inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 rounded-lg bg-violet-50 text-violet-700 border border-violet-100">
//                           <Building2 size={8} />{f.franchiseName}
//                         </span>
//                       ))
//                     ) : <span className="text-slate-300 text-[12px]">—</span>}
//                     {lead.assignedFranchises?.length > 2 && (
//                       <span className="text-[9px] font-bold text-slate-400">+{lead.assignedFranchises.length - 2}</span>
//                     )}
//                   </div>
//                 </td>
//                 <td className="px-4 py-3.5 align-top">
//                   <SlotBar used={used} max={max} />
//                 </td>
//                 <td className="px-4 py-3.5 align-top">
//                   <div className="flex items-center justify-end gap-1.5">
//                     <button onClick={() => onView(lead)}
//                       className="h-8 w-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition">
//                       <Eye size={13} />
//                     </button>
//                     <button onClick={() => onEdit(lead)}
//                       className="h-8 w-8 rounded-xl bg-indigo-50 hover:bg-indigo-100 flex items-center justify-center text-indigo-600 transition">
//                       <Edit3 size={13} />
//                     </button>
//                     <button onClick={() => onDelete(lead._id)}
//                       className="h-8 w-8 rounded-xl bg-rose-50 hover:bg-rose-100 flex items-center justify-center text-rose-500 transition">
//                       <Trash2 size={13} />
//                     </button>
//                   </div>
//                 </td>
//               </motion.tr>
//             );
//           })}
//         </tbody>
//       </table>
//     </div>

//     {leads.length === 0 && (
//       <div className="py-16 text-center">
//         <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 mb-3">
//           <Search size={18} className="text-slate-300" />
//         </div>
//         <p className="text-[13px] font-bold text-slate-400">No leads match your filters</p>
//       </div>
//     )}
//   </div>
// );

// // ─── Pagination (NEW) ────────────────────────────────────────────
// const Pagination = ({
//   page, totalPages, setPage,
// }: { page: number; totalPages: number; setPage: (p: number) => void }) => {
//   if (totalPages <= 1) return null;
//   return (
//     <div className="flex items-center justify-center gap-2 pt-2">
//       <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1}
//         className="h-9 w-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-500 disabled:opacity-40 hover:bg-slate-50 transition">
//         <ChevronLeft size={15} />
//       </button>
//       <span className="text-[12px] font-bold text-slate-500 px-3">
//         Page {page} of {totalPages}
//       </span>
//       <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages}
//         className="h-9 w-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-500 disabled:opacity-40 hover:bg-slate-50 transition">
//         <ChevronRight size={15} />
//       </button>
//     </div>
//   );
// };

// // ════════════════════════════════════════════════════════════
// //  MAIN COMPONENT
// // ════════════════════════════════════════════════════════════
// const LeadDistribution = () => {
//   const { toast } = useToast();

//   // ── State ─────────────────────────────────────────────────
//   const [leads, setLeads]           = useState<any[]>([]);
//   const [franchises, setFranchises] = useState<any[]>([]);
//   const [loading, setLoading]       = useState(true);
//   const [submitting, setSubmitting] = useState(false);

//   // Modals
//   const [modalCreate, setModalCreate] = useState(false);
//   const [modalEdit, setModalEdit]     = useState(false);
//   const [modalExcel, setModalExcel]   = useState(false);
//   const [viewLead, setViewLead]       = useState<any>(null);
//   const [editId, setEditId]           = useState<string | null>(null);

//   // Form
//   const [formData, setFormData] = useState<typeof INITIAL_FORM>(INITIAL_FORM);

//   // Excel
//   const [excelFile, setExcelFile]     = useState<File | null>(null);
//   const [excelFIds, setExcelFIds]     = useState<string[]>([]);

//   // Filters
//   const [search, setSearch]                 = useState("");
//   const [filterLeadType, setFilterLeadType] = useState("all"); // 🔥 NEW filter
//   const [filterFuel, setFilterFuel]         = useState("all");
//   const [filterCity, setFilterCity]         = useState("all");
//   const [filterSlot, setFilterSlot]         = useState("all");
//   const [sortBy, setSortBy]                 = useState("newest");
//   const [page, setPage]                     = useState(1);
//   const PER_PAGE = 12;

//   useEffect(() => { fetchData(); fetchFranchises(); }, []);

//   const fetchData = async () => {
//     setLoading(true);
//     try {
//       const res = await getAllLeads();
//       setLeads(res.data || []);
//     } catch { toast({ title: "Fetch failed", variant: "destructive" }); }
//     finally { setLoading(false); }
//   };

//   const fetchFranchises = async () => {
//     try { const res = await getFranchiseNames(); setFranchises(res.data || []); }
//     catch { console.error("Franchise list error"); }
//   };

//   // 🔥 unique cities for the city filter dropdown
//   const cities = useMemo(() => {
//     const set = new Set<string>();
//     leads.forEach(l => { if (l.city) set.add(l.city); });
//     return Array.from(set).sort();
//   }, [leads]);

//   const filtered = useMemo(() => {
//     let r = [...leads];

//     if (search.trim()) {
//       const q = search.toLowerCase();
//       r = r.filter(l =>
//         l.name?.toLowerCase().includes(q) ||
//         l.phone?.includes(q) ||
//         l.city?.toLowerCase().includes(q) ||
//         l.interestedBrand?.toLowerCase().includes(q) ||
//         l.interestedModel?.toLowerCase().includes(q) ||
//         l.title?.toLowerCase().includes(q)
//       );
//     }
//     if (filterLeadType !== "all") r = r.filter(l => (l.leadType || "Buy") === filterLeadType);
//     if (filterFuel !== "all") r = r.filter(l => l.fuelType === filterFuel);
//     if (filterCity !== "all") r = r.filter(l => l.city === filterCity);
//     if (filterSlot === "available") r = r.filter(l => (l.purchasedBy?.length || 0) < (l.maxPurchasers || 1));
//     if (filterSlot === "full")      r = r.filter(l => (l.purchasedBy?.length || 0) >= (l.maxPurchasers || 1));

//     r.sort((a, b) => {
//       if (sortBy === "newest")   return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
//       if (sortBy === "oldest")   return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
//       if (sortBy === "priceAsc") return (a.price || 0) - (b.price || 0);
//       return (b.price || 0) - (a.price || 0);
//     });
//     return r;
//   }, [leads, search, filterLeadType, filterFuel, filterCity, filterSlot, sortBy]);

//   // reset to page 1 whenever filters change
//   useEffect(() => { setPage(1); }, [search, filterLeadType, filterFuel, filterCity, filterSlot, sortBy]);

//   const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
//   const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

//   const hasFilters = !!search || filterLeadType !== "all" || filterFuel !== "all" || filterCity !== "all" || filterSlot !== "all" || sortBy !== "newest";

//   const resetFilters = () => {
//     setSearch(""); setFilterLeadType("all"); setFilterFuel("all"); setFilterCity("all");
//     setFilterSlot("all"); setSortBy("newest"); setPage(1);
//   };

//   const handleCreate = async () => {
//     if (!formData.name || !formData.phone || formData.franchiseIds.length === 0)
//       return toast({ title: "Missing Info", description: "Name, Phone, and at least 1 Franchise required.", variant: "destructive" });
//     setSubmitting(true);
//     try {
//       const fd = new FormData();
//       fd.append("title", formData.title || `${formData.name} Lead`);
//       fd.append("name", formData.name);
//       fd.append("phone", formData.phone);
//       fd.append("email", formData.email);
//       fd.append("cityName", formData.cityName);
//       fd.append("price", String(formData.price));
//       fd.append("maxPurchasers", String(formData.maxPurchasers));
//       fd.append("leadType", formData.leadType);
//       fd.append("franchiseIds", JSON.stringify(formData.franchiseIds));
//       fd.append("fuelType", formData.fuelType);
//       fd.append("requirements", formData.requirements);

//       fd.append("interestedBrand", formData.interestedBrand);
//       fd.append("interestedModel", formData.interestedModel);

//       if (formData.leadType === "Sell") {
//         fd.append("budgetMin", String(formData.expectedPrice));
//         fd.append("carDetails", JSON.stringify({
//           brand: formData.interestedBrand,
//           model: formData.interestedModel,
//           year: formData.year,
//           kmDriven: formData.kmDriven,
//           fuelType: formData.fuelType
//         }));

//         if (formData.inspectionPdf instanceof File) {
//           fd.append("inspectionPdf", formData.inspectionPdf);
//         } else if (typeof formData.inspectionPdf === "string" && formData.inspectionPdf) {
//           fd.append("inspectionPdfUrl", formData.inspectionPdf);
//         }
//       } else {
//         fd.append("budgetMin", String(formData.budgetMin));
//         fd.append("budgetMax", String(formData.budgetMax));
//       }

//       await createManualLead(fd);
//       toast({ title: "Lead Created ✓", description: "Assigned to selected franchises." });
//       setModalCreate(false); setFormData(INITIAL_FORM); fetchData();
//     } catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); }
//     finally { setSubmitting(false); }
//   };

//   const handleEdit = (lead: any) => {
//     setEditId(lead._id);
//     setFormData({
//       title: lead.title || "", name: lead.name || "", phone: lead.phone || "",
//       email: lead.email || "", franchiseIds: lead.assignedFranchises?.map((f: any) => f._id || f) || [],
//       cityName: lead.city || "", budgetMin: lead.budgetMin || 0, budgetMax: lead.budgetMax || 0,
//       interestedBrand: lead.interestedBrand || "", interestedModel: lead.interestedModel || "",
//       fuelType: lead.fuelType || "Petrol", requirements: lead.requirements || "",
//       price: lead.price || 0, maxPurchasers: lead.maxPurchasers || 2,
//       leadType: lead.leadType || "Buy", expectedPrice: lead.budgetMin || 0, year: 2021, kmDriven: 25000, inspectionPdf: null,
//     });
//     setModalEdit(true);
//   };

//   const handleUpdate = async () => {
//     if (!editId) return;
//     setSubmitting(true);
//     try {
//       await updateLead(editId, formData);
//       toast({ title: "Updated ✓" });
//       setModalEdit(false); fetchData();
//     } catch { toast({ title: "Update failed", variant: "destructive" }); }
//     finally { setSubmitting(false); }
//   };

//   const handleDelete = async (id: string) => {
//     if (!confirm("Delete this lead permanently?")) return;
//     try { await deleteLead(id); toast({ title: "Deleted" }); fetchData(); }
//     catch { toast({ title: "Delete failed", variant: "destructive" }); }
//   };

//   const handleExcel = async () => {
//     if (!excelFile || excelFIds.length === 0)
//       return toast({ title: "Missing", description: "Select file and franchises.", variant: "destructive" });
//     const fd = new FormData();
//     fd.append("file", excelFile);
//     fd.append("franchiseIds", JSON.stringify(excelFIds));
//     setSubmitting(true);
//     try {
//       await importLeadsExcel(fd);
//       toast({ title: "Import Successful ✓" });
//       setModalExcel(false); setExcelFile(null); setExcelFIds([]); fetchData();
//     } catch (e: any) { toast({ title: "Import failed", description: e.message, variant: "destructive" }); }
//     finally { setSubmitting(false); }
//   };

//   return (
//     <div className="min-h-screen bg-[#f5f6fa] p-6 space-y-6">
//       <motion.div {...rise(0)} className="flex flex-wrap items-start justify-between gap-4">
//         <div>
//           <h1 className="text-2xl md:text-3xl font-bold text-foreground">Lead Distribution</h1>
//           <p className="text-[13px] text-slate-400 font-medium mt-1">Manage and assign leads to franchises</p>
//         </div>
//         <div className="flex gap-2.5">
//           <button onClick={() => { setExcelFile(null); setExcelFIds([]); setModalExcel(true); }} className="flex items-center gap-2 h-11 px-4 rounded-xl border bg-white font-bold text-xs"><FileUp size={15}/> Bulk Import</button>
//           <button onClick={() => { setFormData(INITIAL_FORM); setModalCreate(true); }} className="flex items-center gap-2 h-11 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg"><Plus size={15}/> Create Lead</button>
//         </div>
//       </motion.div>

//       <FilterBar
//         search={search} setSearch={setSearch}
//         filterLeadType={filterLeadType} setFilterLeadType={setFilterLeadType}
//         filterFuel={filterFuel} setFilterFuel={setFilterFuel}
//         filterCity={filterCity} setFilterCity={setFilterCity}
//         filterSlot={filterSlot} setFilterSlot={setFilterSlot}
//         sortBy={sortBy} setSortBy={setSortBy}
//         cities={cities} hasFilters={hasFilters} resetFilters={resetFilters}
//         resultCount={filtered.length}
//       />

//       {loading ? (
//         <div className="flex items-center justify-center py-24">
//           <Loader2 size={22} className="animate-spin text-indigo-500" />
//         </div>
//       ) : (
//         <>
//           <LeadsTable
//             leads={paged}
//             onEdit={handleEdit}
//             onDelete={handleDelete}
//             onView={setViewLead}
//           />
//           <Pagination page={page} totalPages={totalPages} setPage={setPage} />
//         </>
//       )}

//       {viewLead && <ViewModal lead={viewLead} onClose={() => setViewLead(null)} />}
//       <LeadFormModal open={modalCreate} onClose={() => setModalCreate(false)} onSubmit={handleCreate} franchises={franchises} formData={formData} setFormData={setFormData} isEdit={false} loading={submitting} />
//        <LeadFormModal open={modalEdit} onClose={() => setModalEdit(false)} onSubmit={handleUpdate} franchises={franchises} formData={formData} setFormData={setFormData} isEdit={true} loading={submitting} />
//     </div>
//   );
// };

// export default LeadDistribution;



// import React, { useState, useEffect, useMemo } from "react";
// import {
//   FileUp, Plus, Trash2, Search, RefreshCw, Edit3, MapPin,
//   Users, X, Check, ChevronDown, Filter, SlidersHorizontal,
//   Building2, Phone, Mail, Car, Tag, IndianRupee, Fuel,
//   UploadCloud, AlertCircle, Loader2, ChevronLeft, ChevronRight,
//   ArrowUpDown, Eye, FileText, User, Calendar, Gauge,
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
// import { useToast } from "@/hooks/use-toast";

// // API Services
// import {
//   getAllLeads, createManualLead, importLeadsExcel,
//   deleteLead, updateLead, getFranchiseNames,
// } from "../../services/adminService.js";

// // ─── Design tokens ─────────────────────────────────────────────
// const FUEL_OPTS = ["Petrol", "Diesel", "CNG", "Electric", "Hybrid"];
// const EASE = [0.16, 1, 0.3, 1] as const;
// const rise = (i = 0) => ({
//   initial: { opacity: 0, y: 20 },
//   animate: { opacity: 1, y: 0 },
//   transition: { duration: 0.4, delay: i * 0.06, ease: EASE },
// });

// // ─── Helpers ───────────────────────────────────────────────────
// const fmtBudget = (min: number, max: number) =>
//   `₹${min}L – ₹${max}L`;

// const INITIAL_FORM = {
//   title: "", name: "", phone: "", email: "",
//   franchiseIds: [] as string[],
//   cityName: "", budgetMin: 2, budgetMax: 10,
//   interestedBrand: "", interestedModel: "",
//   fuelType: "Petrol", requirements: "", price: 0, maxPurchasers: 2,
//   leadType: "Buy",              // 🔥 Lead Type (Buy / Sell)
//   expectedPrice: 0,             // 🔥 Car Expected Price
//   year: 2021,                   // 🔥 Manufacturing Year
//   kmDriven: 25000,              // 🔥 KM Driven
//   inspectionPdf: null as any,   // 🔥 PDF File or Report URL
// };

// // ─── Small atoms ───────────────────────────────────────────────
// // ─── Small atoms (upgraded — icon-labelled fields) ──────────────
// const Label = ({ children, required, icon: Icon }: { children: React.ReactNode; required?: boolean; icon?: any }) => (
//   <p className="flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
//     {Icon && <Icon size={12} className="text-slate-400 shrink-0" />}
//     {children}{required && <span className="text-rose-400 ml-0.5">*</span>}
//   </p>
// );

// const Field = ({
//   label, required, icon, children,
// }: { label: string; required?: boolean; icon?: any; children: React.ReactNode }) => (
//   <div>
//     <Label required={required} icon={icon}>{label}</Label>
//     {children}
//   </div>
// );

// const Inp = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
//   <input
//     {...props}
//     className={`w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 bg-white text-[13.5px] text-slate-900 font-semibold
//       placeholder:text-slate-300 placeholder:font-medium outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-400 transition ${props.className ?? ""}`}
//   />
// );

// const Sel = (props: React.SelectHTMLAttributes<HTMLSelectElement>) => (
//   <select
//     {...props}
//     className={`w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 bg-white text-[13.5px] text-slate-900 font-semibold
//       outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-400 transition appearance-none cursor-pointer ${props.className ?? ""}`}
//   />
// );
// // ─── Slot progress ─────────────────────────────────────────────
// const SlotBar = ({ used, max }: { used: number; max: number }) => {
//   const pct = max > 0 ? (used / max) * 100 : 0;
//   const color = pct >= 100 ? "bg-rose-500" : pct >= 60 ? "bg-amber-400" : "bg-emerald-400";
//   return (
//     <div className="min-w-[90px]">
//       <div className="flex items-center justify-between mb-1">
//         <span className="text-[10px] font-bold text-slate-400">{used}/{max}</span>
//         <span className={`text-[10px] font-bold ${pct >= 100 ? "text-rose-500" : "text-slate-400"}`}>
//           {pct >= 100 ? "Full" : `${Math.round(pct)}%`}
//         </span>
//       </div>
//       <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
//         <motion.div
//           initial={{ width: 0 }}
//           animate={{ width: `${pct}%` }}
//           transition={{ duration: 0.8, ease: EASE }}
//           className={`h-full rounded-full ${color}`}
//         />
//       </div>
//     </div>
//   );
// };

// // ─── Franchise checkbox list ───────────────────────────────────
// const FranchisePicker = ({
//   franchises, selected, onToggle,
// }: { franchises: any[]; selected: string[]; onToggle: (id: string) => void }) => (
//   <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1"
//     style={{ scrollbarWidth: "thin" }}>
//     {franchises.length === 0 && (
//       <p className="text-center text-[12px] text-slate-400 py-4">No franchises found</p>
//     )}
//     {franchises.map(f => {
//       const checked = selected.includes(f._id);
//       return (
//         <button key={f._id} type="button" onClick={() => onToggle(f._id)}
//           className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-left transition-all
//             ${checked ? "border-indigo-300 bg-indigo-50" : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"}`}>
//           <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-lg border-2 transition-all
//             ${checked ? "border-indigo-500 bg-indigo-500" : "border-slate-300"}`}>
//             {checked && <Check size={11} className="text-white" strokeWidth={3} />}
//           </div>
//           <div className="min-w-0">
//             <p className="text-[12px] font-bold text-slate-800 truncate">{f.franchiseName}</p>
//             <p className="text-[10px] text-slate-400 truncate">
//               {f.managedCities?.map((c: any) => c.name).join(", ")}
//             </p>
//           </div>
//         </button>
//       );
//     })}
//   </div>
// );

// // ─── Lead Card (kept as-is, unused in table view but not removed) ──
// const LeadCard = ({
//   lead, idx, onEdit, onDelete, onView,
// }: { lead: any; idx: number; onEdit: () => void; onDelete: () => void; onView: () => void }) => {
//   const used = lead.purchasedBy?.length || 0;
//   const max = lead.maxPurchasers || 1;
//   const full = used >= max;
//   const isSell = lead.leadType === "Sell";

//   return (
//     <motion.div {...rise(idx % 10 * 0.5)}
//       className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all duration-200 overflow-hidden">
//       <div className={`h-0.5 ${full ? "bg-rose-400" : isSell ? "bg-gradient-to-r from-emerald-400 to-teal-400" : "bg-gradient-to-r from-indigo-400 to-violet-400"}`} />
//       <div className="p-5">
//         <div className="flex items-start justify-between gap-3 mb-4">
//           <div className="flex-1 min-w-0">
//             <div className="flex items-center gap-2 mb-1 flex-wrap">
//               <h3 className="font-black text-slate-900 text-[15px] leading-tight truncate">
//                 {lead.name}
//               </h3>
//               <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${isSell ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-indigo-50 text-indigo-600 border-indigo-100"}`}>
//                 {lead.leadType || "Buy"}
//               </span>
//               {lead.title && (
//                 <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100 shrink-0">
//                   {lead.title}
//                 </span>
//               )}
//               {full && (
//                 <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-100 shrink-0">
//                   FULL
//                 </span>
//               )}
//             </div>
//             <div className="flex flex-wrap gap-3 text-[11px] text-slate-400 font-medium">
//               {lead.phone && (
//                 <span className="flex items-center gap-1"><Phone size={10} />{lead.phone}</span>
//               )}
//               {lead.email && (
//                 <span className="flex items-center gap-1 truncate"><Mail size={10} />{lead.email}</span>
//               )}
//             </div>
//           </div>
//           <div className="flex gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
//             <button onClick={onView}
//               className="h-8 w-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition">
//               <Eye size={13} />
//             </button>
//             <button onClick={onEdit}
//               className="h-8 w-8 rounded-xl bg-indigo-50 hover:bg-indigo-100 flex items-center justify-center text-indigo-600 transition">
//               <Edit3 size={13} />
//             </button>
//             <button onClick={onDelete}
//               className="h-8 w-8 rounded-xl bg-rose-50 hover:bg-rose-100 flex items-center justify-center text-rose-500 transition">
//               <Trash2 size={13} />
//             </button>
//           </div>
//         </div>

//         <div className="grid grid-cols-2 gap-2 mb-4">
//           <div className="flex items-center gap-1.5 bg-slate-50 rounded-xl px-3 py-2">
//             <Car size={11} className="text-slate-400 shrink-0" />
//             <span className="text-[11px] font-bold text-slate-700 truncate">
//               {lead.interestedBrand || lead.carDetails?.brand} {lead.interestedModel || lead.carDetails?.model}
//             </span>
//           </div>
//           <div className="flex items-center gap-1.5 bg-slate-50 rounded-xl px-3 py-2">
//             <IndianRupee size={11} className="text-slate-400 shrink-0" />
//             <span className="text-[11px] font-bold text-slate-700">
//               {isSell ? `₹${lead.budgetMin || lead.price || 0}` : fmtBudget(lead.budgetMin, lead.budgetMax)}
//             </span>
//           </div>
//           {lead.city && (
//             <div className="flex items-center gap-1.5 bg-slate-50 rounded-xl px-3 py-2">
//               <MapPin size={11} className="text-rose-400 shrink-0" />
//               <span className="text-[11px] font-bold text-slate-700 truncate">{lead.city}</span>
//             </div>
//           )}
//           {lead.fuelType && (
//             <div className="flex items-center gap-1.5 bg-slate-50 rounded-xl px-3 py-2">
//               <Fuel size={11} className="text-slate-400 shrink-0" />
//               <span className="text-[11px] font-bold text-slate-700">{lead.fuelType}</span>
//             </div>
//           )}
//           {isSell && lead.inspectionPdf && (
//             <div className="col-span-2">
//               <a href={lead.inspectionPdf} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-1.5 bg-blue-50 rounded-xl px-3 py-2 text-blue-600 font-bold text-[11px] border border-blue-100">
//                 <FileText size={12} /> View Inspection Report PDF
//               </a>
//             </div>
//           )}
//         </div>

//         {lead.assignedFranchises?.length > 0 && (
//           <div className="flex flex-wrap gap-1.5 mb-4">
//             {lead.assignedFranchises.map((f: any, i: number) => (
//               <span key={i}
//                 className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-lg bg-violet-50 text-violet-700 border border-violet-100">
//                 <Building2 size={9} />
//                 {f.franchiseName}
//               </span>
//             ))}
//           </div>
//         )}

//         <div className="flex items-end gap-4">
//           <div className="flex-1">
//             <SlotBar used={used} max={max} />
//           </div>
//           {lead.price > 0 && (
//             <div className="text-right shrink-0">
//               <p className="text-[10px] text-slate-400 font-medium">Price</p>
//               <p className="text-[13px] font-black text-indigo-600">₹{Number(lead.price).toLocaleString("en-IN")}</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// // ─── View Modal ────────────────────────────────────────────────
// const ViewModal = ({ lead, onClose }: { lead: any; onClose: () => void }) => {
//   if (!lead) return null;
//   const isSell = lead.leadType === "Sell";
//   const used = lead.purchasedBy?.length || 0;
//   const max = lead.maxPurchasers || 1;
//   const full = used >= max;

//   const infoRows = [
//     { icon: Phone, label: "Phone", value: lead.phone },
//     { icon: Mail, label: "Email", value: lead.email },
//     { icon: MapPin, label: "City", value: lead.city },
//     { icon: Fuel, label: "Fuel", value: lead.fuelType },
//   ].filter(r => r.value);

//   return (
//     <Dialog open onOpenChange={onClose}>
//       <DialogContent className="max-w-lg rounded-2xl p-0 overflow-hidden border-0 max-h-[88vh] overflow-y-auto"
//         style={{ scrollbarWidth: "thin" }}>
//         <div className={`h-1.5 ${isSell ? "bg-gradient-to-r from-emerald-400 to-teal-400" : "bg-gradient-to-r from-indigo-400 to-violet-400"}`} />

//         {/* Header */}
//         <div className="px-6 pt-6 pb-5 border-b border-slate-50">
//           <div className="flex items-start justify-between gap-3">
//             <div className="min-w-0">
//               <div className="flex items-center gap-2 flex-wrap mb-1.5">
//                 <DialogTitle className="font-black text-slate-900 text-xl leading-tight">{lead.name}</DialogTitle>
//                 <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${isSell ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-indigo-50 text-indigo-600 border-indigo-100"}`}>
//                   {lead.leadType || "Buy"}
//                 </span>
//                 {full && (
//                   <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-100 shrink-0">FULL</span>
//                 )}
//               </div>
//               {lead.title && <p className="text-[12px] text-slate-400 font-medium">{lead.title}</p>}
//             </div>
//           </div>

//           {/* Quick contact chips */}
//           {infoRows.length > 0 && (
//             <div className="flex flex-wrap gap-2 mt-3.5">
//               {infoRows.map(r => (
//                 <span key={r.label} className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 bg-slate-50 border border-slate-100 rounded-lg px-2.5 py-1.5">
//                   <r.icon size={11} className="text-slate-400" />{r.value}
//                 </span>
//               ))}
//             </div>
//           )}
//         </div>

//         <div className="px-6 py-5 space-y-5">
//           {/* Car + Budget highlight cards */}
//           <div className="grid grid-cols-2 gap-3">
//             <div className="rounded-xl bg-slate-50 border border-slate-100 p-3.5">
//               <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
//                 <Car size={11} /> Vehicle
//               </p>
//               <p className="text-[13px] font-bold text-slate-800">
//                 {`${lead.interestedBrand || lead.carDetails?.brand || ""} ${lead.interestedModel || lead.carDetails?.model || ""}`.trim() || "—"}
//               </p>
//             </div>
//             <div className="rounded-xl bg-slate-50 border border-slate-100 p-3.5">
//               <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
//                 <IndianRupee size={11} /> {isSell ? "Expected Price" : "Budget Range"}
//               </p>
//               <p className="text-[13px] font-bold text-slate-800">
//                 {isSell ? `₹${lead.budgetMin || lead.price || 0}` : fmtBudget(lead.budgetMin, lead.budgetMax)}
//               </p>
//             </div>
//             {isSell && lead.carDetails?.year && (
//               <div className="rounded-xl bg-slate-50 border border-slate-100 p-3.5">
//                 <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Year</p>
//                 <p className="text-[13px] font-bold text-slate-800">{lead.carDetails.year}</p>
//               </div>
//             )}
//             {isSell && lead.carDetails?.kmDriven && (
//               <div className="rounded-xl bg-slate-50 border border-slate-100 p-3.5">
//                 <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">KM Driven</p>
//                 <p className="text-[13px] font-bold text-slate-800">{Number(lead.carDetails.kmDriven).toLocaleString("en-IN")} km</p>
//               </div>
//             )}
//           </div>

//           {/* Unlock price + slots */}
//           <div className="flex items-center gap-4 rounded-xl border border-slate-100 p-4">
//             <div className="flex-1">
//               <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Lead Unlock Price</p>
//               <p className="text-[16px] font-black text-indigo-600">
//                 {lead.price ? `₹${Number(lead.price).toLocaleString("en-IN")}` : "—"}
//               </p>
//             </div>
//             <div className="w-32">
//               <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Slots</p>
//               <SlotBar used={used} max={max} />
//             </div>
//           </div>

//           {/* Requirements */}
//           {lead.requirements && (
//             <div>
//               <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Requirements</p>
//               <p className="text-[13px] text-slate-700 font-medium bg-slate-50 border border-slate-100 rounded-xl p-3.5 leading-relaxed">
//                 {lead.requirements}
//               </p>
//             </div>
//           )}

//           {/* Inspection PDF */}
//           {isSell && lead.inspectionPdf && (
//             <a href={lead.inspectionPdf} target="_blank" rel="noreferrer"
//               className="flex items-center justify-center gap-2 bg-blue-50 hover:bg-blue-100 transition rounded-xl px-4 py-3 text-blue-600 font-bold text-[12px] border border-blue-100">
//               <FileText size={14} /> View Inspection Report PDF
//             </a>
//           )}

//           {/* Assigned franchises */}
//           {lead.assignedFranchises?.length > 0 && (
//             <div>
//               <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
//                 <Building2 size={11} /> Assigned Franchises
//               </p>
//               <div className="flex flex-wrap gap-2">
//                 {lead.assignedFranchises.map((f: any, i: number) => (
//                   <div key={i} className="text-[11px] font-bold px-3 py-1.5 rounded-xl bg-violet-50 text-violet-700 border border-violet-100">
//                     {f.franchiseName}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// };


// // ─── Lead Form Modal ───────────────────────────────────────────
// const SectionCard = ({
//   icon: Icon, title, tone = "slate", children,
// }: { icon: any; title: string; tone?: "slate" | "indigo" | "emerald"; children: React.ReactNode }) => {
//   const toneMap = {
//     slate:   "bg-slate-50/80 border-slate-100 text-slate-500",
//     indigo:  "bg-indigo-50/70 border-indigo-100 text-indigo-600",
//     emerald: "bg-emerald-50/70 border-emerald-100 text-emerald-700",
//   } as const;
//   return (
//     <div className={`rounded-2xl border p-4 space-y-3.5 ${toneMap[tone]}`}>
//       <div className="flex items-center gap-2">
//         <div className="h-7 w-7 rounded-lg bg-white/70 flex items-center justify-center shrink-0 shadow-sm">
//           <Icon size={13} />
//         </div>
//         <p className="text-[11px] font-black uppercase tracking-widest">{title}</p>
//       </div>
//       {children}
//     </div>
//   );
// };

// const LeadFormModal = ({
//   open, onClose, onSubmit, franchises, formData, setFormData, isEdit, loading,
// }: {
//   open: boolean; onClose: () => void; onSubmit: () => void;
//   franchises: any[]; formData: typeof INITIAL_FORM;
//   setFormData: React.Dispatch<React.SetStateAction<typeof INITIAL_FORM>>;
//   isEdit: boolean; loading: boolean;
// }) => {
//   const set = (k: string, v: any) => setFormData(p => ({ ...p, [k]: v }));
//   const toggleF = (id: string) =>
//     set("franchiseIds", formData.franchiseIds.includes(id)
//       ? formData.franchiseIds.filter(x => x !== id) : [...formData.franchiseIds, id]);

//   const isSell = formData.leadType === "Sell";

//   return (
//     <Dialog open={open} onOpenChange={onClose}>
//       <DialogContent className="max-w-4xl max-h-[92vh] overflow-hidden rounded-2xl p-0 border-0 flex flex-col">
//         <div className={`h-1.5 shrink-0 ${isSell ? "bg-gradient-to-r from-emerald-400 to-teal-400" : "bg-gradient-to-r from-indigo-500 to-violet-500"}`} />
//         <div className="px-6 pt-5 pb-4 border-b border-slate-100 shrink-0">
//           <DialogHeader>
//             <div className="flex items-center gap-3">
//               <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${isSell ? "bg-emerald-50 text-emerald-600" : "bg-indigo-50 text-indigo-600"}`}>
//                 {isSell ? <Tag size={18} /> : <Users size={18} />}
//               </div>
//               <div>
//                 <DialogTitle className="font-black text-slate-900 text-xl leading-tight">
//                   {isEdit ? "Edit Lead" : "Create New Lead"}
//                 </DialogTitle>
//                 <p className="text-[12px] text-slate-400 mt-0.5">
//                   {isEdit ? "Update lead information and franchise assignment" : "Fill in the details below and assign to franchise(s)"}
//                 </p>
//               </div>
//             </div>
//           </DialogHeader>

//           <div className="mt-4 grid grid-cols-2 gap-2.5 p-1 bg-slate-100 rounded-2xl">
//             <button
//               type="button"
//               onClick={() => set("leadType", "Buy")}
//               className={`h-11 rounded-xl text-[12.5px] font-bold transition-all flex items-center justify-center gap-2
//                 ${formData.leadType === "Buy" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-400 hover:text-slate-600"}`}
//             >
//               <Users size={14} /> Buy Lead
//               <span className="hidden sm:inline font-medium text-[10px] opacity-60">— wants to buy</span>
//             </button>
//             <button
//               type="button"
//               onClick={() => set("leadType", "Sell")}
//               className={`h-11 rounded-xl text-[12.5px] font-bold transition-all flex items-center justify-center gap-2
//                 ${formData.leadType === "Sell" ? "bg-white text-emerald-600 shadow-sm" : "text-slate-400 hover:text-slate-600"}`}
//             >
//               <Tag size={14} /> Sell Lead
//               <span className="hidden sm:inline font-medium text-[10px] opacity-60">— wants to sell</span>
//             </button>
//           </div>
//         </div>

//         <div className="flex-1 overflow-y-auto px-6 py-5" style={{ scrollbarWidth: "thin" }}>
//           <div className="grid md:grid-cols-2 gap-5">
//             <div className="space-y-4">
//               {/* Customer details */}
//               <SectionCard icon={User} title="Customer Details" tone="slate">
//                 <div className="grid grid-cols-2 gap-3">
//                   <Field label="Name" required icon={User}>
//                     <Inp placeholder="Customer name" value={formData.name} onChange={e => set("name", e.target.value)} />
//                   </Field>
//                   <Field label="Phone" required icon={Phone}>
//                     <Inp placeholder="9XXXXXXXXX" value={formData.phone} onChange={e => set("phone", e.target.value)} />
//                   </Field>
//                 </div>
//                 <div className="grid grid-cols-2 gap-3">
//                   <Field label="Email" icon={Mail}>
//                     <Inp type="email" placeholder="email@example.com" value={formData.email} onChange={e => set("email", e.target.value)} />
//                   </Field>
//                   <Field label="City" icon={MapPin}>
//                     <Inp placeholder="City name" value={formData.cityName} onChange={e => set("cityName", e.target.value)} />
//                   </Field>
//                 </div>
//               </SectionCard>

//               {/* Vehicle details — Sell */}
//               {isSell && (
//                 <SectionCard icon={Car} title="Vehicle Details (Sell Lead)" tone="emerald">
//                   <div className="grid grid-cols-2 gap-3">
//                     <Field label="Car Brand" required icon={Car}>
//                       <Inp placeholder="e.g. Kia, Honda, Maruti" value={formData.interestedBrand} onChange={e => set("interestedBrand", e.target.value)} />
//                     </Field>
//                     <Field label="Car Model" required icon={Tag}>
//                       <Inp placeholder="e.g. Seltos, City, Swift" value={formData.interestedModel} onChange={e => set("interestedModel", e.target.value)} />
//                     </Field>
//                   </div>

//                   <div className="grid grid-cols-3 gap-2">
//                     <Field label="Year" icon={Calendar}>
//                       <Inp type="number" placeholder="2021" value={formData.year} onChange={e => set("year", e.target.value)} />
//                     </Field>
//                     <Field label="KM Driven" icon={Gauge}>
//                       <Inp type="number" placeholder="25000" value={formData.kmDriven} onChange={e => set("kmDriven", e.target.value)} />
//                     </Field>
//                     <Field label="Expected Price (₹)" icon={IndianRupee}>
//                       <Inp type="number" placeholder="1100000" value={formData.expectedPrice} onChange={e => set("expectedPrice", e.target.value)} />
//                     </Field>
//                   </div>

//                   {/* Inspection report — only manual PDF upload */}
//                   <div className="pt-3 border-t border-emerald-100/80">
//                     <Label required icon={FileText}>Upload Inspection Report PDF</Label>
//                     <label
//                       htmlFor="inspection-pdf-up"
//                       className="flex items-center gap-2.5 w-full rounded-xl border-2 border-dashed border-emerald-300 bg-white px-3.5 py-3 cursor-pointer hover:bg-emerald-50/50 transition mt-2"
//                     >
//                       <div className="h-8 w-8 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
//                         <UploadCloud size={14} className="text-emerald-600" />
//                       </div>
//                       <div className="min-w-0">
//                         <p className="text-[11px] font-bold text-emerald-700 truncate">
//                           {formData.inspectionPdf instanceof File ? formData.inspectionPdf.name : "Click to upload PDF"}
//                         </p>
//                         <p className="text-[10px] text-slate-400">PDF format only</p>
//                       </div>
//                       <input
//                         id="inspection-pdf-up"
//                         type="file"
//                         accept="application/pdf"
//                         className="hidden"
//                         onChange={e => set("inspectionPdf", e.target.files?.[0] || null)}
//                       />
//                     </label>
//                   </div>
//                 </SectionCard>
//               )}

//               {/* Buyer requirements — Buy */}
//               {!isSell && (
//                 <SectionCard icon={IndianRupee} title="Buyer Requirements" tone="indigo">
//                   <div className="grid grid-cols-2 gap-3">
//                     <Field label="Budget Min (L)" icon={IndianRupee}><Inp type="number" value={formData.budgetMin} onChange={e => set("budgetMin", e.target.value)} /></Field>
//                     <Field label="Budget Max (L)" icon={IndianRupee}><Inp type="number" value={formData.budgetMax} onChange={e => set("budgetMax", e.target.value)} /></Field>
//                   </div>
//                   <div className="grid grid-cols-2 gap-3">
//                     <Field label="Brand Interested" icon={Car}><Inp placeholder="Maruti, Hyundai..." value={formData.interestedBrand} onChange={e => set("interestedBrand", e.target.value)} /></Field>
//                     <Field label="Model Interested" icon={Tag}><Inp placeholder="Swift, Creta..." value={formData.interestedModel} onChange={e => set("interestedModel", e.target.value)} /></Field>
//                   </div>
//                 </SectionCard>
//               )}

//               {/* Fuel + unlock price */}
//               <SectionCard icon={Fuel} title="Fuel & Pricing" tone="slate">
//                 <div className="grid grid-cols-2 gap-3">
//                   <Field label="Fuel Type" icon={Fuel}>
//                     <Sel value={formData.fuelType} onChange={e => set("fuelType", e.target.value)}>
//                       {FUEL_OPTS.map(f => <option key={f} value={f}>{f}</option>)}
//                     </Sel>
//                   </Field>
//                   <Field label="Lead Unlock Price (₹)" required icon={IndianRupee}>
//                     <Inp type="number" placeholder="500" value={formData.price} onChange={e => set("price", e.target.value)} />
//                   </Field>
//                 </div>
//               </SectionCard>
//             </div>

//             {/* Right column — franchise picker */}
//             <div>
//               <SectionCard icon={Building2} title="Assign Franchises" tone="slate">
//                 <div className="flex items-center justify-between -mt-1">
//                   {formData.franchiseIds.length > 0 ? (
//                     <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-600">
//                       {formData.franchiseIds.length} selected
//                     </span>
//                   ) : (
//                     <span className="text-[10px] font-medium text-slate-400">Choose at least one</span>
//                   )}
//                 </div>
//                 <FranchisePicker
//                   franchises={franchises}
//                   selected={formData.franchiseIds}
//                   onToggle={toggleF}
//                 />
//                 {formData.franchiseIds.length === 0 && (
//                   <p className="text-[11px] text-amber-500 flex items-center gap-1 font-medium">
//                     <AlertCircle size={11} /> Select at least one franchise
//                   </p>
//                 )}
//               </SectionCard>
//             </div>
//           </div>
//         </div>

//         <div className="px-6 py-4 border-t border-slate-100 shrink-0 flex gap-3 bg-white">
//           <button onClick={onClose}
//             className="flex-1 h-12 rounded-xl border border-slate-200 text-[13px] font-bold text-slate-600 hover:bg-slate-50 transition">
//             Cancel
//           </button>
//           <button onClick={onSubmit} disabled={loading}
//             className={`flex-[2] h-12 rounded-xl text-white text-[13px] font-bold transition disabled:opacity-60 flex items-center justify-center gap-2 shadow-lg
//               ${isSell ? "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200" : "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200"}`}>
//             {loading ? <Loader2 size={16} className="animate-spin" /> : <Check size={15} />}
//             {isEdit ? "Save Changes" : "Create & Assign Lead"}
//           </button>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// };

// // ─── Excel Import Modal ────────────────────────────────────────
// const ExcelModal = ({
//   open, onClose, onSubmit, franchises, selected, onToggle, file, setFile, loading,
// }: {
//   open: boolean; onClose: () => void; onSubmit: () => void;
//   franchises: any[]; selected: string[]; onToggle: (id: string) => void;
//   file: File | null; setFile: (f: File | null) => void; loading: boolean;
// }) => (
//   <Dialog open={open} onOpenChange={onClose}>
//     <DialogContent className="max-w-md rounded-2xl p-0 border-0">
//       <div className="h-1 bg-gradient-to-r from-emerald-400 to-teal-400" />
//       <div className="p-6">
//         <DialogHeader>
//           <DialogTitle className="font-black text-slate-900 text-lg">Bulk Import Leads</DialogTitle>
//           <p className="text-[12px] text-slate-400 mt-0.5">Upload Excel and assign to franchises</p>
//         </DialogHeader>

//         <div className="mt-5 space-y-5">
//           <div>
//             <Label required>Assign to Franchises</Label>
//             <FranchisePicker franchises={franchises} selected={selected} onToggle={onToggle} />
//           </div>

//           <div>
//             <Label required>Excel File (.xlsx)</Label>
//             <label htmlFor="excel-up"
//               className={`flex flex-col items-center justify-center gap-2 h-32 rounded-2xl border-2 border-dashed cursor-pointer transition-all
//                 ${file ? "border-emerald-300 bg-emerald-50" : "border-slate-200 bg-slate-50 hover:border-indigo-300 hover:bg-indigo-50/30"}`}>
//               <input id="excel-up" type="file" className="hidden" accept=".xlsx,.xls"
//                 onChange={e => setFile(e.target.files?.[0] ?? null)} />
//               {file ? (
//                 <>
//                   <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100">
//                     <Check size={18} className="text-emerald-600" />
//                   </div>
//                   <p className="text-[12px] font-bold text-emerald-700 text-center px-4 truncate max-w-full">{file.name}</p>
//                   <p className="text-[10px] text-emerald-500 font-medium">Click to change file</p>
//                 </>
//               ) : (
//                 <>
//                   <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
//                     <UploadCloud size={18} className="text-slate-400" />
//                   </div>
//                   <p className="text-[12px] font-bold text-slate-500">Click to upload Excel</p>
//                   <p className="text-[10px] text-slate-400">.xlsx or .xls format</p>
//                 </>
//               )}
//             </label>
//           </div>
//         </div>

//         <div className="mt-6 flex gap-3">
//           <button onClick={onClose}
//             className="flex-1 h-11 rounded-xl border border-slate-200 text-[13px] font-bold text-slate-600 hover:bg-slate-50 transition">
//             Cancel
//           </button>
//           <button onClick={onSubmit} disabled={loading || !file || selected.length === 0}
//             className="flex-[2] h-11 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[13px] font-bold transition disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg shadow-emerald-200">
//             {loading ? <Loader2 size={15} className="animate-spin" /> : <UploadCloud size={15} />}
//             Start Import
//           </button>
//         </div>
//       </div>
//     </DialogContent>
//   </Dialog>
// );

// // ─── Filter Bar ─────────────────────────────────────────────────
// const FilterBar = ({
//   search, setSearch, filterLeadType, setFilterLeadType, filterFuel, setFilterFuel,
//   filterCity, setFilterCity, filterSlot, setFilterSlot, sortBy, setSortBy,
//   cities, hasFilters, resetFilters, resultCount,
// }: {
//   search: string; setSearch: (v: string) => void;
//   filterLeadType: string; setFilterLeadType: (v: string) => void;
//   filterFuel: string; setFilterFuel: (v: string) => void;
//   filterCity: string; setFilterCity: (v: string) => void;
//   filterSlot: string; setFilterSlot: (v: string) => void;
//   sortBy: string; setSortBy: (v: string) => void;
//   cities: string[]; hasFilters: boolean; resetFilters: () => void; resultCount: number;
// }) => (
//   <motion.div {...rise(0.5)} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 space-y-3">
//     <div className="flex items-center gap-2">
//       <div className="flex items-center gap-2 flex-1 min-w-[220px] px-3.5 h-11 rounded-xl border border-slate-200 bg-slate-50">
//         <Search size={15} className="text-slate-400 shrink-0" />
//         <input
//           value={search}
//           onChange={e => setSearch(e.target.value)}
//           placeholder="Search by name, phone, city, brand, model..."
//           className="w-full bg-transparent outline-none text-[13px] font-medium text-slate-700 placeholder:text-slate-400"
//         />
//         {search && (
//           <button onClick={() => setSearch("")} className="text-slate-400 hover:text-slate-600 shrink-0">
//             <X size={14} />
//           </button>
//         )}
//       </div>
//       <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-bold text-slate-400 px-3 shrink-0">
//         <SlidersHorizontal size={13} />
//         {resultCount} result{resultCount !== 1 ? "s" : ""}
//       </div>
//     </div>

//     <div className="flex flex-wrap items-center gap-2.5">
//       <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 shrink-0">
//         <Filter size={12} /> Filters:
//       </div>

//       <Sel value={filterLeadType} onChange={e => setFilterLeadType(e.target.value)} className="!w-auto min-w-[120px]">
//         <option value="all">All Lead Types</option>
//         <option value="Buy">Buy Leads</option>
//         <option value="Sell">Sell Leads</option>
//       </Sel>

//       <Sel value={filterFuel} onChange={e => setFilterFuel(e.target.value)} className="!w-auto min-w-[120px]">
//         <option value="all">All Fuel Types</option>
//         {FUEL_OPTS.map(f => <option key={f} value={f}>{f}</option>)}
//       </Sel>

//       <Sel value={filterCity} onChange={e => setFilterCity(e.target.value)} className="!w-auto min-w-[120px]">
//         <option value="all">All Cities</option>
//         {cities.map(c => <option key={c} value={c}>{c}</option>)}
//       </Sel>

//       <Sel value={filterSlot} onChange={e => setFilterSlot(e.target.value)} className="!w-auto min-w-[130px]">
//         <option value="all">All Slot Status</option>
//         <option value="available">Slots Available</option>
//         <option value="full">Full</option>
//       </Sel>

//       <div className="flex items-center gap-1.5 ml-auto">
//         <ArrowUpDown size={12} className="text-slate-400" />
//         <Sel value={sortBy} onChange={e => setSortBy(e.target.value)} className="!w-auto min-w-[130px]">
//           <option value="newest">Newest First</option>
//           <option value="oldest">Oldest First</option>
//           <option value="priceDesc">Price: High to Low</option>
//           <option value="priceAsc">Price: Low to High</option>
//         </Sel>
//       </div>

//       {hasFilters && (
//         <button onClick={resetFilters}
//           className="flex items-center gap-1.5 h-[38px] px-3 rounded-xl border border-slate-200 text-[11px] font-bold text-slate-500 hover:bg-slate-50 transition shrink-0">
//           <RefreshCw size={12} /> Reset
//         </button>
//       )}
//     </div>
//   </motion.div>
// );

// // ─── Leads Table ────────────────────────────────────────────────
// const LeadsTable = ({
//   leads, onEdit, onDelete, onView,
// }: { leads: any[]; onEdit: (l: any) => void; onDelete: (id: string) => void; onView: (l: any) => void }) => (
//   <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
//     <div className="overflow-x-auto" style={{ scrollbarWidth: "thin" }}>
//       <table className="w-full text-left border-collapse min-w-[900px]">
//         <thead>
//           <tr className="bg-slate-50/80 border-b border-slate-100">
//             <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Customer</th>
//             <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Type</th>
//             <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Car</th>
//             <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Budget / Price</th>
//             <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">City</th>
//             <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Fuel</th>
//             <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Franchises</th>
//             <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Slots</th>
//             <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 text-right">Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {leads.map((lead, i) => {
//             const used = lead.purchasedBy?.length || 0;
//             const max = lead.maxPurchasers || 1;
//             const full = used >= max;
//             const isSell = lead.leadType === "Sell";
//             return (
//               <motion.tr key={lead._id} {...rise(i % 12 * 0.4)}
//                 className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60 transition-colors">
//                 <td className="px-4 py-3.5 align-top">
//                   <div className="flex items-center gap-2 flex-wrap mb-1">
//                     <span className="font-bold text-slate-800 text-[13px]">{lead.name}</span>
//                     {full && (
//                       <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-100">FULL</span>
//                     )}
//                   </div>
//                   <div className="flex flex-col gap-0.5 text-[11px] text-slate-400 font-medium">
//                     {lead.phone && <span className="flex items-center gap-1"><Phone size={10} />{lead.phone}</span>}
//                     {lead.email && <span className="flex items-center gap-1 truncate max-w-[160px]"><Mail size={10} />{lead.email}</span>}
//                   </div>
//                 </td>
//                 <td className="px-4 py-3.5 align-top">
//                   <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${isSell ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-indigo-50 text-indigo-600 border-indigo-100"}`}>
//                     {lead.leadType || "Buy"}
//                   </span>
//                 </td>
//                 <td className="px-4 py-3.5 align-top">
//                   <span className="flex items-center gap-1.5 text-[12px] font-semibold text-slate-700">
//                     <Car size={12} className="text-slate-400 shrink-0" />
//                     {(lead.interestedBrand || lead.carDetails?.brand || "—")} {lead.interestedModel || lead.carDetails?.model || ""}
//                   </span>
//                 </td>
//                 <td className="px-4 py-3.5 align-top">
//                   <span className="flex items-center gap-1 text-[12px] font-bold text-slate-700">
//                     <IndianRupee size={11} className="text-slate-400" />
//                     {isSell ? `${lead.budgetMin || lead.price || 0}` : fmtBudget(lead.budgetMin, lead.budgetMax).replace("₹", "")}
//                   </span>
//                   {lead.price > 0 && (
//                     <span className="text-[10px] text-indigo-500 font-bold">Unlock ₹{Number(lead.price).toLocaleString("en-IN")}</span>
//                   )}
//                 </td>
//                 <td className="px-4 py-3.5 align-top">
//                   {lead.city ? (
//                     <span className="flex items-center gap-1 text-[12px] font-semibold text-slate-700">
//                       <MapPin size={11} className="text-rose-400" />{lead.city}
//                     </span>
//                   ) : <span className="text-slate-300 text-[12px]">—</span>}
//                 </td>
//                 <td className="px-4 py-3.5 align-top">
//                   {lead.fuelType ? (
//                     <span className="flex items-center gap-1 text-[12px] font-semibold text-slate-700">
//                       <Fuel size={11} className="text-slate-400" />{lead.fuelType}
//                     </span>
//                   ) : <span className="text-slate-300 text-[12px]">—</span>}
//                 </td>
//                 <td className="px-4 py-3.5 align-top">
//                   <div className="flex flex-wrap gap-1 max-w-[160px]">
//                     {lead.assignedFranchises?.length > 0 ? (
//                       lead.assignedFranchises.slice(0, 2).map((f: any, idx: number) => (
//                         <span key={idx} className="inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 rounded-lg bg-violet-50 text-violet-700 border border-violet-100">
//                           <Building2 size={8} />{f.franchiseName}
//                         </span>
//                       ))
//                     ) : <span className="text-slate-300 text-[12px]">—</span>}
//                     {lead.assignedFranchises?.length > 2 && (
//                       <span className="text-[9px] font-bold text-slate-400">+{lead.assignedFranchises.length - 2}</span>
//                     )}
//                   </div>
//                 </td>
//                 <td className="px-4 py-3.5 align-top">
//                   <SlotBar used={used} max={max} />
//                 </td>
//                 <td className="px-4 py-3.5 align-top">
//                   <div className="flex items-center justify-end gap-1.5">
//                     <button onClick={() => onView(lead)}
//                       className="h-8 w-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition">
//                       <Eye size={13} />
//                     </button>
//                     <button onClick={() => onEdit(lead)}
//                       className="h-8 w-8 rounded-xl bg-indigo-50 hover:bg-indigo-100 flex items-center justify-center text-indigo-600 transition">
//                       <Edit3 size={13} />
//                     </button>
//                     <button onClick={() => onDelete(lead._id)}
//                       className="h-8 w-8 rounded-xl bg-rose-50 hover:bg-rose-100 flex items-center justify-center text-rose-500 transition">
//                       <Trash2 size={13} />
//                     </button>
//                   </div>
//                 </td>
//               </motion.tr>
//             );
//           })}
//         </tbody>
//       </table>
//     </div>

//     {leads.length === 0 && (
//       <div className="py-16 text-center">
//         <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 mb-3">
//           <Search size={18} className="text-slate-300" />
//         </div>
//         <p className="text-[13px] font-bold text-slate-400">No leads match your filters</p>
//       </div>
//     )}
//   </div>
// );

// // ─── Pagination ──────────────────────────────────────────────────
// const Pagination = ({
//   page, totalPages, setPage,
// }: { page: number; totalPages: number; setPage: (p: number) => void }) => {
//   if (totalPages <= 1) return null;
//   return (
//     <div className="flex items-center justify-center gap-2 pt-2">
//       <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1}
//         className="h-9 w-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-500 disabled:opacity-40 hover:bg-slate-50 transition">
//         <ChevronLeft size={15} />
//       </button>
//       <span className="text-[12px] font-bold text-slate-500 px-3">
//         Page {page} of {totalPages}
//       </span>
//       <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages}
//         className="h-9 w-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-500 disabled:opacity-40 hover:bg-slate-50 transition">
//         <ChevronRight size={15} />
//       </button>
//     </div>
//   );
// };

// // ════════════════════════════════════════════════════════════
// //  MAIN COMPONENT
// // ════════════════════════════════════════════════════════════
// const LeadDistribution = () => {
//   const { toast } = useToast();

//   // ── State ─────────────────────────────────────────────────
//   const [leads, setLeads]           = useState<any[]>([]);
//   const [franchises, setFranchises] = useState<any[]>([]);
//   const [loading, setLoading]       = useState(true);
//   const [submitting, setSubmitting] = useState(false);

//   // Modals
//   const [modalCreate, setModalCreate] = useState(false);
//   const [modalEdit, setModalEdit]     = useState(false);
//   const [modalExcel, setModalExcel]   = useState(false);
//   const [viewLead, setViewLead]       = useState<any>(null);
//   const [editId, setEditId]           = useState<string | null>(null);

//   // Form
//   const [formData, setFormData] = useState<typeof INITIAL_FORM>(INITIAL_FORM);

//   // Excel
//   const [excelFile, setExcelFile]     = useState<File | null>(null);
//   const [excelFIds, setExcelFIds]     = useState<string[]>([]);

//   // Filters
//   const [search, setSearch]                 = useState("");
//   const [filterLeadType, setFilterLeadType] = useState("all");
//   const [filterFuel, setFilterFuel]         = useState("all");
//   const [filterCity, setFilterCity]         = useState("all");
//   const [filterSlot, setFilterSlot]         = useState("all");
//   const [sortBy, setSortBy]                 = useState("newest");
//   const [page, setPage]                     = useState(1);
//   const PER_PAGE = 12;

//   useEffect(() => { fetchData(); fetchFranchises(); }, []);

//   const fetchData = async () => {
//     setLoading(true);
//     try {
//       const res = await getAllLeads();
//       setLeads(res.data || []);
//     } catch { toast({ title: "Fetch failed", variant: "destructive" }); }
//     finally { setLoading(false); }
//   };

//   const fetchFranchises = async () => {
//     try { const res = await getFranchiseNames(); setFranchises(res.data || []); }
//     catch { console.error("Franchise list error"); }
//   };

//   // 🔥 unique cities for the city filter dropdown
//   const cities = useMemo(() => {
//     const set = new Set<string>();
//     leads.forEach(l => { if (l.city) set.add(l.city); });
//     return Array.from(set).sort();
//   }, [leads]);

//   const filtered = useMemo(() => {
//     let r = [...leads];

//     if (search.trim()) {
//       const q = search.toLowerCase();
//       r = r.filter(l =>
//         l.name?.toLowerCase().includes(q) ||
//         l.phone?.includes(q) ||
//         l.city?.toLowerCase().includes(q) ||
//         l.interestedBrand?.toLowerCase().includes(q) ||
//         l.interestedModel?.toLowerCase().includes(q) ||
//         l.title?.toLowerCase().includes(q)
//       );
//     }
//     if (filterLeadType !== "all") r = r.filter(l => (l.leadType || "Buy") === filterLeadType);
//     if (filterFuel !== "all") r = r.filter(l => l.fuelType === filterFuel);
//     if (filterCity !== "all") r = r.filter(l => l.city === filterCity);
//     if (filterSlot === "available") r = r.filter(l => (l.purchasedBy?.length || 0) < (l.maxPurchasers || 1));
//     if (filterSlot === "full")      r = r.filter(l => (l.purchasedBy?.length || 0) >= (l.maxPurchasers || 1));

//     r.sort((a, b) => {
//       if (sortBy === "newest")   return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
//       if (sortBy === "oldest")   return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
//       if (sortBy === "priceAsc") return (a.price || 0) - (b.price || 0);
//       return (b.price || 0) - (a.price || 0);
//     });
//     return r;
//   }, [leads, search, filterLeadType, filterFuel, filterCity, filterSlot, sortBy]);

//   // reset to page 1 whenever filters change
//   useEffect(() => { setPage(1); }, [search, filterLeadType, filterFuel, filterCity, filterSlot, sortBy]);

//   const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
//   const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

//   const hasFilters = !!search || filterLeadType !== "all" || filterFuel !== "all" || filterCity !== "all" || filterSlot !== "all" || sortBy !== "newest";

//   const resetFilters = () => {
//     setSearch(""); setFilterLeadType("all"); setFilterFuel("all"); setFilterCity("all");
//     setFilterSlot("all"); setSortBy("newest"); setPage(1);
//   };

//   const handleCreate = async () => {
//     if (!formData.name || !formData.phone || formData.franchiseIds.length === 0)
//       return toast({ title: "Missing Info", description: "Name, Phone, and at least 1 Franchise required.", variant: "destructive" });
//     setSubmitting(true);
//     try {
//       const fd = new FormData();
//       fd.append("title", formData.title || `${formData.name} Lead`);
//       fd.append("name", formData.name);
//       fd.append("phone", formData.phone);
//       fd.append("email", formData.email);
//       fd.append("cityName", formData.cityName);
//       fd.append("price", String(formData.price));
//       fd.append("maxPurchasers", String(formData.maxPurchasers));
//       fd.append("leadType", formData.leadType);
//       fd.append("franchiseIds", JSON.stringify(formData.franchiseIds));
//       fd.append("fuelType", formData.fuelType);
//       fd.append("requirements", formData.requirements);

//       fd.append("interestedBrand", formData.interestedBrand);
//       fd.append("interestedModel", formData.interestedModel);

//       if (formData.leadType === "Sell") {
//         fd.append("budgetMin", String(formData.expectedPrice));
//         fd.append("carDetails", JSON.stringify({
//           brand: formData.interestedBrand,
//           model: formData.interestedModel,
//           year: formData.year,
//           kmDriven: formData.kmDriven,
//           fuelType: formData.fuelType
//         }));

//         if (formData.inspectionPdf instanceof File) {
//           fd.append("inspectionPdf", formData.inspectionPdf);
//         } else if (typeof formData.inspectionPdf === "string" && formData.inspectionPdf) {
//           fd.append("inspectionPdfUrl", formData.inspectionPdf);
//         }
//       } else {
//         fd.append("budgetMin", String(formData.budgetMin));
//         fd.append("budgetMax", String(formData.budgetMax));
//       }

//       await createManualLead(fd);
//       toast({ title: "Lead Created ✓", description: "Assigned to selected franchises." });
//       setModalCreate(false); setFormData(INITIAL_FORM); fetchData();
//     } catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); }
//     finally { setSubmitting(false); }
//   };

//   const handleEdit = (lead: any) => {
//     setEditId(lead._id);
//     setFormData({
//       title: lead.title || "", name: lead.name || "", phone: lead.phone || "",
//       email: lead.email || "", franchiseIds: lead.assignedFranchises?.map((f: any) => f._id || f) || [],
//       cityName: lead.city || "", budgetMin: lead.budgetMin || 0, budgetMax: lead.budgetMax || 0,
//       interestedBrand: lead.interestedBrand || "", interestedModel: lead.interestedModel || "",
//       fuelType: lead.fuelType || "Petrol", requirements: lead.requirements || "",
//       price: lead.price || 0, maxPurchasers: lead.maxPurchasers || 2,
//       leadType: lead.leadType || "Buy", expectedPrice: lead.budgetMin || 0, year: 2021, kmDriven: 25000, inspectionPdf: null,
//     });
//     setModalEdit(true);
//   };

//   const handleUpdate = async () => {
//     if (!editId) return;
//     setSubmitting(true);
//     try {
//       await updateLead(editId, formData);
//       toast({ title: "Updated ✓" });
//       setModalEdit(false); fetchData();
//     } catch { toast({ title: "Update failed", variant: "destructive" }); }
//     finally { setSubmitting(false); }
//   };

//   const handleDelete = async (id: string) => {
//     if (!confirm("Delete this lead permanently?")) return;
//     try { await deleteLead(id); toast({ title: "Deleted" }); fetchData(); }
//     catch { toast({ title: "Delete failed", variant: "destructive" }); }
//   };

//   const handleExcel = async () => {
//     if (!excelFile || excelFIds.length === 0)
//       return toast({ title: "Missing", description: "Select file and franchises.", variant: "destructive" });
//     const fd = new FormData();
//     fd.append("file", excelFile);
//     fd.append("franchiseIds", JSON.stringify(excelFIds));
//     setSubmitting(true);
//     try {
//       await importLeadsExcel(fd);
//       toast({ title: "Import Successful ✓" });
//       setModalExcel(false); setExcelFile(null); setExcelFIds([]); fetchData();
//     } catch (e: any) { toast({ title: "Import failed", description: e.message, variant: "destructive" }); }
//     finally { setSubmitting(false); }
//   };

//   return (
//     <div className="min-h-screen bg-[#f5f6fa] p-6 space-y-6">
//       <motion.div {...rise(0)} className="flex flex-wrap items-start justify-between gap-4">
//         <div>
//           <h1 className="text-2xl md:text-3xl font-bold text-foreground">Lead Distribution</h1>
//           <p className="text-[13px] text-slate-400 font-medium mt-1">Manage and assign leads to franchises</p>
//         </div>
//         <div className="flex gap-2.5">
//           <button onClick={() => { setExcelFile(null); setExcelFIds([]); setModalExcel(true); }} className="flex items-center gap-2 h-11 px-4 rounded-xl border bg-white font-bold text-xs"><FileUp size={15}/> Bulk Import</button>
//           <button onClick={() => { setFormData(INITIAL_FORM); setModalCreate(true); }} className="flex items-center gap-2 h-11 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg"><Plus size={15}/> Create Lead</button>
//         </div>
//       </motion.div>

//       <FilterBar
//         search={search} setSearch={setSearch}
//         filterLeadType={filterLeadType} setFilterLeadType={setFilterLeadType}
//         filterFuel={filterFuel} setFilterFuel={setFilterFuel}
//         filterCity={filterCity} setFilterCity={setFilterCity}
//         filterSlot={filterSlot} setFilterSlot={setFilterSlot}
//         sortBy={sortBy} setSortBy={setSortBy}
//         cities={cities} hasFilters={hasFilters} resetFilters={resetFilters}
//         resultCount={filtered.length}
//       />

//       {loading ? (
//         <div className="flex items-center justify-center py-24">
//           <Loader2 size={22} className="animate-spin text-indigo-500" />
//         </div>
//       ) : (
//         <>
//           <LeadsTable
//             leads={paged}
//             onEdit={handleEdit}
//             onDelete={handleDelete}
//             onView={setViewLead}
//           />
//           <Pagination page={page} totalPages={totalPages} setPage={setPage} />
//         </>
//       )}

//       {viewLead && <ViewModal lead={viewLead} onClose={() => setViewLead(null)} />}
//       <LeadFormModal open={modalCreate} onClose={() => setModalCreate(false)} onSubmit={handleCreate} franchises={franchises} formData={formData} setFormData={setFormData} isEdit={false} loading={submitting} />
//        <LeadFormModal open={modalEdit} onClose={() => setModalEdit(false)} onSubmit={handleUpdate} franchises={franchises} formData={formData} setFormData={setFormData} isEdit={true} loading={submitting} />
//     </div>
//   );
// };

// export default LeadDistribution;


import React, { useState, useEffect, useMemo } from "react";
import {
  FileUp, Plus, Trash2, Search, RefreshCw, Edit3, MapPin,
  Users, X, Check, ChevronDown, Filter, SlidersHorizontal,
  Building2, Phone, Mail, Car, Tag, IndianRupee, Fuel,
  UploadCloud, AlertCircle, Loader2, ChevronLeft, ChevronRight,
  ArrowUpDown, Eye, FileText, User, Calendar, Gauge,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

// API Services
import {
  getAllLeads, createManualLead, importLeadsExcel,
  deleteLead, updateLead, getFranchiseNames,
} from "../../services/adminService.js";

// ─── Design tokens ─────────────────────────────────────────────
const FUEL_OPTS = ["Petrol", "Diesel", "CNG", "Electric", "Hybrid"];
const EASE = [0.16, 1, 0.3, 1] as const;
const rise = (i = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay: i * 0.06, ease: EASE },
});

// ─── Helpers ───────────────────────────────────────────────────
const fmtBudget = (min: number, max: number) =>
  `₹${min}L – ₹${max}L`;

const INITIAL_FORM = {
  title: "", name: "", phone: "", email: "",
  franchiseIds: [] as string[],
  cityName: "", budgetMin: 2, budgetMax: 10,
  interestedBrand: "", interestedModel: "",
  fuelType: "Petrol", requirements: "", price: 0, maxPurchasers: 2,
  leadType: "Buy",              // 🔥 Lead Type (Buy / Sell)
  expectedPrice: 0,             // 🔥 Car Expected Price
  year: 2021,                   // 🔥 Manufacturing Year
  kmDriven: 25000,              // 🔥 KM Driven
  inspectionPdf: null as any,   // 🔥 PDF File or Report URL
};

// ─── Small atoms ───────────────────────────────────────────────
// ─── Small atoms (upgraded — icon-labelled fields) ──────────────
const Label = ({ children, required, icon: Icon }: { children: React.ReactNode; required?: boolean; icon?: any }) => (
  <p className="flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
    {Icon && <Icon size={12} className="text-slate-400 shrink-0" />}
    {children}{required && <span className="text-rose-400 ml-0.5">*</span>}
  </p>
);

const Field = ({
  label, required, icon, children,
}: { label: string; required?: boolean; icon?: any; children: React.ReactNode }) => (
  <div>
    <Label required={required} icon={icon}>{label}</Label>
    {children}
  </div>
);

const Inp = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input
    {...props}
    className={`w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 bg-white text-[13.5px] text-slate-900 font-semibold
      placeholder:text-slate-300 placeholder:font-medium outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-400 transition ${props.className ?? ""}`}
  />
);

const Sel = (props: React.SelectHTMLAttributes<HTMLSelectElement>) => (
  <select
    {...props}
    className={`w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 bg-white text-[13.5px] text-slate-900 font-semibold
      outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-400 transition appearance-none cursor-pointer ${props.className ?? ""}`}
  />
);
// ─── Slot progress ─────────────────────────────────────────────
const SlotBar = ({ used, max }: { used: number; max: number }) => {
  const pct = max > 0 ? (used / max) * 100 : 0;
  const color = pct >= 100 ? "bg-rose-500" : pct >= 60 ? "bg-amber-400" : "bg-emerald-400";
  return (
    <div className="min-w-[90px]">
      <div className="flex items-center justify-between mb-1">
        <span className="text-[10px] font-bold text-slate-400">{used}/{max}</span>
        <span className={`text-[10px] font-bold ${pct >= 100 ? "text-rose-500" : "text-slate-400"}`}>
          {pct >= 100 ? "Full" : `${Math.round(pct)}%`}
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: EASE }}
          className={`h-full rounded-full ${color}`}
        />
      </div>
    </div>
  );
};

// ─── Franchise checkbox list ───────────────────────────────────
const FranchisePicker = ({
  franchises, selected, onToggle,
}: { franchises: any[]; selected: string[]; onToggle: (id: string) => void }) => (
  <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1"
    style={{ scrollbarWidth: "thin" }}>
    {franchises.length === 0 && (
      <p className="text-center text-[12px] text-slate-400 py-4">No franchises found</p>
    )}
    {franchises.map(f => {
      const checked = selected.includes(f._id);
      return (
        <button key={f._id} type="button" onClick={() => onToggle(f._id)}
          className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-left transition-all
            ${checked ? "border-indigo-300 bg-indigo-50" : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"}`}>
          <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-lg border-2 transition-all
            ${checked ? "border-indigo-500 bg-indigo-500" : "border-slate-300"}`}>
            {checked && <Check size={11} className="text-white" strokeWidth={3} />}
          </div>
          <div className="min-w-0">
            <p className="text-[12px] font-bold text-slate-800 truncate">{f.franchiseName}</p>
            <p className="text-[10px] text-slate-400 truncate">
              {f.managedCities?.map((c: any) => c.name).join(", ")}
            </p>
          </div>
        </button>
      );
    })}
  </div>
);

// ─── Lead Card (kept as-is, unused in table view but not removed) ──
const LeadCard = ({
  lead, idx, onEdit, onDelete, onView,
}: { lead: any; idx: number; onEdit: () => void; onDelete: () => void; onView: () => void }) => {
  const used = lead.purchasedBy?.length || 0;
  const max = lead.maxPurchasers || 1;
  const full = used >= max;
  const isSell = lead.leadType === "Sell";

  return (
    <motion.div {...rise(idx % 10 * 0.5)}
      className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all duration-200 overflow-hidden">
      <div className={`h-0.5 ${full ? "bg-rose-400" : isSell ? "bg-gradient-to-r from-emerald-400 to-teal-400" : "bg-gradient-to-r from-indigo-400 to-violet-400"}`} />
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <h3 className="font-black text-slate-900 text-[15px] leading-tight truncate">
                {lead.name}
              </h3>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${isSell ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-indigo-50 text-indigo-600 border-indigo-100"}`}>
                {lead.leadType || "Buy"}
              </span>
              {lead.title && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100 shrink-0">
                  {lead.title}
                </span>
              )}
              {full && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-100 shrink-0">
                  FULL
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-3 text-[11px] text-slate-400 font-medium">
              {lead.phone && (
                <span className="flex items-center gap-1"><Phone size={10} />{lead.phone}</span>
              )}
              {lead.email && (
                <span className="flex items-center gap-1 truncate"><Mail size={10} />{lead.email}</span>
              )}
            </div>
          </div>
          <div className="flex gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
            <button onClick={onView}
              className="h-8 w-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition">
              <Eye size={13} />
            </button>
            <button onClick={onEdit}
              className="h-8 w-8 rounded-xl bg-indigo-50 hover:bg-indigo-100 flex items-center justify-center text-indigo-600 transition">
              <Edit3 size={13} />
            </button>
            <button onClick={onDelete}
              className="h-8 w-8 rounded-xl bg-rose-50 hover:bg-rose-100 flex items-center justify-center text-rose-500 transition">
              <Trash2 size={13} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-4">
          <div className="flex items-center gap-1.5 bg-slate-50 rounded-xl px-3 py-2">
            <Car size={11} className="text-slate-400 shrink-0" />
            <span className="text-[11px] font-bold text-slate-700 truncate">
              {lead.interestedBrand || lead.carDetails?.brand} {lead.interestedModel || lead.carDetails?.model}
            </span>
          </div>
          <div className="flex items-center gap-1.5 bg-slate-50 rounded-xl px-3 py-2">
            <IndianRupee size={11} className="text-slate-400 shrink-0" />
            <span className="text-[11px] font-bold text-slate-700">
              {isSell ? `₹${lead.budgetMin || lead.price || 0}` : fmtBudget(lead.budgetMin, lead.budgetMax)}
            </span>
          </div>
          {lead.city && (
            <div className="flex items-center gap-1.5 bg-slate-50 rounded-xl px-3 py-2">
              <MapPin size={11} className="text-rose-400 shrink-0" />
              <span className="text-[11px] font-bold text-slate-700 truncate">{lead.city}</span>
            </div>
          )}
          {lead.fuelType && (
            <div className="flex items-center gap-1.5 bg-slate-50 rounded-xl px-3 py-2">
              <Fuel size={11} className="text-slate-400 shrink-0" />
              <span className="text-[11px] font-bold text-slate-700">{lead.fuelType}</span>
            </div>
          )}
          {isSell && lead.inspectionPdf && (
            <div className="col-span-2">
              <a href={lead.inspectionPdf} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-1.5 bg-blue-50 rounded-xl px-3 py-2 text-blue-600 font-bold text-[11px] border border-blue-100">
                <FileText size={12} /> View Inspection Report PDF
              </a>
            </div>
          )}
        </div>

        {lead.assignedFranchises?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {lead.assignedFranchises.map((f: any, i: number) => (
              <span key={i}
                className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-lg bg-violet-50 text-violet-700 border border-violet-100">
                <Building2 size={9} />
                {f.franchiseName}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-end gap-4">
          <div className="flex-1">
            <SlotBar used={used} max={max} />
          </div>
          {lead.price > 0 && (
            <div className="text-right shrink-0">
              <p className="text-[10px] text-slate-400 font-medium">Price</p>
              <p className="text-[13px] font-black text-indigo-600">₹{Number(lead.price).toLocaleString("en-IN")}</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

// ─── View Modal ────────────────────────────────────────────────
const ViewModal = ({ lead, onClose }: { lead: any; onClose: () => void }) => {
  if (!lead) return null;
  const isSell = lead.leadType === "Sell";
  const used = lead.purchasedBy?.length || 0;
  const max = lead.maxPurchasers || 1;
  const full = used >= max;

  const infoRows = [
    { icon: Phone, label: "Phone", value: lead.phone },
    { icon: Mail, label: "Email", value: lead.email },
    { icon: MapPin, label: "City", value: lead.city },
    { icon: Fuel, label: "Fuel", value: lead.fuelType },
  ].filter(r => r.value);

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-lg rounded-2xl p-0 overflow-hidden border-0 max-h-[88vh] overflow-y-auto"
        style={{ scrollbarWidth: "thin" }}>
        <div className={`h-1.5 ${isSell ? "bg-gradient-to-r from-emerald-400 to-teal-400" : "bg-gradient-to-r from-indigo-400 to-violet-400"}`} />

        {/* Header */}
        <div className="px-6 pt-6 pb-5 border-b border-slate-50">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1.5">
                <DialogTitle className="font-black text-slate-900 text-xl leading-tight">{lead.name}</DialogTitle>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${isSell ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-indigo-50 text-indigo-600 border-indigo-100"}`}>
                  {lead.leadType || "Buy"}
                </span>
                {full && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-100 shrink-0">FULL</span>
                )}
              </div>
              {lead.title && <p className="text-[12px] text-slate-400 font-medium">{lead.title}</p>}
            </div>
          </div>

          {/* Quick contact chips */}
          {infoRows.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3.5">
              {infoRows.map(r => (
                <span key={r.label} className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 bg-slate-50 border border-slate-100 rounded-lg px-2.5 py-1.5">
                  <r.icon size={11} className="text-slate-400" />{r.value}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="px-6 py-5 space-y-5">
          {/* Car + Budget highlight cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-slate-50 border border-slate-100 p-3.5">
              <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                <Car size={11} /> Vehicle
              </p>
              <p className="text-[13px] font-bold text-slate-800">
                {`${lead.interestedBrand || lead.carDetails?.brand || ""} ${lead.interestedModel || lead.carDetails?.model || ""}`.trim() || "—"}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-100 p-3.5">
              <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                <IndianRupee size={11} /> {isSell ? "Expected Price" : "Budget Range"}
              </p>
              <p className="text-[13px] font-bold text-slate-800">
                {isSell ? `₹${lead.budgetMin || lead.price || 0}` : fmtBudget(lead.budgetMin, lead.budgetMax)}
              </p>
            </div>
            {isSell && lead.carDetails?.year && (
              <div className="rounded-xl bg-slate-50 border border-slate-100 p-3.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Year</p>
                <p className="text-[13px] font-bold text-slate-800">{lead.carDetails.year}</p>
              </div>
            )}
            {isSell && lead.carDetails?.kmDriven && (
              <div className="rounded-xl bg-slate-50 border border-slate-100 p-3.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">KM Driven</p>
                <p className="text-[13px] font-bold text-slate-800">{Number(lead.carDetails.kmDriven).toLocaleString("en-IN")} km</p>
              </div>
            )}
          </div>

          {/* Unlock price + slots */}
          <div className="flex items-center gap-4 rounded-xl border border-slate-100 p-4">
            <div className="flex-1">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Lead Unlock Price</p>
              <p className="text-[16px] font-black text-indigo-600">
                {lead.price ? `₹${Number(lead.price).toLocaleString("en-IN")}` : "—"}
              </p>
            </div>
            <div className="w-32">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Slots</p>
              <SlotBar used={used} max={max} />
            </div>
          </div>

          {/* Requirements */}
          {lead.requirements && (
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Requirements</p>
              <p className="text-[13px] text-slate-700 font-medium bg-slate-50 border border-slate-100 rounded-xl p-3.5 leading-relaxed">
                {lead.requirements}
              </p>
            </div>
          )}

          {/* Inspection PDF */}
          {isSell && lead.inspectionPdf && (
            <a href={lead.inspectionPdf} target="_blank" rel="noreferrer"
              className="flex items-center justify-center gap-2 bg-blue-50 hover:bg-blue-100 transition rounded-xl px-4 py-3 text-blue-600 font-bold text-[12px] border border-blue-100">
              <FileText size={14} /> View Inspection Report PDF
            </a>
          )}

          {/* Assigned franchises */}
          {lead.assignedFranchises?.length > 0 && (
            <div>
              <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                <Building2 size={11} /> Assigned Franchises
              </p>
              <div className="flex flex-wrap gap-2">
                {lead.assignedFranchises.map((f: any, i: number) => (
                  <div key={i} className="text-[11px] font-bold px-3 py-1.5 rounded-xl bg-violet-50 text-violet-700 border border-violet-100">
                    {f.franchiseName}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};


// ─── Lead Form Modal ───────────────────────────────────────────
const SectionCard = ({
  icon: Icon, title, tone = "slate", children,
}: { icon: any; title: string; tone?: "slate" | "indigo" | "emerald"; children: React.ReactNode }) => {
  const toneMap = {
    slate:   "bg-slate-50/80 border-slate-100 text-slate-500",
    indigo:  "bg-indigo-50/70 border-indigo-100 text-indigo-600",
    emerald: "bg-emerald-50/70 border-emerald-100 text-emerald-700",
  } as const;
  return (
    <div className={`rounded-2xl border p-4 space-y-3.5 ${toneMap[tone]}`}>
      <div className="flex items-center gap-2">
        <div className="h-7 w-7 rounded-lg bg-white/70 flex items-center justify-center shrink-0 shadow-sm">
          <Icon size={13} />
        </div>
        <p className="text-[11px] font-black uppercase tracking-widest">{title}</p>
      </div>
      {children}
    </div>
  );
};

const LeadFormModal = ({
  open, onClose, onSubmit, franchises, formData, setFormData, isEdit, loading,
}: {
  open: boolean; onClose: () => void; onSubmit: () => void;
  franchises: any[]; formData: typeof INITIAL_FORM;
  setFormData: React.Dispatch<React.SetStateAction<typeof INITIAL_FORM>>;
  isEdit: boolean; loading: boolean;
}) => {
  const set = (k: string, v: any) => setFormData(p => ({ ...p, [k]: v }));
  const toggleF = (id: string) =>
    set("franchiseIds", formData.franchiseIds.includes(id)
      ? formData.franchiseIds.filter(x => x !== id) : [...formData.franchiseIds, id]);

  const isSell = formData.leadType === "Sell";

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[92vh] overflow-hidden rounded-2xl p-0 border-0 flex flex-col">
        <div className={`h-1.5 shrink-0 ${isSell ? "bg-gradient-to-r from-emerald-400 to-teal-400" : "bg-gradient-to-r from-indigo-500 to-violet-500"}`} />
        <div className="px-6 pt-5 pb-4 border-b border-slate-100 shrink-0">
          <DialogHeader>
            <div className="flex items-center gap-3">
              <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${isSell ? "bg-emerald-50 text-emerald-600" : "bg-indigo-50 text-indigo-600"}`}>
                {isSell ? <Tag size={18} /> : <Users size={18} />}
              </div>
              <div>
                <DialogTitle className="font-black text-slate-900 text-xl leading-tight">
                  {isEdit ? "Edit Lead" : "Create New Lead"}
                </DialogTitle>
                <p className="text-[12px] text-slate-400 mt-0.5">
                  {isEdit ? "Update lead information and franchise assignment" : "Fill in the details below and assign to franchise(s)"}
                </p>
              </div>
            </div>
          </DialogHeader>

          <div className="mt-4 grid grid-cols-2 gap-2.5 p-1 bg-slate-100 rounded-2xl">
            <button
              type="button"
              onClick={() => set("leadType", "Buy")}
              className={`h-11 rounded-xl text-[12.5px] font-bold transition-all flex items-center justify-center gap-2
                ${formData.leadType === "Buy" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-400 hover:text-slate-600"}`}
            >
              <Users size={14} /> Buy Lead
              <span className="hidden sm:inline font-medium text-[10px] opacity-60">— wants to buy</span>
            </button>
            <button
              type="button"
              onClick={() => set("leadType", "Sell")}
              className={`h-11 rounded-xl text-[12.5px] font-bold transition-all flex items-center justify-center gap-2
                ${formData.leadType === "Sell" ? "bg-white text-emerald-600 shadow-sm" : "text-slate-400 hover:text-slate-600"}`}
            >
              <Tag size={14} /> Sell Lead
              <span className="hidden sm:inline font-medium text-[10px] opacity-60">— wants to sell</span>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5" style={{ scrollbarWidth: "thin" }}>
          <div className="grid md:grid-cols-2 gap-5">
            <div className="space-y-4">
              {/* Customer details */}
              <SectionCard icon={User} title="Customer Details" tone="slate">
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Name" required icon={User}>
                    <Inp placeholder="Customer name" value={formData.name} onChange={e => set("name", e.target.value)} />
                  </Field>
                  <Field label="Phone" required icon={Phone}>
                    <Inp placeholder="9XXXXXXXXX" value={formData.phone} onChange={e => set("phone", e.target.value)} />
                  </Field>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Email" icon={Mail}>
                    <Inp type="email" placeholder="email@example.com" value={formData.email} onChange={e => set("email", e.target.value)} />
                  </Field>
                  <Field label="City" icon={MapPin}>
                    <Inp placeholder="City name" value={formData.cityName} onChange={e => set("cityName", e.target.value)} />
                  </Field>
                </div>
              </SectionCard>

              {/* Vehicle details — Sell */}
              {isSell && (
                <SectionCard icon={Car} title="Vehicle Details (Sell Lead)" tone="emerald">
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Car Brand" required icon={Car}>
                      <Inp placeholder="e.g. Kia, Honda, Maruti" value={formData.interestedBrand} onChange={e => set("interestedBrand", e.target.value)} />
                    </Field>
                    <Field label="Car Model" required icon={Tag}>
                      <Inp placeholder="e.g. Seltos, City, Swift" value={formData.interestedModel} onChange={e => set("interestedModel", e.target.value)} />
                    </Field>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <Field label="Year" icon={Calendar}>
                      <Inp type="number" placeholder="2021" value={formData.year} onChange={e => set("year", e.target.value)} />
                    </Field>
                    <Field label="KM Driven" icon={Gauge}>
                      <Inp type="number" placeholder="25000" value={formData.kmDriven} onChange={e => set("kmDriven", e.target.value)} />
                    </Field>
                    <Field label="Expected Price (₹)" icon={IndianRupee}>
                      <Inp type="number" placeholder="1100000" value={formData.expectedPrice} onChange={e => set("expectedPrice", e.target.value)} />
                    </Field>
                  </div>

                  {/* Inspection report — only manual PDF upload */}
                  <div className="pt-3 border-t border-emerald-100/80">
                    <Label required icon={FileText}>Upload Inspection Report PDF</Label>
                    <label
                      htmlFor="inspection-pdf-up"
                      className="flex items-center gap-2.5 w-full rounded-xl border-2 border-dashed border-emerald-300 bg-white px-3.5 py-3 cursor-pointer hover:bg-emerald-50/50 transition mt-2"
                    >
                      <div className="h-8 w-8 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                        <UploadCloud size={14} className="text-emerald-600" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-emerald-700 truncate">
                          {formData.inspectionPdf instanceof File ? formData.inspectionPdf.name : "Click to upload PDF"}
                        </p>
                        <p className="text-[10px] text-slate-400">PDF format only</p>
                      </div>
                      <input
                        id="inspection-pdf-up"
                        type="file"
                        accept="application/pdf"
                        className="hidden"
                        onChange={e => set("inspectionPdf", e.target.files?.[0] || null)}
                      />
                    </label>
                  </div>
                </SectionCard>
              )}

              {/* Buyer requirements — Buy */}
              {!isSell && (
                <SectionCard icon={IndianRupee} title="Buyer Requirements" tone="indigo">
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Budget Min (L)" icon={IndianRupee}><Inp type="number" value={formData.budgetMin} onChange={e => set("budgetMin", e.target.value)} /></Field>
                    <Field label="Budget Max (L)" icon={IndianRupee}><Inp type="number" value={formData.budgetMax} onChange={e => set("budgetMax", e.target.value)} /></Field>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Brand Interested" icon={Car}><Inp placeholder="Maruti, Hyundai..." value={formData.interestedBrand} onChange={e => set("interestedBrand", e.target.value)} /></Field>
                    <Field label="Model Interested" icon={Tag}><Inp placeholder="Swift, Creta..." value={formData.interestedModel} onChange={e => set("interestedModel", e.target.value)} /></Field>
                  </div>
                </SectionCard>
              )}

              {/* Fuel + unlock price */}
              <SectionCard icon={Fuel} title="Fuel & Pricing" tone="slate">
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Fuel Type" icon={Fuel}>
                    <Sel value={formData.fuelType} onChange={e => set("fuelType", e.target.value)}>
                      {FUEL_OPTS.map(f => <option key={f} value={f}>{f}</option>)}
                    </Sel>
                  </Field>
                  <Field label="Lead Unlock Price (₹)" required icon={IndianRupee}>
                    <Inp type="number" placeholder="500" value={formData.price} onChange={e => set("price", e.target.value)} />
                  </Field>
                </div>
              </SectionCard>
            </div>

            {/* Right column — franchise picker */}
            <div>
              <SectionCard icon={Building2} title="Assign Franchises" tone="slate">
                <div className="flex items-center justify-between -mt-1">
                  {formData.franchiseIds.length > 0 ? (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-600">
                      {formData.franchiseIds.length} selected
                    </span>
                  ) : (
                    <span className="text-[10px] font-medium text-slate-400">Choose at least one</span>
                  )}
                </div>
                <FranchisePicker
                  franchises={franchises}
                  selected={formData.franchiseIds}
                  onToggle={toggleF}
                />
                {formData.franchiseIds.length === 0 && (
                  <p className="text-[11px] text-amber-500 flex items-center gap-1 font-medium">
                    <AlertCircle size={11} /> Select at least one franchise
                  </p>
                )}
              </SectionCard>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-slate-100 shrink-0 flex gap-3 bg-white">
          <button onClick={onClose}
            className="flex-1 h-12 rounded-xl border border-slate-200 text-[13px] font-bold text-slate-600 hover:bg-slate-50 transition">
            Cancel
          </button>
          <button onClick={onSubmit} disabled={loading}
            className={`flex-[2] h-12 rounded-xl text-white text-[13px] font-bold transition disabled:opacity-60 flex items-center justify-center gap-2 shadow-lg
              ${isSell ? "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200" : "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200"}`}>
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Check size={15} />}
            {isEdit ? "Save Changes" : "Create & Assign Lead"}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// ─── Excel Import Modal ────────────────────────────────────────
const ExcelModal = ({
  open, onClose, onSubmit, franchises, selected, onToggle, file, setFile, loading,
}: {
  open: boolean; onClose: () => void; onSubmit: () => void;
  franchises: any[]; selected: string[]; onToggle: (id: string) => void;
  file: File | null; setFile: (f: File | null) => void; loading: boolean;
}) => (
  <Dialog open={open} onOpenChange={onClose}>
    <DialogContent className="max-w-md rounded-2xl p-0 border-0">
      <div className="h-1 bg-gradient-to-r from-emerald-400 to-teal-400" />
      <div className="p-6">
        <DialogHeader>
          <DialogTitle className="font-black text-slate-900 text-lg">Bulk Import Leads</DialogTitle>
          <p className="text-[12px] text-slate-400 mt-0.5">Upload Excel and assign to franchises</p>
        </DialogHeader>

        <div className="mt-5 space-y-5">
          <div>
            <Label required>Assign to Franchises</Label>
            <FranchisePicker franchises={franchises} selected={selected} onToggle={onToggle} />
          </div>

          <div>
            <Label required>Excel File (.xlsx)</Label>
            <label htmlFor="excel-up"
              className={`flex flex-col items-center justify-center gap-2 h-32 rounded-2xl border-2 border-dashed cursor-pointer transition-all
                ${file ? "border-emerald-300 bg-emerald-50" : "border-slate-200 bg-slate-50 hover:border-indigo-300 hover:bg-indigo-50/30"}`}>
              <input id="excel-up" type="file" className="hidden" accept=".xlsx,.xls"
                onChange={e => setFile(e.target.files?.[0] ?? null)} />
              {file ? (
                <>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100">
                    <Check size={18} className="text-emerald-600" />
                  </div>
                  <p className="text-[12px] font-bold text-emerald-700 text-center px-4 truncate max-w-full">{file.name}</p>
                  <p className="text-[10px] text-emerald-500 font-medium">Click to change file</p>
                </>
              ) : (
                <>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
                    <UploadCloud size={18} className="text-slate-400" />
                  </div>
                  <p className="text-[12px] font-bold text-slate-500">Click to upload Excel</p>
                  <p className="text-[10px] text-slate-400">.xlsx or .xls format</p>
                </>
              )}
            </label>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button onClick={onClose}
            className="flex-1 h-11 rounded-xl border border-slate-200 text-[13px] font-bold text-slate-600 hover:bg-slate-50 transition">
            Cancel
          </button>
          <button onClick={onSubmit} disabled={loading || !file || selected.length === 0}
            className="flex-[2] h-11 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[13px] font-bold transition disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg shadow-emerald-200">
            {loading ? <Loader2 size={15} className="animate-spin" /> : <UploadCloud size={15} />}
            Start Import
          </button>
        </div>
      </div>
    </DialogContent>
  </Dialog>
);

// ─── Filter Bar ─────────────────────────────────────────────────
const FilterBar = ({
  search, setSearch, filterLeadType, setFilterLeadType, filterFuel, setFilterFuel,
  filterCity, setFilterCity, filterSlot, setFilterSlot, sortBy, setSortBy,
  cities, hasFilters, resetFilters, resultCount,
}: {
  search: string; setSearch: (v: string) => void;
  filterLeadType: string; setFilterLeadType: (v: string) => void;
  filterFuel: string; setFilterFuel: (v: string) => void;
  filterCity: string; setFilterCity: (v: string) => void;
  filterSlot: string; setFilterSlot: (v: string) => void;
  sortBy: string; setSortBy: (v: string) => void;
  cities: string[]; hasFilters: boolean; resetFilters: () => void; resultCount: number;
}) => (
  <motion.div {...rise(0.5)} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 space-y-3">
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-2 flex-1 min-w-[220px] px-3.5 h-11 rounded-xl border border-slate-200 bg-slate-50">
        <Search size={15} className="text-slate-400 shrink-0" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by name, phone, city, brand, model..."
          className="w-full bg-transparent outline-none text-[13px] font-medium text-slate-700 placeholder:text-slate-400"
        />
        {search && (
          <button onClick={() => setSearch("")} className="text-slate-400 hover:text-slate-600 shrink-0">
            <X size={14} />
          </button>
        )}
      </div>
      <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-bold text-slate-400 px-3 shrink-0">
        <SlidersHorizontal size={13} />
        {resultCount} result{resultCount !== 1 ? "s" : ""}
      </div>
    </div>

    <div className="flex flex-wrap items-center gap-2.5">
      <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 shrink-0">
        <Filter size={12} /> Filters:
      </div>

      <Sel value={filterLeadType} onChange={e => setFilterLeadType(e.target.value)} className="!w-auto min-w-[120px]">
        <option value="all">All Lead Types</option>
        <option value="Buy">Buy Leads</option>
        <option value="Sell">Sell Leads</option>
      </Sel>

      <Sel value={filterFuel} onChange={e => setFilterFuel(e.target.value)} className="!w-auto min-w-[120px]">
        <option value="all">All Fuel Types</option>
        {FUEL_OPTS.map(f => <option key={f} value={f}>{f}</option>)}
      </Sel>

      <Sel value={filterCity} onChange={e => setFilterCity(e.target.value)} className="!w-auto min-w-[120px]">
        <option value="all">All Cities</option>
        {cities.map(c => <option key={c} value={c}>{c}</option>)}
      </Sel>

      <Sel value={filterSlot} onChange={e => setFilterSlot(e.target.value)} className="!w-auto min-w-[130px]">
        <option value="all">All Slot Status</option>
        <option value="available">Slots Available</option>
        <option value="full">Full</option>
      </Sel>

      <div className="flex items-center gap-1.5 ml-auto">
        <ArrowUpDown size={12} className="text-slate-400" />
        <Sel value={sortBy} onChange={e => setSortBy(e.target.value)} className="!w-auto min-w-[130px]">
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="priceDesc">Price: High to Low</option>
          <option value="priceAsc">Price: Low to High</option>
        </Sel>
      </div>

      {hasFilters && (
        <button onClick={resetFilters}
          className="flex items-center gap-1.5 h-[38px] px-3 rounded-xl border border-slate-200 text-[11px] font-bold text-slate-500 hover:bg-slate-50 transition shrink-0">
          <RefreshCw size={12} /> Reset
        </button>
      )}
    </div>
  </motion.div>
);

// ─── Leads Table ────────────────────────────────────────────────
const LeadsTable = ({
  leads, onEdit, onDelete, onView,
}: { leads: any[]; onEdit: (l: any) => void; onDelete: (id: string) => void; onView: (l: any) => void }) => (
  <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
    <div className="overflow-x-auto" style={{ scrollbarWidth: "thin" }}>
      <table className="w-full text-left border-collapse min-w-[900px]">
        <thead>
          <tr className="bg-slate-50/80 border-b border-slate-100">
            <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Customer</th>
            <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Type</th>
            <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Car</th>
            <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Budget / Price</th>
            <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">City</th>
            <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Fuel</th>
            <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Franchises</th>
            <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Slots</th>
            <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead, i) => {
            const used = lead.purchasedBy?.length || 0;
            const max = lead.maxPurchasers || 1;
            const full = used >= max;
            const isSell = lead.leadType === "Sell";
            return (
              <motion.tr key={lead._id} {...rise(i % 12 * 0.4)}
                className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60 transition-colors">
                <td className="px-4 py-3.5 align-top">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="font-bold text-slate-800 text-[13px]">{lead.name}</span>
                    {full && (
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-100">FULL</span>
                    )}
                  </div>
                  <div className="flex flex-col gap-0.5 text-[11px] text-slate-400 font-medium">
                    {lead.phone && <span className="flex items-center gap-1"><Phone size={10} />{lead.phone}</span>}
                    {lead.email && <span className="flex items-center gap-1 truncate max-w-[160px]"><Mail size={10} />{lead.email}</span>}
                  </div>
                </td>
                <td className="px-4 py-3.5 align-top">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${isSell ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-indigo-50 text-indigo-600 border-indigo-100"}`}>
                    {lead.leadType || "Buy"}
                  </span>
                </td>
                <td className="px-4 py-3.5 align-top">
                  <span className="flex items-center gap-1.5 text-[12px] font-semibold text-slate-700">
                    <Car size={12} className="text-slate-400 shrink-0" />
                    {(lead.interestedBrand || lead.carDetails?.brand || "—")} {lead.interestedModel || lead.carDetails?.model || ""}
                  </span>
                </td>
                <td className="px-4 py-3.5 align-top">
                  <span className="flex items-center gap-1 text-[12px] font-bold text-slate-700">
                    <IndianRupee size={11} className="text-slate-400" />
                    {isSell ? `${lead.budgetMin || lead.price || 0}` : fmtBudget(lead.budgetMin, lead.budgetMax).replace("₹", "")}
                  </span>
                  {lead.price > 0 && (
                    <span className="text-[10px] text-indigo-500 font-bold">Unlock ₹{Number(lead.price).toLocaleString("en-IN")}</span>
                  )}
                </td>
                <td className="px-4 py-3.5 align-top">
                  {lead.city ? (
                    <span className="flex items-center gap-1 text-[12px] font-semibold text-slate-700">
                      <MapPin size={11} className="text-rose-400" />{lead.city}
                    </span>
                  ) : <span className="text-slate-300 text-[12px]">—</span>}
                </td>
                <td className="px-4 py-3.5 align-top">
                  {lead.fuelType ? (
                    <span className="flex items-center gap-1 text-[12px] font-semibold text-slate-700">
                      <Fuel size={11} className="text-slate-400" />{lead.fuelType}
                    </span>
                  ) : <span className="text-slate-300 text-[12px]">—</span>}
                </td>
                <td className="px-4 py-3.5 align-top">
                  <div className="flex flex-wrap gap-1 max-w-[160px]">
                    {lead.assignedFranchises?.length > 0 ? (
                      lead.assignedFranchises.slice(0, 2).map((f: any, idx: number) => (
                        <span key={idx} className="inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 rounded-lg bg-violet-50 text-violet-700 border border-violet-100">
                          <Building2 size={8} />{f.franchiseName}
                        </span>
                      ))
                    ) : <span className="text-slate-300 text-[12px]">—</span>}
                    {lead.assignedFranchises?.length > 2 && (
                      <span className="text-[9px] font-bold text-slate-400">+{lead.assignedFranchises.length - 2}</span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3.5 align-top">
                  <SlotBar used={used} max={max} />
                </td>
                <td className="px-4 py-3.5 align-top">
                  <div className="flex items-center justify-end gap-1.5">
                    <button onClick={() => onView(lead)}
                      className="h-8 w-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition">
                      <Eye size={13} />
                    </button>
                    <button onClick={() => onEdit(lead)}
                      className="h-8 w-8 rounded-xl bg-indigo-50 hover:bg-indigo-100 flex items-center justify-center text-indigo-600 transition">
                      <Edit3 size={13} />
                    </button>
                    <button onClick={() => onDelete(lead._id)}
                      className="h-8 w-8 rounded-xl bg-rose-50 hover:bg-rose-100 flex items-center justify-center text-rose-500 transition">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </motion.tr>
            );
          })}
        </tbody>
      </table>
    </div>

    {leads.length === 0 && (
      <div className="py-16 text-center">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 mb-3">
          <Search size={18} className="text-slate-300" />
        </div>
        <p className="text-[13px] font-bold text-slate-400">No leads match your filters</p>
      </div>
    )}
  </div>
);

// ─── Pagination ──────────────────────────────────────────────────
const Pagination = ({
  page, totalPages, setPage,
}: { page: number; totalPages: number; setPage: (p: number) => void }) => {
  if (totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-center gap-2 pt-2">
      <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1}
        className="h-9 w-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-500 disabled:opacity-40 hover:bg-slate-50 transition">
        <ChevronLeft size={15} />
      </button>
      <span className="text-[12px] font-bold text-slate-500 px-3">
        Page {page} of {totalPages}
      </span>
      <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages}
        className="h-9 w-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-500 disabled:opacity-40 hover:bg-slate-50 transition">
        <ChevronRight size={15} />
      </button>
    </div>
  );
};

// ════════════════════════════════════════════════════════════
//  MAIN COMPONENT
// ════════════════════════════════════════════════════════════
const LeadDistribution = () => {
  const { toast } = useToast();

  // ── State ─────────────────────────────────────────────────
  const [leads, setLeads]           = useState<any[]>([]);
  const [franchises, setFranchises] = useState<any[]>([]);
  const [loading, setLoading]       = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Modals
  const [modalCreate, setModalCreate] = useState(false);
  const [modalEdit, setModalEdit]     = useState(false);
  const [modalExcel, setModalExcel]   = useState(false);
  const [viewLead, setViewLead]       = useState<any>(null);
  const [editId, setEditId]           = useState<string | null>(null);

  // Form
  const [formData, setFormData] = useState<typeof INITIAL_FORM>(INITIAL_FORM);

  // Excel
  const [excelFile, setExcelFile]     = useState<File | null>(null);
  const [excelFIds, setExcelFIds]     = useState<string[]>([]);

  // Filters
  const [search, setSearch]                 = useState("");
  const [filterLeadType, setFilterLeadType] = useState("all");
  const [filterFuel, setFilterFuel]         = useState("all");
  const [filterCity, setFilterCity]         = useState("all");
  const [filterSlot, setFilterSlot]         = useState("all");
  const [sortBy, setSortBy]                 = useState("newest");
  const [page, setPage]                     = useState(1);
  const PER_PAGE = 12;

  useEffect(() => { fetchData(); fetchFranchises(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await getAllLeads();
      setLeads(res.data || []);
    } catch { toast({ title: "Fetch failed", variant: "destructive" }); }
    finally { setLoading(false); }
  };

  const fetchFranchises = async () => {
    try { const res = await getFranchiseNames(); setFranchises(res.data || []); }
    catch { console.error("Franchise list error"); }
  };

  // 🔥 unique cities for the city filter dropdown
  const cities = useMemo(() => {
    const set = new Set<string>();
    leads.forEach(l => { if (l.city) set.add(l.city); });
    return Array.from(set).sort();
  }, [leads]);

  const filtered = useMemo(() => {
    let r = [...leads];

    if (search.trim()) {
      const q = search.toLowerCase();
      r = r.filter(l =>
        l.name?.toLowerCase().includes(q) ||
        l.phone?.includes(q) ||
        l.city?.toLowerCase().includes(q) ||
        l.interestedBrand?.toLowerCase().includes(q) ||
        l.interestedModel?.toLowerCase().includes(q) ||
        l.title?.toLowerCase().includes(q)
      );
    }
    if (filterLeadType !== "all") r = r.filter(l => (l.leadType || "Buy") === filterLeadType);
    if (filterFuel !== "all") r = r.filter(l => l.fuelType === filterFuel);
    if (filterCity !== "all") r = r.filter(l => l.city === filterCity);
    if (filterSlot === "available") r = r.filter(l => (l.purchasedBy?.length || 0) < (l.maxPurchasers || 1));
    if (filterSlot === "full")      r = r.filter(l => (l.purchasedBy?.length || 0) >= (l.maxPurchasers || 1));

    r.sort((a, b) => {
      if (sortBy === "newest")   return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sortBy === "oldest")   return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      if (sortBy === "priceAsc") return (a.price || 0) - (b.price || 0);
      return (b.price || 0) - (a.price || 0);
    });
    return r;
  }, [leads, search, filterLeadType, filterFuel, filterCity, filterSlot, sortBy]);

  // reset to page 1 whenever filters change
  useEffect(() => { setPage(1); }, [search, filterLeadType, filterFuel, filterCity, filterSlot, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const hasFilters = !!search || filterLeadType !== "all" || filterFuel !== "all" || filterCity !== "all" || filterSlot !== "all" || sortBy !== "newest";

  const resetFilters = () => {
    setSearch(""); setFilterLeadType("all"); setFilterFuel("all"); setFilterCity("all");
    setFilterSlot("all"); setSortBy("newest"); setPage(1);
  };

  const handleCreate = async () => {
    if (!formData.name || !formData.phone || formData.franchiseIds.length === 0)
      return toast({ title: "Missing Info", description: "Name, Phone, and at least 1 Franchise required.", variant: "destructive" });
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("title", formData.title || `${formData.name} Lead`);
      fd.append("name", formData.name);
      fd.append("phone", formData.phone);
      fd.append("email", formData.email);
      fd.append("cityName", formData.cityName);
      fd.append("price", String(formData.price));
      fd.append("maxPurchasers", String(formData.maxPurchasers));
      fd.append("leadType", formData.leadType);
      fd.append("franchiseIds", JSON.stringify(formData.franchiseIds));
      fd.append("fuelType", formData.fuelType);
      fd.append("requirements", formData.requirements);

      fd.append("interestedBrand", formData.interestedBrand);
      fd.append("interestedModel", formData.interestedModel);

      if (formData.leadType === "Sell") {
        fd.append("budgetMin", String(formData.expectedPrice));
        fd.append("carDetails", JSON.stringify({
          brand: formData.interestedBrand,
          model: formData.interestedModel,
          year: formData.year,
          kmDriven: formData.kmDriven,
          fuelType: formData.fuelType
        }));

        if (formData.inspectionPdf instanceof File) {
          fd.append("inspectionPdf", formData.inspectionPdf);
        } else if (typeof formData.inspectionPdf === "string" && formData.inspectionPdf) {
          fd.append("inspectionPdfUrl", formData.inspectionPdf);
        }
      } else {
        fd.append("budgetMin", String(formData.budgetMin));
        fd.append("budgetMax", String(formData.budgetMax));
      }

      await createManualLead(fd);
      toast({ title: "Lead Created ✓", description: "Assigned to selected franchises." });
      setModalCreate(false); setFormData(INITIAL_FORM); fetchData();
    } catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); }
    finally { setSubmitting(false); }
  };

  const handleEdit = (lead: any) => {
    setEditId(lead._id);
    setFormData({
      title: lead.title || "", name: lead.name || "", phone: lead.phone || "",
      email: lead.email || "", franchiseIds: lead.assignedFranchises?.map((f: any) => f._id || f) || [],
      cityName: lead.city || "", budgetMin: lead.budgetMin || 0, budgetMax: lead.budgetMax || 0,
      interestedBrand: lead.interestedBrand || "", interestedModel: lead.interestedModel || "",
      fuelType: lead.fuelType || "Petrol", requirements: lead.requirements || "",
      price: lead.price || 0, maxPurchasers: lead.maxPurchasers || 2,
      leadType: lead.leadType || "Buy", expectedPrice: lead.budgetMin || 0, year: 2021, kmDriven: 25000, inspectionPdf: null,
    });
    setModalEdit(true);
  };

  const handleUpdate = async () => {
    if (!editId) return;
    setSubmitting(true);
    try {
      await updateLead(editId, formData);
      toast({ title: "Updated ✓" });
      setModalEdit(false); fetchData();
    } catch { toast({ title: "Update failed", variant: "destructive" }); }
    finally { setSubmitting(false); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this lead permanently?")) return;
    try { await deleteLead(id); toast({ title: "Deleted" }); fetchData(); }
    catch { toast({ title: "Delete failed", variant: "destructive" }); }
  };

  // 🔥 Excel modal ke franchise toggle
  const toggleExcelF = (id: string) =>
    setExcelFIds(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);

  const handleExcel = async () => {
    if (!excelFile || excelFIds.length === 0)
      return toast({ title: "Missing", description: "Select file and franchises.", variant: "destructive" });
    const fd = new FormData();
    fd.append("file", excelFile);
    fd.append("franchiseIds", JSON.stringify(excelFIds));
    setSubmitting(true);
    try {
      await importLeadsExcel(fd);
      toast({ title: "Import Successful ✓" });
      setModalExcel(false); setExcelFile(null); setExcelFIds([]); fetchData();
    } catch (e: any) { toast({ title: "Import failed", description: e.message, variant: "destructive" }); }
    finally { setSubmitting(false); }
  };

  return (
    <div className="min-h-screen bg-[#f5f6fa] p-6 space-y-6">
      <motion.div {...rise(0)} className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Lead Distribution</h1>
          <p className="text-[13px] text-slate-400 font-medium mt-1">Manage and assign leads to franchises</p>
        </div>
        <div className="flex gap-2.5">
          <button onClick={() => { setExcelFile(null); setExcelFIds([]); setModalExcel(true); }} className="flex items-center gap-2 h-11 px-4 rounded-xl border bg-white font-bold text-xs"><FileUp size={15}/> Bulk Import</button>
          <button onClick={() => { setFormData(INITIAL_FORM); setModalCreate(true); }} className="flex items-center gap-2 h-11 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg"><Plus size={15}/> Create Lead</button>
        </div>
      </motion.div>

      <FilterBar
        search={search} setSearch={setSearch}
        filterLeadType={filterLeadType} setFilterLeadType={setFilterLeadType}
        filterFuel={filterFuel} setFilterFuel={setFilterFuel}
        filterCity={filterCity} setFilterCity={setFilterCity}
        filterSlot={filterSlot} setFilterSlot={setFilterSlot}
        sortBy={sortBy} setSortBy={setSortBy}
        cities={cities} hasFilters={hasFilters} resetFilters={resetFilters}
        resultCount={filtered.length}
      />

      {loading ? (
        <div className="flex items-center justify-center py-24">
          <Loader2 size={22} className="animate-spin text-indigo-500" />
        </div>
      ) : (
        <>
          <LeadsTable
            leads={paged}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onView={setViewLead}
          />
          <Pagination page={page} totalPages={totalPages} setPage={setPage} />
        </>
      )}

      {viewLead && <ViewModal lead={viewLead} onClose={() => setViewLead(null)} />}
      <LeadFormModal open={modalCreate} onClose={() => setModalCreate(false)} onSubmit={handleCreate} franchises={franchises} formData={formData} setFormData={setFormData} isEdit={false} loading={submitting} />
      <LeadFormModal open={modalEdit} onClose={() => setModalEdit(false)} onSubmit={handleUpdate} franchises={franchises} formData={formData} setFormData={setFormData} isEdit={true} loading={submitting} />

      {/* 🔥 FIX: Bulk Import modal render hi nahi ho raha tha */}
      <ExcelModal
        open={modalExcel}
        onClose={() => setModalExcel(false)}
        onSubmit={handleExcel}
        franchises={franchises}
        selected={excelFIds}
        onToggle={toggleExcelF}
        file={excelFile}
        setFile={setExcelFile}
        loading={submitting}
      />
    </div>
  );
};

export default LeadDistribution;  