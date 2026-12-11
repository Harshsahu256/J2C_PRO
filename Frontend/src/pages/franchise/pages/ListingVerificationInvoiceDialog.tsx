// import React, { useState, useEffect, useRef } from "react";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import {
//   Loader2,
//   Receipt,
//   Car,
//   User,
//   UserCheck,
//   CreditCard,
//   Building2,
//   Download,
//   Printer,
//   CheckCircle2,
//   Phone,
//   Mail,
//   MapPin,
//   Fuel,
//   Gauge,
//   Calendar,
//   Hash,
//   IndianRupee,
//   Palette,
//   Settings2,
//   X,
// } from "lucide-react";
// import { getCarInvoiceDetails } from "@/services/franchiseService";

// // ── Types ──────────────────────────────────────────────────
// interface InvoiceData {
//   seller: {
//     name: string;
//     mobile: string;
//     email?: string;
//     city?: string;
//   };
//   vehicle: {
//     id: string;
//     brand: string;
//     model: string;
//     variant?: string;
//     year: number;
//     regNumber: string;
//     kmDriven: number;
//     fuelType: string;
//     transmission: string;
//     color?: string;
//     registrationYear?: number;
//   };
//   buyer: {
//     buyerName: string;
//     buyerContact: string;
//     buyerIdProofType?: string;
//     buyerIdProofImage?: string;
//   };
//   transaction: {
//     soldPrice: number;
//     soldDate: string;
//     paymentMethod?: string;
//     paymentReference?: string;
//     soldRemarks?: string;
//   };
//   franchise: {
//     franchiseName?: string;
//     fullName?: string;
//     email?: string;
//     phone?: string;
//   };
// }

// interface ListingVerificationInvoiceDialogProps {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   carId: string | null;
//   carName?: string;
// }

// // ── Helpers ─────────────────────────────────────────────────
// const formatINR = (v?: number) =>
//   v !== undefined && v !== null
//     ? new Intl.NumberFormat("en-IN", {
//         style: "currency",
//         currency: "INR",
//         maximumFractionDigits: 0,
//       }).format(v)
//     : "N/A";

// const formatDate = (iso?: string) => {
//   if (!iso) return "N/A";
//   return new Date(iso).toLocaleDateString("en-IN", {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//   });
// };

// const generateInvoiceNo = (carId: string) =>
//   `INV-${carId.slice(-6).toUpperCase()}-${new Date().getFullYear()}`;

// // ── Row Component ───────────────────────────────────────────
// const InfoRow = ({
//   icon: Icon,
//   label,
//   value,
//   highlight,
// }: {
//   icon?: any;
//   label: string;
//   value?: string | number;
//   highlight?: boolean;
// }) => (
//   <div className={`flex items-center justify-between py-1.5 ${highlight ? "font-bold" : ""}`}>
//     <span className="flex items-center gap-2 text-slate-500 text-xs">
//       {Icon && <Icon className="w-3.5 h-3.5 text-slate-400" />}
//       {label}
//     </span>
//     <span className={`text-xs text-right max-w-[55%] truncate ${highlight ? "text-slate-900 font-bold" : "text-slate-700 font-medium"}`}>
//       {value ?? "—"}
//     </span>
//   </div>
// );

// const SectionTitle = ({ icon: Icon, title }: { icon: any; title: string }) => (
//   <div className="flex items-center gap-2 mb-3">
//     <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center flex-shrink-0">
//       <Icon className="w-3.5 h-3.5 text-indigo-600" />
//     </div>
//     <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em]">{title}</h4>
//   </div>
// );

// // ══════════════════════════════════════════════════════════
// const ListingVerificationInvoiceDialog: React.FC<
//   ListingVerificationInvoiceDialogProps
// > = ({ open, onOpenChange, carId, carName }) => {
//   const [data, setData] = useState<InvoiceData | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const printRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     if (!open || !carId) return;
//     setData(null);
//     setError(null);
//     setLoading(true);

//     getCarInvoiceDetails(carId)
//       .then((res) => {
//         if (res?.success && res?.data) {
//           setData(res.data);
//         } else {
//           setError(res?.message || "Invoice data nahi mili");
//         }
//       })
//       .catch((err: any) => {
//         setError(err?.message || "Failed to load invoice");
//       })
//       .finally(() => setLoading(false));
//   }, [open, carId]);

//   const handlePrint = () => {
//     if (!printRef.current) return;
//     const printContents = printRef.current.innerHTML;
//     const w = window.open("", "_blank", "width=800,height=900");
//     if (!w) return;
//     w.document.write(`
//       <html><head>
//         <title>Invoice - ${carName || "Car"}</title>
//         <style>
//           * { margin: 0; padding: 0; box-sizing: border-box; }
//           body { font-family: 'Segoe UI', sans-serif; background: #fff; color: #1e293b; }
//           .print-wrap { padding: 32px; max-width: 720px; margin: auto; }
//         </style>
//       </head><body>
//         <div class="print-wrap">${printContents}</div>
//       </body></html>
//     `);
//     w.document.close();
//     w.focus();
//     w.print();
//     w.close();
//   };

//   const invoiceNo = data ? generateInvoiceNo(data.vehicle.id) : "—";

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent className="max-w-2xl max-h-[92vh] overflow-y-auto p-0 gap-0 rounded-2xl">
//         {/* ── Header ─────────────────────────────────────── */}
//         <div className="sticky top-0 z-10 bg-white border-b border-slate-100 px-6 pt-5 pb-4 rounded-t-2xl">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-3">
//               <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-sm">
//                 <Receipt className="w-5 h-5 text-white" />
//               </div>
//               <div>
//                 <h2 className="text-[15px] font-black text-slate-900 leading-none">
//                   Sale Invoice
//                 </h2>
//                 <p className="text-[11px] text-slate-400 mt-0.5">
//                   {carName || "Vehicle Sale Record"}
//                 </p>
//               </div>
//             </div>

//             {/* Actions */}
//             {data && (
//               <div className="flex items-center gap-2">
//                 <Button
//                   variant="outline"
//                   size="sm"
//                   className="h-8 text-[12px] font-semibold rounded-lg gap-1.5"
//                   onClick={handlePrint}
//                 >
//                   <Printer className="w-3.5 h-3.5" /> Print
//                 </Button>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* ── Content ─────────────────────────────────────── */}
//         <div className="px-6 py-5">
//           {/* Loading */}
//           {loading && (
//             <div className="flex flex-col items-center justify-center py-16 gap-3">
//               <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center">
//                 <Loader2 className="w-6 h-6 text-indigo-500 animate-spin" />
//               </div>
//               <p className="text-sm text-slate-400 font-medium">Invoice load ho raha hai...</p>
//             </div>
//           )}

//           {/* Error */}
//           {!loading && error && (
//             <div className="flex flex-col items-center justify-center py-16 gap-3">
//               <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center">
//                 <X className="w-6 h-6 text-red-400" />
//               </div>
//               <p className="text-sm text-slate-500 font-medium">{error}</p>
//               <Button
//                 size="sm"
//                 variant="outline"
//                 onClick={() => onOpenChange(false)}
//                 className="mt-2 rounded-lg"
//               >
//                 Close
//               </Button>
//             </div>
//           )}

//           {/* Invoice Content */}
//           {!loading && data && (
//             <div ref={printRef} className="space-y-5">

//               {/* ── Top Banner ── */}
//               <div className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-700 rounded-2xl p-5 text-white relative overflow-hidden">
//                 {/* decorative circles */}
//                 <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/2" />
//                 <div className="absolute bottom-0 left-8 w-20 h-20 rounded-full bg-white/5 translate-y-1/2" />

//                 <div className="relative flex items-start justify-between">
//                   <div>
//                     <div className="flex items-center gap-2 mb-2">
//                       <CheckCircle2 className="w-4 h-4 text-emerald-300" />
//                       <span className="text-[11px] font-bold text-indigo-200 uppercase tracking-widest">
//                         Sold Successfully
//                       </span>
//                     </div>
//                     <h3 className="text-xl font-black leading-tight">
//                       {data.vehicle.brand} {data.vehicle.model}
//                     </h3>
//                     <p className="text-indigo-200 text-[12px] mt-0.5">
//                       {data.vehicle.variant} · {data.vehicle.year} · {data.vehicle.regNumber}
//                     </p>
//                   </div>
//                   <div className="text-right">
//                     <p className="text-[10px] text-indigo-200 uppercase tracking-widest mb-0.5">
//                       Invoice No.
//                     </p>
//                     <p className="text-sm font-black font-mono">{invoiceNo}</p>
//                     <p className="text-[10px] text-indigo-200 mt-1">
//                       {formatDate(data.transaction.soldDate)}
//                     </p>
//                   </div>
//                 </div>

//                 {/* Sale Amount */}
//                 <div className="mt-4 pt-4 border-t border-white/20 flex items-center justify-between">
//                   <span className="text-[12px] text-indigo-200 font-semibold">Final Sale Amount</span>
//                   <span className="text-2xl font-black">
//                     {formatINR(data.transaction.soldPrice)}
//                   </span>
//                 </div>
//               </div>

//               {/* ── 3 Column Info Grid ── */}
//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

//                 {/* Seller */}
//                 <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-[0_1px_6px_rgba(0,0,0,0.04)]">
//                   <SectionTitle icon={User} title="Seller" />
//                   <div className="space-y-0.5">
//                     <InfoRow label="Name" value={data.seller.name} highlight />
//                     <InfoRow icon={Phone} label="Mobile" value={data.seller.mobile} />
//                     {data.seller.email && (
//                       <InfoRow icon={Mail} label="Email" value={data.seller.email} />
//                     )}
//                     {data.seller.city && (
//                       <InfoRow icon={MapPin} label="City" value={data.seller.city} />
//                     )}
//                   </div>
//                 </div>

//                 {/* Buyer */}
//                 <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-[0_1px_6px_rgba(0,0,0,0.04)]">
//                   <SectionTitle icon={UserCheck} title="Buyer" />
//                   <div className="space-y-0.5">
//                     <InfoRow label="Name" value={data.buyer?.buyerName} highlight />
//                     <InfoRow icon={Phone} label="Contact" value={data.buyer?.buyerContact} />
//                     <InfoRow icon={Hash} label="ID Proof" value={data.buyer?.buyerIdProofType} />
//                     {data.buyer?.buyerIdProofImage && (
//                       <a
//                         href={data.buyer.buyerIdProofImage}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="mt-2 flex items-center gap-1.5 text-[11px] text-indigo-600 font-semibold hover:underline"
//                       >
//                         <Download className="w-3 h-3" /> View ID Proof
//                       </a>
//                     )}
//                   </div>
//                 </div>

//                 {/* Franchise */}
//                 <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-[0_1px_6px_rgba(0,0,0,0.04)]">
//                   <SectionTitle icon={Building2} title="Franchise" />
//                   <div className="space-y-0.5">
//                     <InfoRow
//                       label="Name"
//                       value={data.franchise?.franchiseName || data.franchise?.fullName}
//                       highlight
//                     />
//                     {data.franchise?.phone && (
//                       <InfoRow icon={Phone} label="Phone" value={data.franchise.phone} />
//                     )}
//                     {data.franchise?.email && (
//                       <InfoRow icon={Mail} label="Email" value={data.franchise.email} />
//                     )}
//                   </div>
//                 </div>
//               </div>

//               {/* ── Vehicle Details ── */}
//               <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-[0_1px_6px_rgba(0,0,0,0.04)]">
//                 <SectionTitle icon={Car} title="Vehicle Specification" />
//                 <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-0">
//                   <InfoRow icon={Car} label="Brand" value={data.vehicle.brand} />
//                   <InfoRow label="Model" value={data.vehicle.model} />
//                   <InfoRow label="Variant" value={data.vehicle.variant || "—"} />
//                   <InfoRow icon={Calendar} label="Year" value={data.vehicle.year} />
//                   <InfoRow icon={Gauge} label="KM Driven" value={`${data.vehicle.kmDriven?.toLocaleString("en-IN")} km`} />
//                   <InfoRow icon={Hash} label="Reg. Number" value={data.vehicle.regNumber} />
//                   <InfoRow icon={Fuel} label="Fuel Type" value={data.vehicle.fuelType} />
//                   <InfoRow icon={Settings2} label="Transmission" value={data.vehicle.transmission} />
//                   {data.vehicle.color && (
//                     <InfoRow icon={Palette} label="Color" value={data.vehicle.color} />
//                   )}
//                 </div>
//               </div>

//               {/* ── Payment Details ── */}
//               <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-[0_1px_6px_rgba(0,0,0,0.04)]">
//                 <SectionTitle icon={CreditCard} title="Payment Details" />
//                 <div className="grid grid-cols-2 gap-x-8 gap-y-0">
//                   <InfoRow
//                     icon={IndianRupee}
//                     label="Sale Price"
//                     value={formatINR(data.transaction.soldPrice)}
//                     highlight
//                   />
//                   <InfoRow
//                     icon={Calendar}
//                     label="Sale Date"
//                     value={formatDate(data.transaction.soldDate)}
//                   />
//                   <InfoRow
//                     icon={CreditCard}
//                     label="Payment Method"
//                     value={data.transaction.paymentMethod}
//                   />
//                   {data.transaction.paymentReference && (
//                     <InfoRow
//                       icon={Hash}
//                       label="Reference"
//                       value={data.transaction.paymentReference}
//                     />
//                   )}
//                   {data.transaction.soldRemarks && (
//                     <div className="col-span-2 mt-2 pt-2 border-t border-slate-50">
//                       <p className="text-[10px] text-slate-400 mb-0.5">Remarks</p>
//                       <p className="text-xs text-slate-600">{data.transaction.soldRemarks}</p>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* ── Footer stamp ── */}
//               <div className="flex items-center justify-between pt-1 pb-2">
//                 <p className="text-[10px] text-slate-300 font-medium">
//                   This is a computer-generated invoice · {invoiceNo}
//                 </p>
//                 <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100">
//                   <CheckCircle2 className="w-3 h-3 text-emerald-500" />
//                   <span className="text-[10px] font-bold text-emerald-600">Sale Confirmed</span>
//                 </div>
//               </div>

//             </div>
//           )}
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default ListingVerificationInvoiceDialog;

// import React, { useEffect, useRef, useState } from "react";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import {
//   Loader2, Receipt, Car, User, UserCheck, CreditCard,
//   Building2, Printer, CheckCircle2, Phone, Mail, MapPin,
//   Fuel, Gauge, Calendar, Hash, Palette, Settings2,
//   ShieldCheck, FileText, AlertCircle, Download,
// } from "lucide-react";
// import { getCarInvoiceDetails } from "@/services/franchiseService";

// // ── Types ──────────────────────────────────────────────────
// interface InvoiceData {
//   seller: { name: string; mobile: string; email?: string; city?: string };
//   vehicle: {
//     id: string; brand: string; model: string; variant?: string;
//     year: number; regNumber: string; kmDriven: number;
//     fuelType: string; transmission: string; color?: string; registrationYear?: number;
//   };
//   buyer: {
//     buyerName: string; buyerContact: string;
//     buyerIdProofType?: string; buyerIdProofImage?: string;
//   };
//   transaction: {
//     soldPrice: number; soldDate: string;
//     paymentMethod?: string; paymentReference?: string; soldRemarks?: string;
//   };
//   franchise: { franchiseName?: string; fullName?: string; email?: string; phone?: string };
// }

// interface ListingVerificationInvoiceDialogProps {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   carId: string | null;
//   carName?: string;
// }

// // ── Helpers ─────────────────────────────────────────────────
// const formatINR = (v?: number) =>
//   v !== undefined && v !== null
//     ? new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(v)
//     : "N/A";

// const formatDate = (iso?: string) => {
//   if (!iso) return "N/A";
//   return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" });
// };

// const generateInvoiceNo = (carId: string) =>
//   `INV-${carId.slice(-6).toUpperCase()}-${new Date().getFullYear()}`;

// // ── Number → Words (Indian system) ──────────────────────────
// const numberToWordsIN = (num: number): string => {
//   if (!num || num <= 0) return "Zero Rupees Only";
//   const a = ["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine",
//     "Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"];
//   const b = ["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"];
//   const inWords = (n: number): string => {
//     if (n < 20) return a[n];
//     if (n < 100) return b[Math.floor(n / 10)] + (n % 10 ? " " + a[n % 10] : "");
//     if (n < 1000) return a[Math.floor(n / 100)] + " Hundred" + (n % 100 ? " " + inWords(n % 100) : "");
//     return "";
//   };
//   let n = Math.floor(num); let str = "";
//   const crore = Math.floor(n / 10000000); n %= 10000000;
//   const lakh  = Math.floor(n / 100000);   n %= 100000;
//   const thou  = Math.floor(n / 1000);     n %= 1000;
//   if (crore) str += inWords(crore) + " Crore ";
//   if (lakh)  str += inWords(lakh)  + " Lakh ";
//   if (thou)  str += inWords(thou)  + " Thousand ";
//   if (n)     str += inWords(n);
//   return (str.trim() || "Zero") + " Rupees Only";
// };

// // ── UI atoms ─────────────────────────────────────────────────
// const Field = ({ icon: Icon, label, value }: { icon?: any; label: string; value?: React.ReactNode }) => (
//   <div className="flex items-start justify-between gap-4 py-2.5">
//     <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-muted-foreground">
//       {Icon && <Icon className="h-3.5 w-3.5" />}
//       <span>{label}</span>
//     </div>
//     <div className="text-right text-sm font-medium text-foreground">{value ?? "—"}</div>
//   </div>
// );

// const SectionHeading = ({ icon: Icon, title, subtitle }: { icon: any; title: string; subtitle?: string }) => (
//   <div className="flex items-center gap-3 mb-4">
//     <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
//       <Icon className="h-4 w-4" />
//     </div>
//     <div>
//       <h3 className="text-sm font-semibold tracking-tight text-foreground">{title}</h3>
//       {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
//     </div>
//   </div>
// );

// const PartyCard = ({
//   icon: Icon, role, name, contact, email, extra, idProofImage,
// }: {
//   icon: any; role: string; name?: string; contact?: string;
//   email?: string; extra?: string; idProofImage?: string;
// }) => (
//   <div className="rounded-xl border border-border bg-card p-5">
//     <div className="flex items-center gap-2 mb-3">
//       <div className="flex h-7 w-7 items-center justify-center rounded-md bg-muted text-foreground">
//         <Icon className="h-3.5 w-3.5" />
//       </div>
//       <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{role}</span>
//     </div>
//     <p className="text-base font-semibold text-foreground leading-tight">{name || "—"}</p>
//     <div className="mt-3 space-y-1.5 text-sm text-muted-foreground">
//       {contact && <div className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" /><span>{contact}</span></div>}
//       {email   && <div className="flex items-center gap-2"><Mail  className="h-3.5 w-3.5" /><span className="truncate">{email}</span></div>}
//       {extra   && <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" /><span>{extra}</span></div>}
//       {/* ── ID proof image link (from 2nd code) ── */}
//       {idProofImage && (
//         <a href={idProofImage} target="_blank" rel="noopener noreferrer"
//           className="flex items-center gap-1.5 text-[11px] text-indigo-600 font-semibold hover:underline mt-1">
//           <Download className="h-3 w-3" /> View ID Proof
//         </a>
//       )}
//     </div>
//   </div>
// );

// // ══════════════════════════════════════════════════════════
// const ListingVerificationInvoiceDialog: React.FC<ListingVerificationInvoiceDialogProps> = ({
//   open, onOpenChange, carId, carName,
// }) => {
//   const [data, setData]       = useState<InvoiceData | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError]     = useState<string | null>(null);
//   const printRef = useRef<HTMLDivElement>(null);

//   // ── Fetch (2nd code logic: success/data check + error handling) ──
//   useEffect(() => {
//     if (!open || !carId) return;
//     setData(null); setError(null); setLoading(true);
//     getCarInvoiceDetails(carId)
//       .then((res) => {
//         if (res?.success && res?.data) setData(res.data as InvoiceData);
//         else setError(res?.message || "Invoice data not found");
//       })
//       .catch((err: any) => setError(err?.message || "Failed to load invoice"))
//       .finally(() => setLoading(false));
//   }, [open, carId]);

//   // ── Print (1st code: full styled HTML print window) ─────
//   const invoiceNo = data ? generateInvoiceNo(data.vehicle.id) : "—";

//   const handlePrint = () => {
//     if (!data) return;
//     const w = window.open("", "_blank", "width=900,height=1000");
//     if (!w) return;
//     w.document.write(`<!DOCTYPE html><html><head>
//       <title>Invoice ${invoiceNo}</title>
//       <meta charset="utf-8"/>
//       <style>
//         *{box-sizing:border-box}
//         html,body{margin:0;padding:0;background:#fff;
//           font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Arial;
//           color:#111827;-webkit-print-color-adjust:exact;print-color-adjust:exact}
//         .wrap{max-width:800px;margin:0 auto;padding:32px}
//         .brand-bar{display:flex;align-items:center;justify-content:space-between;
//           padding-bottom:20px;border-bottom:2px solid #111827}
//         .brand-title{font-size:22px;font-weight:800;letter-spacing:-0.5px}
//         .brand-sub{font-size:12px;color:#6b7280;margin-top:2px}
//         .meta{text-align:right;font-size:12px;color:#374151}
//         .meta strong{display:block;font-size:14px;color:#111827}
//         .pill{display:inline-block;background:#ecfdf5;color:#047857;font-size:11px;
//           font-weight:600;padding:3px 10px;border-radius:999px;border:1px solid #a7f3d0;margin-bottom:6px}
//         h2{font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#6b7280;
//           margin:28px 0 10px;font-weight:700}
//         .grid3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px}
//         .card{border:1px solid #e5e7eb;border-radius:10px;padding:14px;background:#fff}
//         .card .role{font-size:10px;text-transform:uppercase;letter-spacing:1px;color:#6b7280;font-weight:700;margin-bottom:6px}
//         .card .name{font-size:14px;font-weight:700;color:#111827}
//         .card .line{font-size:12px;color:#4b5563;margin-top:4px}
//         table{width:100%;border-collapse:collapse;font-size:13px}
//         th,td{text-align:left;padding:10px 12px}
//         thead th{background:#111827;color:#fff;font-size:11px;text-transform:uppercase;letter-spacing:1px;font-weight:600}
//         tbody tr{border-bottom:1px solid #e5e7eb}
//         tbody tr:last-child{border-bottom:none}
//         .strip{display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:8px;margin-top:12px}
//         .strip-item{border:1px solid #e5e7eb;border-radius:8px;padding:8px 10px;
//           display:flex;align-items:center;justify-content:space-between;font-size:11px}
//         .strip-item .lbl{color:#6b7280;text-transform:uppercase;letter-spacing:.5px}
//         .strip-item .val{font-weight:700;color:#111827}
//         .total-card{margin-top:16px;border:1px solid #111827;border-radius:10px;
//           padding:16px 18px;background:#fafafa;display:flex;justify-content:space-between;align-items:center}
//         .total-card .lbl{font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#6b7280;font-weight:700}
//         .total-card .amount{font-size:22px;font-weight:800;color:#111827}
//         .words{font-size:11px;font-style:italic;color:#4b5563;margin-top:6px}
//         .pay-table{border:1px solid #e5e7eb;border-radius:10px;overflow:hidden}
//         .pay-row{display:flex;justify-content:space-between;padding:10px 14px;font-size:13px;border-bottom:1px solid #e5e7eb}
//         .pay-row:last-child{border-bottom:none}
//         .pay-row .lbl{color:#6b7280;font-size:11px;text-transform:uppercase;letter-spacing:.8px}
//         .pay-row .val{font-weight:600;color:#111827}
//         .footer{margin-top:28px;padding-top:14px;border-top:1px dashed #d1d5db;
//           display:flex;justify-content:space-between;align-items:center;font-size:11px;color:#6b7280}
//         .stamp{border:2px solid #047857;color:#047857;padding:6px 14px;border-radius:6px;
//           font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;
//           transform:rotate(-4deg);display:inline-block}
//       </style>
//     </head><body><div class="wrap">
//       <div class="brand-bar">
//         <div>
//           <div class="brand-title">${data.franchise?.franchiseName || data.franchise?.fullName || "AutoHub Motors"}</div>
//           <div class="brand-sub">Certified Pre-Owned Vehicle · Tax Invoice</div>
//         </div>
//         <div class="meta">
//           <span class="pill">✓ PAID</span>
//           <strong>Invoice #${invoiceNo}</strong>
//           <span>Date: ${formatDate(data.transaction.soldDate)}</span>
//         </div>
//       </div>

//       <h2>Parties Involved</h2>
//       <div class="grid3">
//         <div class="card">
//           <div class="role">Seller</div>
//           <div class="name">${data.seller.name || "—"}</div>
//           <div class="line">${data.seller.mobile || ""}</div>
//           ${data.seller.email  ? `<div class="line">${data.seller.email}</div>`  : ""}
//           ${data.seller.city   ? `<div class="line">${data.seller.city}</div>`   : ""}
//         </div>
//         <div class="card">
//           <div class="role">Buyer</div>
//           <div class="name">${data.buyer.buyerName || "—"}</div>
//           <div class="line">${data.buyer.buyerContact || ""}</div>
//           ${data.buyer.buyerIdProofType ? `<div class="line">ID: ${data.buyer.buyerIdProofType}</div>` : ""}
//         </div>
//         <div class="card">
//           <div class="role">Dealer / Franchise</div>
//           <div class="name">${data.franchise?.franchiseName || data.franchise?.fullName || "—"}</div>
//           ${data.franchise?.phone ? `<div class="line">${data.franchise.phone}</div>` : ""}
//           ${data.franchise?.email ? `<div class="line">${data.franchise.email}</div>` : ""}
//         </div>
//       </div>

//       <h2>Vehicle Details</h2>
//       <table>
//         <thead><tr>
//           <th>Description</th><th>Specification</th><th style="text-align:right">Amount</th>
//         </tr></thead>
//         <tbody><tr>
//           <td>
//             <strong>${data.vehicle.brand} ${data.vehicle.model}</strong><br/>
//             <span style="font-size:11px;color:#6b7280">${data.vehicle.variant || ""} · ${data.vehicle.year}</span>
//           </td>
//           <td style="font-size:12px;color:#4b5563">
//             Reg. No: <strong style="color:#111827">${data.vehicle.regNumber || "—"}</strong><br/>
//             ${data.vehicle.fuelType} · ${data.vehicle.transmission}<br/>
//             ${data.vehicle.kmDriven?.toLocaleString("en-IN")} km${data.vehicle.color ? " · " + data.vehicle.color : ""}
//           </td>
//           <td style="text-align:right;font-weight:700">${formatINR(data.transaction.soldPrice)}</td>
//         </tr></tbody>
//       </table>
//       <div class="strip">
//         <div class="strip-item"><span class="lbl">Year</span><span class="val">${data.vehicle.year}</span></div>
//         <div class="strip-item"><span class="lbl">KM</span><span class="val">${data.vehicle.kmDriven?.toLocaleString("en-IN")}</span></div>
//         <div class="strip-item"><span class="lbl">Fuel</span><span class="val">${data.vehicle.fuelType}</span></div>
//         <div class="strip-item"><span class="lbl">Trans.</span><span class="val">${data.vehicle.transmission}</span></div>
//       </div>

//       <div class="total-card">
//         <div>
//           <div class="lbl">Final Sale Amount</div>
//           <div class="words">${numberToWordsIN(data.transaction.soldPrice)}</div>
//         </div>
//         <div class="amount">${formatINR(data.transaction.soldPrice)}</div>
//       </div>

//       <h2>Payment Information</h2>
//       <div class="pay-table">
//         <div class="pay-row"><span class="lbl">Payment Method</span><span class="val">${data.transaction.paymentMethod || "—"}</span></div>
//         <div class="pay-row"><span class="lbl">Reference</span><span class="val">${data.transaction.paymentReference || "—"}</span></div>
//         <div class="pay-row"><span class="lbl">Sale Date</span><span class="val">${formatDate(data.transaction.soldDate)}</span></div>
//         ${data.transaction.soldRemarks ? `<div class="pay-row"><span class="lbl">Remarks</span><span class="val">${data.transaction.soldRemarks}</span></div>` : ""}
//       </div>

//       <div class="footer">
//         <div>
//           <div>🛡 System-generated invoice · No signature required.</div>
//           <div style="margin-top:4px">Invoice No: <strong style="color:#111827">${invoiceNo}</strong></div>
//         </div>
//         <div class="stamp">Sale Confirmed</div>
//       </div>
//     </div>
//     <script>window.onload=function(){window.print();setTimeout(()=>window.close(),500)}</script>
//     </body></html>`);
//     w.document.close();
//   };

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent className="max-w-4xl p-0 gap-0 overflow-hidden">

//         {/* ── Header ─────────────────────────────────────── */}
//         <DialogHeader className="px-6 py-4 border-b bg-background sticky top-0 z-10">
//           <div className="flex items-center justify-between gap-4">
//             <div className="flex items-center gap-3">
//               <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
//                 <Receipt className="h-5 w-5" />
//               </div>
//               <div>
//                 <DialogTitle className="text-base font-semibold tracking-tight">Sale Invoice</DialogTitle>
//                 <p className="text-xs text-muted-foreground">{carName || "Vehicle Sale Record"}</p>
//               </div>
//             </div>
//             {data && (
//               <Button size="sm" variant="outline" onClick={handlePrint} className="rounded-lg">
//                 <Printer className="h-4 w-4 mr-2" /> Print
//               </Button>
//             )}
//           </div>
//         </DialogHeader>

//         {/* ── Body ────────────────────────────────────────── */}
//         <div className="max-h-[80vh] overflow-y-auto bg-muted/30">

//           {/* Loading */}
//           {loading && (
//             <div className="flex flex-col items-center justify-center py-24 gap-3">
//               <Loader2 className="h-8 w-8 animate-spin text-primary" />
//               <p className="text-sm text-muted-foreground">Loading invoice…</p>
//             </div>
//           )}

//           {/* Error */}
//           {!loading && error && (
//             <div className="flex flex-col items-center justify-center py-24 gap-3 px-6 text-center">
//               <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
//                 <AlertCircle className="h-6 w-6" />
//               </div>
//               <p className="text-sm text-foreground font-medium">{error}</p>
//               <Button variant="outline" size="sm" onClick={() => onOpenChange(false)} className="mt-2 rounded-lg">
//                 Close
//               </Button>
//             </div>
//           )}

//           {/* ── Invoice UI (exact 1st code structure) ── */}
//           {!loading && data && (
//             <div className="p-6">
//               <div
//                 ref={printRef}
//                 className="invoice-print-root mx-auto max-w-3xl rounded-2xl bg-card shadow-sm border border-border overflow-hidden"
//               >
//                 {/* Brand bar */}
//                 <div className="flex items-center justify-between px-8 pt-8 pb-5 border-b-2 border-foreground">
//                   <div>
//                     <div className="text-2xl font-extrabold tracking-tight">
//                       {data.franchise?.franchiseName || data.franchise?.fullName || "AutoHub Motors"}
//                     </div>
//                     <div className="text-xs text-muted-foreground mt-1">
//                       Certified Pre-Owned Vehicle · Tax Invoice
//                     </div>
//                   </div>
//                   <div className="text-right text-xs text-muted-foreground">
//                     <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold mb-1.5">
//                       <CheckCircle2 className="h-3 w-3" /> PAID
//                     </span>
//                     <strong className="block text-sm text-foreground">Invoice #{invoiceNo}</strong>
//                     <span>Date: {formatDate(data.transaction.soldDate)}</span>
//                   </div>
//                 </div>

//                 {/* Parties */}
//                 <div className="px-8 pt-6">
//                   <h2 className="text-[11px] uppercase tracking-widest text-muted-foreground font-bold mb-3">
//                     Parties Involved
//                   </h2>
//                   <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
//                     <PartyCard icon={User}      role="Seller"
//                       name={data.seller.name} contact={data.seller.mobile}
//                       email={data.seller.email} extra={data.seller.city} />
//                     <PartyCard icon={UserCheck} role="Buyer"
//                       name={data.buyer.buyerName} contact={data.buyer.buyerContact}
//                       extra={data.buyer.buyerIdProofType ? `ID: ${data.buyer.buyerIdProofType}` : undefined}
//                       idProofImage={data.buyer.buyerIdProofImage} />
//                     <PartyCard icon={Building2} role="Dealer / Franchise"
//                       name={data.franchise?.franchiseName || data.franchise?.fullName}
//                       contact={data.franchise?.phone} email={data.franchise?.email} />
//                   </div>
//                 </div>

//                 {/* Vehicle table */}
//                 <div className="px-8 pt-8">
//                   <h2 className="text-[11px] uppercase tracking-widest text-muted-foreground font-bold mb-3">
//                     Vehicle Details
//                   </h2>
//                   <div className="overflow-hidden rounded-xl border border-border">
//                     <table className="w-full text-sm">
//                       <thead>
//                         <tr className="bg-foreground text-background">
//                           <th className="text-left px-4 py-2.5 text-[11px] uppercase tracking-wider font-semibold">Description</th>
//                           <th className="text-left px-4 py-2.5 text-[11px] uppercase tracking-wider font-semibold">Specification</th>
//                           <th className="text-right px-4 py-2.5 text-[11px] uppercase tracking-wider font-semibold">Amount</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         <tr className="border-b border-border">
//                           <td className="px-4 py-3 align-top">
//                             <p className="font-semibold text-foreground">{data.vehicle.brand} {data.vehicle.model}</p>
//                             <p className="text-xs text-muted-foreground mt-0.5">{data.vehicle.variant} · {data.vehicle.year}</p>
//                           </td>
//                           <td className="px-4 py-3 text-muted-foreground text-xs leading-relaxed">
//                             <div>Reg. No: <span className="text-foreground font-medium">{data.vehicle.regNumber}</span></div>
//                             <div>{data.vehicle.fuelType} · {data.vehicle.transmission}</div>
//                             <div>{data.vehicle.kmDriven?.toLocaleString("en-IN")} km{data.vehicle.color ? ` · ${data.vehicle.color}` : ""}</div>
//                           </td>
//                           <td className="px-4 py-3 text-right font-semibold text-foreground align-top">
//                             {formatINR(data.transaction.soldPrice)}
//                           </td>
//                         </tr>
//                       </tbody>
//                     </table>
//                   </div>

//                   {/* Attribute strip */}
//                   <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
//                     {[
//                       { icon: Calendar,  label: "Year",   value: data.vehicle.year },
//                       { icon: Gauge,     label: "KM",     value: data.vehicle.kmDriven?.toLocaleString("en-IN") },
//                       { icon: Fuel,      label: "Fuel",   value: data.vehicle.fuelType },
//                       { icon: Settings2, label: "Trans.", value: data.vehicle.transmission },
//                     ].map((s, i) => (
//                       <div key={i} className="rounded-lg border border-border bg-muted/40 px-3 py-2 flex items-center gap-2">
//                         <s.icon className="h-3.5 w-3.5 text-muted-foreground" />
//                         <div className="text-[10px] uppercase tracking-wide text-muted-foreground">{s.label}</div>
//                         <div className="ml-auto text-xs font-semibold text-foreground">{s.value}</div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Total */}
//                 <div className="px-8 pt-6">
//                   <div className="flex items-center justify-between rounded-xl border border-foreground bg-muted/40 px-5 py-4">
//                     <div>
//                       <div className="text-[11px] uppercase tracking-widest text-muted-foreground font-semibold">Final Sale Amount</div>
//                       <div className="text-[11px] italic text-muted-foreground mt-1">
//                         {numberToWordsIN(data.transaction.soldPrice)}
//                       </div>
//                     </div>
//                     <div className="text-2xl font-extrabold tracking-tight text-foreground">
//                       {formatINR(data.transaction.soldPrice)}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Payment */}
//                 <div className="px-8 pt-6">
//                   <SectionHeading icon={CreditCard} title="Payment Information" subtitle="Settlement details for this transaction" />
//                   <div className="rounded-xl border border-border bg-card divide-y divide-border px-5">
//                     <Field icon={CreditCard} label="Payment Method" value={data.transaction.paymentMethod} />
//                     <Field icon={Hash}       label="Reference"       value={data.transaction.paymentReference} />
//                     <Field icon={Calendar}   label="Sale Date"       value={formatDate(data.transaction.soldDate)} />
//                     {data.transaction.soldRemarks && (
//                       <Field icon={FileText} label="Remarks"         value={data.transaction.soldRemarks} />
//                     )}
//                   </div>
//                 </div>

//                 {/* Footer */}
//                 <div className="flex items-center justify-between px-8 py-6 mt-6 border-t border-dashed border-border">
//                   <div className="text-[11px] text-muted-foreground leading-relaxed">
//                     <div className="flex items-center gap-1.5">
//                       <ShieldCheck className="h-3.5 w-3.5" />
//                       <span>System-generated invoice · No signature required.</span>
//                     </div>
//                     <div className="mt-1">
//                       Invoice No: <span className="font-semibold text-foreground">{invoiceNo}</span>
//                     </div>
//                   </div>
//                   <div className="border-2 border-emerald-600 text-emerald-700 px-3 py-1.5 rounded-md text-[11px] font-bold uppercase tracking-widest -rotate-3">
//                     Sale Confirmed
//                   </div>
//                 </div>
//               </div>

//               <p className="text-center text-xs text-muted-foreground mt-4">
//                 Need a copy? Click <span className="font-semibold text-foreground">Print</span> to download a high-quality PDF.
//               </p>
//             </div>
//           )}
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default ListingVerificationInvoiceDialog;



import React, { useEffect, useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Loader2, Receipt, User, UserCheck, CreditCard,
  Building2, Printer, CheckCircle2, Phone, Mail, MapPin,
  Fuel, Gauge, Calendar, Hash, Settings2,
  ShieldCheck, FileText, AlertCircle, Download,
} from "lucide-react";
import { getCarInvoiceDetails } from "@/services/franchiseService";

// ── Types — exactly matching API response ──────────────────
interface InvoiceData {
  seller: {
    name: string;
    mobile: string;
    email?: string;
    city?: string;
  };
  vehicle: {
    id: string;
    brand: string;
    model: string;
    variant?: string;
    year: number;
    regNumber: string;
    kmDriven: number;
    fuelType: string;
    transmission: string;
    color?: string;
    registrationYear?: number;
  };
  // ✅ FIX: API returns name/contact/idProofType/idProofImage (no "buyer" prefix)
  buyer: {
    name: string;
    contact: string;
    idProofType?: string;
    idProofImage?: string;
  };
  transaction: {
    soldPrice: number;
    soldDate: string;
    paymentMethod?: string;
    paymentReference?: string | null;
    soldRemarks?: string | null;
  };
  // ✅ FIX: franchise can be null
  franchise: {
    franchiseName?: string;
    fullName?: string;
    email?: string;
    phone?: string;
  } | null;
}

interface ListingVerificationInvoiceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  carId: string | null;
  carName?: string;
}

// ── Helpers ─────────────────────────────────────────────────
const formatINR = (v?: number) =>
  v !== undefined && v !== null
    ? new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(v)
    : "N/A";

const formatDate = (iso?: string) => {
  if (!iso) return "N/A";
  return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" });
};

const generateInvoiceNo = (carId: string) =>
  `INV-${carId.slice(-6).toUpperCase()}-${new Date().getFullYear()}`;

// ── Number → Words (Indian system) ──────────────────────────
const numberToWordsIN = (num: number): string => {
  if (!num || num <= 0) return "Zero Rupees Only";
  const a = ["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine",
    "Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"];
  const b = ["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"];
  const inWords = (n: number): string => {
    if (n < 20) return a[n];
    if (n < 100) return b[Math.floor(n / 10)] + (n % 10 ? " " + a[n % 10] : "");
    if (n < 1000) return a[Math.floor(n / 100)] + " Hundred" + (n % 100 ? " " + inWords(n % 100) : "");
    return "";
  };
  let n = Math.floor(num); let str = "";
  const crore = Math.floor(n / 10000000); n %= 10000000;
  const lakh  = Math.floor(n / 100000);   n %= 100000;
  const thou  = Math.floor(n / 1000);     n %= 1000;
  if (crore) str += inWords(crore) + " Crore ";
  if (lakh)  str += inWords(lakh)  + " Lakh ";
  if (thou)  str += inWords(thou)  + " Thousand ";
  if (n)     str += inWords(n);
  return (str.trim() || "Zero") + " Rupees Only";
};

// ── UI atoms ─────────────────────────────────────────────────
const Field = ({ icon: Icon, label, value }: { icon?: any; label: string; value?: React.ReactNode }) => (
  <div className="flex items-start justify-between gap-4 py-2.5">
    <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-muted-foreground">
      {Icon && <Icon className="h-3.5 w-3.5" />}
      <span>{label}</span>
    </div>
    <div className="text-right text-sm font-medium text-foreground">{value ?? "—"}</div>
  </div>
);

const SectionHeading = ({ icon: Icon, title, subtitle }: { icon: any; title: string; subtitle?: string }) => (
  <div className="flex items-center gap-3 mb-4">
    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
      <Icon className="h-4 w-4" />
    </div>
    <div>
      <h3 className="text-sm font-semibold tracking-tight text-foreground">{title}</h3>
      {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
    </div>
  </div>
);

const PartyCard = ({
  icon: Icon, role, name, contact, email, extra, idProofImage,
}: {
  icon: any; role: string; name?: string; contact?: string;
  email?: string; extra?: string; idProofImage?: string;
}) => (
  <div className="rounded-xl border border-border bg-card p-5">
    <div className="flex items-center gap-2 mb-3">
      <div className="flex h-7 w-7 items-center justify-center rounded-md bg-muted text-foreground">
        <Icon className="h-3.5 w-3.5" />
      </div>
      <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{role}</span>
    </div>
    <p className="text-base font-semibold text-foreground leading-tight">{name || "—"}</p>
    <div className="mt-3 space-y-1.5 text-sm text-muted-foreground">
      {contact     && <div className="flex items-center gap-2"><Phone  className="h-3.5 w-3.5 flex-shrink-0" /><span>{contact}</span></div>}
      {email       && <div className="flex items-center gap-2"><Mail   className="h-3.5 w-3.5 flex-shrink-0" /><span className="truncate">{email}</span></div>}
      {extra       && <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 flex-shrink-0" /><span>{extra}</span></div>}
      {idProofImage && (
        <a href={idProofImage} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-[11px] text-indigo-600 font-semibold hover:underline mt-1">
          <Download className="h-3 w-3" /> View ID Proof
        </a>
      )}
    </div>
  </div>
);

// ══════════════════════════════════════════════════════════
const ListingVerificationInvoiceDialog: React.FC<ListingVerificationInvoiceDialogProps> = ({
  open, onOpenChange, carId, carName,
}) => {
  const [data, setData]       = useState<InvoiceData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState<string | null>(null);
  const printRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || !carId) return;
    setData(null); setError(null); setLoading(true);
    getCarInvoiceDetails(carId)
      .then((res) => {
        if (res?.success && res?.data) setData(res.data as InvoiceData);
        else setError(res?.message || "Invoice data not found");
      })
      .catch((err: any) => setError(err?.message || "Failed to load invoice"))
      .finally(() => setLoading(false));
  }, [open, carId]);

  const invoiceNo = data ? generateInvoiceNo(data.vehicle.id) : "—";

  // ── franchise safe getter (null handle) ─────────────────
  const franchiseName = data?.franchise?.franchiseName || data?.franchise?.fullName || "—";
  const franchisePhone = data?.franchise?.phone || null;
  const franchiseEmail = data?.franchise?.email || null;

  // ── Print window ─────────────────────────────────────────
  const handlePrint = () => {
    if (!data) return;
    const w = window.open("", "_blank", "width=900,height=1000");
    if (!w) return;
    w.document.write(`<!DOCTYPE html><html><head>
      <title>Invoice ${invoiceNo}</title>
      <meta charset="utf-8"/>
      <style>
        *{box-sizing:border-box}
        html,body{margin:0;padding:0;background:#fff;
          font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Arial;
          color:#111827;-webkit-print-color-adjust:exact;print-color-adjust:exact}
        .wrap{max-width:800px;margin:0 auto;padding:32px}
        .brand-bar{display:flex;align-items:flex-start;justify-content:space-between;
          padding-bottom:20px;border-bottom:2px solid #111827;margin-bottom:8px}
        .brand-title{font-size:22px;font-weight:800;letter-spacing:-0.5px}
        .brand-sub{font-size:12px;color:#6b7280;margin-top:2px}
        .meta{text-align:right;font-size:12px;color:#374151}
        .meta strong{display:block;font-size:14px;color:#111827;margin-bottom:2px}
        .pill{display:inline-block;background:#ecfdf5;color:#047857;font-size:11px;
          font-weight:600;padding:3px 10px;border-radius:999px;border:1px solid #a7f3d0;margin-bottom:6px}
        h2{font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#6b7280;
          margin:24px 0 10px;font-weight:700}
        .grid3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px}
        .card{border:1px solid #e5e7eb;border-radius:10px;padding:14px;background:#fff}
        .card .role{font-size:10px;text-transform:uppercase;letter-spacing:1px;color:#6b7280;font-weight:700;margin-bottom:6px}
        .card .name{font-size:14px;font-weight:700;color:#111827}
        .card .line{font-size:12px;color:#4b5563;margin-top:4px}
        table{width:100%;border-collapse:collapse;font-size:13px}
        th,td{text-align:left;padding:10px 12px}
        thead th{background:#111827;color:#fff;font-size:11px;text-transform:uppercase;letter-spacing:1px;font-weight:600}
        tbody tr{border-bottom:1px solid #e5e7eb}
        tbody tr:last-child{border-bottom:none}
        .strip{display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:8px;margin-top:12px}
        .strip-item{border:1px solid #e5e7eb;border-radius:8px;padding:8px 10px;
          display:flex;align-items:center;justify-content:space-between;font-size:11px}
        .strip-item .lbl{color:#6b7280;text-transform:uppercase;letter-spacing:.5px}
        .strip-item .val{font-weight:700;color:#111827}
        .total-card{margin-top:16px;border:1px solid #111827;border-radius:10px;
          padding:16px 18px;background:#fafafa;display:flex;justify-content:space-between;align-items:center}
        .total-lbl{font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#6b7280;font-weight:700}
        .total-amount{font-size:22px;font-weight:800;color:#111827}
        .words{font-size:11px;font-style:italic;color:#4b5563;margin-top:6px}
        .pay-table{border:1px solid #e5e7eb;border-radius:10px;overflow:hidden}
        .pay-row{display:flex;justify-content:space-between;padding:10px 14px;font-size:13px;border-bottom:1px solid #e5e7eb}
        .pay-row:last-child{border-bottom:none}
        .pay-lbl{color:#6b7280;font-size:11px;text-transform:uppercase;letter-spacing:.8px}
        .pay-val{font-weight:600;color:#111827}
        .footer{margin-top:28px;padding-top:14px;border-top:1px dashed #d1d5db;
          display:flex;justify-content:space-between;align-items:center;font-size:11px;color:#6b7280}
        .stamp{border:2px solid #047857;color:#047857;padding:6px 14px;border-radius:6px;
          font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;
          transform:rotate(-4deg);display:inline-block}
      </style>
    </head><body><div class="wrap">

      <div class="brand-bar">
        <div>
          <div class="brand-title">${franchiseName !== "—" ? franchiseName : "AutoHub Motors"}</div>
          <div class="brand-sub">Certified Pre-Owned Vehicle · Tax Invoice</div>
        </div>
        <div class="meta">
          <span class="pill">✓ PAID</span>
          <strong>Invoice #${invoiceNo}</strong>
          <span>Date: ${formatDate(data.transaction.soldDate)}</span>
        </div>
      </div>

      <h2>Parties Involved</h2>
      <div class="grid3">
        <div class="card">
          <div class="role">Seller</div>
          <div class="name">${data.seller.name || "—"}</div>
          ${data.seller.mobile ? `<div class="line">📞 ${data.seller.mobile}</div>` : ""}
          ${data.seller.email  ? `<div class="line">✉ ${data.seller.email}</div>` : ""}
          ${data.seller.city   ? `<div class="line">📍 ${data.seller.city}</div>` : ""}
        </div>
        <div class="card">
          <div class="role">Buyer</div>
          <div class="name">${data.buyer.name || "—"}</div>
          ${data.buyer.contact     ? `<div class="line">📞 ${data.buyer.contact}</div>` : ""}
          ${data.buyer.idProofType ? `<div class="line">🪪 ID: ${data.buyer.idProofType}</div>` : ""}
        </div>
      
      </div>

      <h2>Vehicle Details</h2>
      <table>
        <thead><tr>
          <th>Description</th><th>Specification</th><th style="text-align:right">Amount</th>
        </tr></thead>
        <tbody><tr>
          <td>
            <strong>${data.vehicle.brand} ${data.vehicle.model}</strong><br/>
            <span style="font-size:11px;color:#6b7280">${data.vehicle.variant || ""} · ${data.vehicle.year}</span>
          </td>
          <td style="font-size:12px;color:#4b5563">
            Reg. No: <strong style="color:#111827">${data.vehicle.regNumber || "—"}</strong><br/>
            ${data.vehicle.fuelType} · ${data.vehicle.transmission}<br/>
            ${data.vehicle.kmDriven?.toLocaleString("en-IN")} km${data.vehicle.color ? " · " + data.vehicle.color : ""}
          </td>
          <td style="text-align:right;font-weight:700">${formatINR(data.transaction.soldPrice)}</td>
        </tr></tbody>
      </table>
      <div class="strip">
        <div class="strip-item"><span class="lbl">Year</span><span class="val">${data.vehicle.year}</span></div>
        <div class="strip-item"><span class="lbl">KM</span><span class="val">${data.vehicle.kmDriven?.toLocaleString("en-IN")}</span></div>
        <div class="strip-item"><span class="lbl">Fuel</span><span class="val">${data.vehicle.fuelType}</span></div>
        <div class="strip-item"><span class="lbl">Trans.</span><span class="val">${data.vehicle.transmission}</span></div>
      </div>

      <div class="total-card">
        <div>
          <div class="total-lbl">Final Sale Amount</div>
          <div class="words">${numberToWordsIN(data.transaction.soldPrice)}</div>
        </div>
        <div class="total-amount">${formatINR(data.transaction.soldPrice)}</div>
      </div>

      <h2>Payment Information</h2>
      <div class="pay-table">
        <div class="pay-row"><span class="pay-lbl">Payment Method</span><span class="pay-val">${data.transaction.paymentMethod || "—"}</span></div>
        <div class="pay-row"><span class="pay-lbl">Reference</span><span class="pay-val">${data.transaction.paymentReference || "—"}</span></div>
        <div class="pay-row"><span class="pay-lbl">Sale Date</span><span class="pay-val">${formatDate(data.transaction.soldDate)}</span></div>
        ${data.transaction.soldRemarks ? `<div class="pay-row"><span class="pay-lbl">Remarks</span><span class="pay-val">${data.transaction.soldRemarks}</span></div>` : ""}
      </div>

      <div class="footer">
        <div>
          <div>🛡 System-generated invoice · No signature required.</div>
          <div style="margin-top:4px">Invoice No: <strong style="color:#111827">${invoiceNo}</strong></div>
        </div>
        <div class="stamp">Sale Confirmed</div>
      </div>

    </div>
    <script>window.onload=function(){window.print();setTimeout(()=>window.close(),500)}</script>
    </body></html>`);
    w.document.close();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-0 gap-0 overflow-hidden">

        {/* ── Header ─────────────────────────────────────── */}
        <DialogHeader className="px-6 py-4 border-b bg-background sticky top-0 z-10">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Receipt className="h-5 w-5" />
              </div>
              <div>
                <DialogTitle className="text-base font-semibold tracking-tight">Sale Invoice</DialogTitle>
                <p className="text-xs text-muted-foreground">{carName || "Vehicle Sale Record"}</p>
              </div>
            </div>
            {data && (
              <Button size="sm" variant="outline" onClick={handlePrint} className="rounded-lg">
                <Printer className="h-4 w-4 mr-2" /> Print
              </Button>
            )}
          </div>
        </DialogHeader>

        {/* ── Body ────────────────────────────────────────── */}
        <div className="max-h-[80vh] overflow-y-auto bg-muted/30">

          {/* Loading */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-24 gap-3">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-sm text-muted-foreground">Loading invoice…</p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="flex flex-col items-center justify-center py-24 gap-3 px-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                <AlertCircle className="h-6 w-6" />
              </div>
              <p className="text-sm text-foreground font-medium">{error}</p>
              <Button variant="outline" size="sm" onClick={() => onOpenChange(false)} className="mt-2 rounded-lg">
                Close
              </Button>
            </div>
          )}

          {/* ── Invoice UI ── */}
          {!loading && data && (
            <div className="p-6">
              <div
                ref={printRef}
                className="mx-auto max-w-3xl rounded-2xl bg-card shadow-sm border border-border overflow-hidden"
              >
                {/* Brand bar */}
                <div className="flex items-start justify-between px-8 pt-8 pb-5 border-b-2 border-foreground">
                  <div>
                    <div className="text-2xl font-extrabold tracking-tight">
                      {franchiseName !== "—" ? franchiseName : "AutoHub Motors"}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Certified Pre-Owned Vehicle · Tax Invoice
                    </div>
                  </div>
                  <div className="text-right text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold mb-1.5">
                      <CheckCircle2 className="h-3 w-3" /> PAID
                    </span>
                    <strong className="block text-sm text-foreground">Invoice #{invoiceNo}</strong>
                    <span>Date: {formatDate(data.transaction.soldDate)}</span>
                  </div>
                </div>

                {/* Parties */}
                <div className="px-8 pt-6">
                  <h2 className="text-[11px] uppercase tracking-widest text-muted-foreground font-bold mb-3">
                    Parties Involved
                  </h2>
               <div className="px-8 pt-6">
                  <h2 className="text-[11px] uppercase tracking-widest text-muted-foreground font-bold mb-3">
                    Parties Involved
                  </h2>
                  <div className="grid-2 grid grid-cols-1 md:grid-cols-2 gap-3">
                    <PartyCard
                      icon={User}
                      role="Seller"
                      name={data.seller.name}
                      contact={data.seller.mobile}
                      email={data.seller.email}
                      extra={data.seller.city}
                    />
                   <PartyCard
  icon={UserCheck}
  role="Buyer"
  name={data.buyer.name}
  contact={data.buyer.contact}
  extra={
    data.buyer.idProofType
      ? `ID: ${data.buyer.idProofType}`
      : undefined
  }
/>
                  </div>
                </div>
                </div>

                {/* Vehicle table */}
                <div className="px-8 pt-8">
                  <h2 className="text-[11px] uppercase tracking-widest text-muted-foreground font-bold mb-3">
                    Vehicle Details
                  </h2>
                  <div className="overflow-hidden rounded-xl border border-border">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-foreground text-background">
                          <th className="text-left px-4 py-2.5 text-[11px] uppercase tracking-wider font-semibold">Description</th>
                          <th className="text-left px-4 py-2.5 text-[11px] uppercase tracking-wider font-semibold">Specification</th>
                          <th className="text-right px-4 py-2.5 text-[11px] uppercase tracking-wider font-semibold">Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-border">
                          <td className="px-4 py-3 align-top">
                            <p className="font-semibold text-foreground">{data.vehicle.brand} {data.vehicle.model}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">{data.vehicle.variant} · {data.vehicle.year}</p>
                          </td>
                          <td className="px-4 py-3 text-muted-foreground text-xs leading-relaxed">
                            <div>Reg. No: <span className="text-foreground font-medium">{data.vehicle.regNumber}</span></div>
                            <div>{data.vehicle.fuelType} · {data.vehicle.transmission}</div>
                            <div>{data.vehicle.kmDriven?.toLocaleString("en-IN")} km{data.vehicle.color ? ` · ${data.vehicle.color}` : ""}</div>
                          </td>
                          <td className="px-4 py-3 text-right font-semibold text-foreground align-top">
                            {formatINR(data.transaction.soldPrice)}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Attribute strip */}
                  <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { icon: Calendar,  label: "Year",   value: data.vehicle.year },
                      { icon: Gauge,     label: "KM",     value: data.vehicle.kmDriven?.toLocaleString("en-IN") },
                      { icon: Fuel,      label: "Fuel",   value: data.vehicle.fuelType },
                      { icon: Settings2, label: "Trans.", value: data.vehicle.transmission },
                    ].map((s, i) => (
                      <div key={i} className="rounded-lg border border-border bg-muted/40 px-3 py-2 flex items-center gap-2">
                        <s.icon className="h-3.5 w-3.5 text-muted-foreground" />
                        <div className="text-[10px] uppercase tracking-wide text-muted-foreground">{s.label}</div>
                        <div className="ml-auto text-xs font-semibold text-foreground">{s.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Total */}
                <div className="px-8 pt-6">
                  <div className="flex items-center justify-between rounded-xl border border-foreground bg-muted/40 px-5 py-4">
                    <div>
                      <div className="text-[11px] uppercase tracking-widest text-muted-foreground font-semibold">Final Sale Amount</div>
                      <div className="text-[11px] italic text-muted-foreground mt-1">
                        {numberToWordsIN(data.transaction.soldPrice)}
                      </div>
                    </div>
                    <div className="text-2xl font-extrabold tracking-tight text-foreground">
                      {formatINR(data.transaction.soldPrice)}
                    </div>
                  </div>
                </div>

                {/* Payment */}
                <div className="px-8 pt-6">
                  <SectionHeading icon={CreditCard} title="Payment Information" subtitle="Settlement details for this transaction" />
                  <div className="rounded-xl border border-border bg-card divide-y divide-border px-5">
                    <Field icon={CreditCard} label="Payment Method" value={data.transaction.paymentMethod || "—"} />
                    <Field icon={Hash}       label="Reference"       value={data.transaction.paymentReference || "—"} />
                    <Field icon={Calendar}   label="Sale Date"       value={formatDate(data.transaction.soldDate)} />
                    {data.transaction.soldRemarks && (
                      <Field icon={FileText} label="Remarks" value={data.transaction.soldRemarks} />
                    )}
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between px-8 py-6 mt-6 border-t border-dashed border-border">
                  <div className="text-[11px] text-muted-foreground leading-relaxed">
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>System-generated invoice · No signature required.</span>
                    </div>
                    <div className="mt-1">
                      Invoice No: <span className="font-semibold text-foreground">{invoiceNo}</span>
                    </div>
                  </div>
                  <div className="border-2 border-emerald-600 text-emerald-700 px-3 py-1.5 rounded-md text-[11px] font-bold uppercase tracking-widest -rotate-3">
                    Sale Confirmed
                  </div>
                </div>
              </div>

              <p className="text-center text-xs text-muted-foreground mt-4">
                Need a copy? Click <span className="font-semibold text-foreground">Print</span> to download a high-quality PDF.
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ListingVerificationInvoiceDialog;
