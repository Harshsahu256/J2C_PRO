
import React, { isValidElement } from "react";
import {
  Dialog, DialogContent, DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  IndianRupee, XCircle, User, Phone, MapPin,
  CarFront, ShieldCheck, FileText
} from "lucide-react";
import { CarListing } from "../../listing-verification/ListingVerification";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  car: CarListing | null;
  formatPrice: (price?: number) => string;
}

const ListingVerificationDetailsDialog: React.FC<Props> = ({
  open, onOpenChange, car, formatPrice
}) => {
  if (!car) return null;

  const safeRender = (value: any) => {
    // 1. If it's a React Element (like the span we pass in Insurance), return it as-is
    if (isValidElement(value)) return value;
    
    // 2. Handle empty values
    if (value === null || value === undefined || value === "") return "N/A";
    
    // 3. Handle object values (like brand, model, city, state from your JSON)
    if (typeof value === "object") return value.name || value.label || "N/A";
    
    // 4. Fallback to string
    return String(value);
  };

  const Field = ({ label, value }: { label: string; value: any }) => (
    <div className="flex justify-between items-center py-2.5 border-b border-slate-50 last:border-0 hover:bg-slate-50/50 px-2 transition-colors">
      <div className="text-[13px] text-slate-500 font-medium">{label}</div>
      <div className="text-[13px] font-bold text-slate-800 uppercase text-right pl-4">
        {safeRender(value)}
      </div>
    </div>
  );

  const isInsuranceExpired = car.insuranceExpiry && new Date(car.insuranceExpiry) < new Date();

  // Scrollbar hide utility class
  const scrollbarHideClass = "[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[95vh] p-0 border-none shadow-2xl rounded-2xl flex flex-col overflow-hidden">
        
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden min-h-0">
          
          {/* ⬅️ LEFT SIDE: Image + Price + Seller */}
          <div className={`w-full md:w-[40%] bg-slate-50 border-r border-slate-200 p-6 space-y-6 overflow-y-auto md:max-h-full ${scrollbarHideClass}`}>
            
            {/* 1. Car Image */}
            <div className="bg-white p-2 rounded-xl border shadow-sm">
              {car.images && car.images.length > 0 ? (
                <img
                  src={car.images[0]}
                  alt="car"
                  className="w-full h-auto rounded-lg object-cover"
                />
              ) : (
                <div className="w-full h-48 bg-slate-100 rounded-lg flex flex-col items-center justify-center text-slate-400">
                  <CarFront className="w-10 h-10 opacity-20 mb-2" />
                  <span className="text-xs">No Image Available</span>
                </div>
              )}
            </div>

            {/* 2. Price Card */}
            <div className="bg-white p-5 rounded-xl border shadow-sm">
              <div className="text-[10px] font-black text-slate-400 uppercase mb-1 tracking-widest">Expected Price</div>
              <div className="flex items-center justify-between">
                <div className="flex items-center text-2xl font-black text-slate-900 tracking-tight">
                  <IndianRupee className="w-5 h-5 text-green-600" />
                  {formatPrice(car.expectedPrice)}
                </div>
                {car.negotiable && (
                  <Badge className="bg-blue-100 text-blue-700 border-none font-bold text-[10px]">NEGOTIABLE</Badge>
                )}
              </div>
            </div>

            {/* 3. Seller Details */}
            <div className="bg-white p-5 rounded-xl border shadow-sm space-y-4">
              <div className="flex items-center gap-2 border-b pb-2">
                <User className="w-4 h-4 text-blue-600" />
                <div className="text-[11px] font-black text-slate-800 uppercase tracking-wider">Seller Information</div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-100 rounded-lg text-slate-400"><User className="w-4 h-4" /></div>
                  <div>
                      <div className="text-[10px] text-slate-400 uppercase font-bold">Name</div>
                      <div className="text-sm font-bold text-slate-800 uppercase">{safeRender(car.sellerName)}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-100 rounded-lg text-slate-400"><Phone className="w-4 h-4" /></div>
                  <div>
                      <div className="text-[10px] text-slate-400 uppercase font-bold">Contact</div>
                      <div className="text-sm font-bold text-slate-800">{safeRender(car.sellerMobile)}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-100 rounded-lg text-slate-400"><MapPin className="w-4 h-4" /></div>
                  <div>
                      <div className="text-[10px] text-slate-400 uppercase font-bold">Pincode</div>
                      <div className="text-sm font-bold text-slate-800">{safeRender(car.pincode)}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ➡️ RIGHT SIDE: Full Technical Details */}
          <div className={`w-full md:w-[60%] p-8 lg:p-10 bg-white overflow-y-auto md:max-h-full ${scrollbarHideClass}`}>
            
            {/* Header Identity */}
            <div className="mb-8 border-b pb-6">
              <div className="flex gap-2 mb-3">
                <Badge variant="outline" className="text-blue-600 border-blue-100 bg-blue-50 font-bold uppercase text-[10px]">MODEL {car.year}</Badge>
                <Badge variant="outline" className="text-slate-500 uppercase font-bold border-slate-200 text-[10px]">{car.fuelType}</Badge>
              </div>
              {/* FIXED: Using car.brand?.name and car.model?.name to prevent object rendering crashes */}
              <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter leading-none italic">
              {safeRender(car.make)} {safeRender(car.model)}
              </h2>
              <div className="text-lg text-slate-400 font-bold uppercase mt-2">
                {car.variant || "Standard Variant"}
              </div>
            </div>

            <div className="space-y-10">
              {/* Technical */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  <div className="text-[11px] font-black text-slate-800 uppercase tracking-[2px]">Technical Specs</div>
                </div>
                <div className="grid grid-cols-1">
                  <Field label="Kilometers Driven" value={car.kmDriven} />
                  <Field label="Number of Owners" value={car.noOfOwners} />
                  <Field label="Transmission Type" value={car.transmission} />
                  <Field label="Exterior Color" value={car.color} />
                  <Field label="Duplicate Key" value={car.duplicateKey ? "Yes" : "No"} />
                </div>
              </section>

              {/* Registration */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <FileText className="w-4 h-4 text-blue-600" />
                  <div className="text-[11px] font-black text-slate-800 uppercase tracking-[2px]">Legal & Registration</div>
                </div>
                <div className="grid grid-cols-1">
                  <Field label="Registration Number" value={car.registrationNumber} />
                  <Field label="Registered State" value={car.registrationState} />
                  <Field label="Registered City" value={car.registrationCity} />
                  <Field label="RC Availability" value={car.rcAvailability ?? (car.rcAvailable ? "Yes" : "No")} />
                  <Field label="Road Tax Status" value={car.roadTaxPaid} />
                </div>
              </section>

              {/* Insurance */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  <div className="text-[11px] font-black text-slate-800 uppercase tracking-[2px]">Insurance Info</div>
                </div>
                <div className="grid grid-cols-1">
                  <Field label="Insurance Type" value={car.insuranceType} />
                  <Field 
                    label="Insurance Expiry" 
                    value={
                      <span className={isInsuranceExpired ? "text-red-600 font-black" : ""}>
                        {safeRender(car.insuranceExpiry)} {isInsuranceExpired && "(EXPIRED)"}
                      </span>
                    } 
                  />
                  <Field label="Policy Mismatch" value={car.insuranceMismatch} />
                </div>
              </section>

              {/* Rejection Notification */}
              {car.status === "rejected" && (
                <div className="mt-8 p-5 bg-red-50 border-l-4 border-red-500 rounded-r-xl flex items-start gap-4 shadow-sm">
                  <XCircle className="w-6 h-6 text-red-500 flex-shrink-0" />
                  <div>
                    <div className="text-[10px] font-black text-red-800 uppercase tracking-widest mb-1">Reason for Rejection</div>
                    <div className="text-sm text-red-700 font-medium italic">
                      "{car.rejectionReason}"
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer: Fixed at the bottom */}
        <DialogFooter className="p-4 bg-slate-50 border-t sticky bottom-0 z-50">
          <Button 
            variant="outline" 
            onClick={() => onOpenChange(false)} 
            className="px-10 font-bold uppercase text-[10px] tracking-widest border-2"
          >
            Close Report
          </Button>
        </DialogFooter>

      </DialogContent>
    </Dialog>
  );
};

export default ListingVerificationDetailsDialog;

// import React, { useEffect, useState, isValidElement } from "react";
// import {
//   Dialog, DialogContent, DialogFooter, DialogTitle
// } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import {
//   XCircle, User, Phone, MapPin, CarFront, Mail,
//   ChevronLeft, ChevronRight, Gauge, Fuel, Settings2, Users, Calendar
// } from "lucide-react";
// import { CarListing } from "../../listing-verification/ListingVerification";

// interface Props {
//   open: boolean;
//   onOpenChange: (open: boolean) => void;
//   car: CarListing | null;
//   formatPrice: (price?: number) => string;
// }

// const ListingVerificationDetailsDialog: React.FC<Props> = ({
//   open, onOpenChange, car, formatPrice
// }) => {
//   const [activeImg, setActiveImg] = useState(0);
//   const [brokenImgs, setBrokenImgs] = useState<Record<number, boolean>>({});

//   // Naya car khulne par gallery reset
//   useEffect(() => {
//     setActiveImg(0);
//     setBrokenImgs({});
//   }, [car, open]);

//   if (!car) return null;

//   const c: any = car; // backend ke extra fields ke liye

//   const safeRender = (value: any) => {
//     if (isValidElement(value)) return value;
//     if (value === null || value === undefined || value === "") return "—";
//     if (typeof value === "boolean") return value ? "Yes" : "No";
//     if (typeof value === "object") return value.name || value.label || "—";
//     return String(value);
//   };

//   const formatDate = (d?: string | null) => {
//     if (!d) return "—";
//     const date = new Date(d);
//     return isNaN(date.getTime())
//       ? "—"
//       : date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
//   };

//   const images: string[] = Array.isArray(c.images) ? c.images.filter(Boolean) : [];
//   const total = images.length;

//   const goPrev = () => setActiveImg((i) => (i - 1 + total) % total);
//   const goNext = () => setActiveImg((i) => (i + 1) % total);

//   const isInsuranceExpired = c.insuranceExpiry && new Date(c.insuranceExpiry) < new Date();

//   const brandName = safeRender(c.brand ?? c.make);
//   const modelName = safeRender(c.model);

//   const Row = ({ label, value }: { label: string; value: any }) => (
//     <div className="flex items-center justify-between gap-4 py-2.5 border-b border-slate-100 last:border-0">
//       <span className="text-sm text-slate-500">{label}</span>
//       <span className="text-sm font-semibold text-slate-900 text-right">{safeRender(value)}</span>
//     </div>
//   );

//   const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
//     <section>
//       <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">{title}</h3>
//       <div>{children}</div>
//     </section>
//   );

//   const Highlight = ({ icon: Icon, label, value }: { icon: any; label: string; value: any }) => (
//     <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5">
//       <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
//         <Icon className="h-3.5 w-3.5" /> {label}
//       </div>
//       <div className="mt-0.5 text-sm font-bold text-slate-900">{safeRender(value)}</div>
//     </div>
//   );

//   const scrollbarHide = "[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden";

//   const statusColor: Record<string, string> = {
//     live: "bg-green-100 text-green-700",
//     pending: "bg-amber-100 text-amber-700",
//     rejected: "bg-red-100 text-red-700",
//     sold: "bg-slate-200 text-slate-700",
//   };

//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       <DialogContent className="max-w-5xl max-h-[92vh] p-0 border-none shadow-2xl rounded-2xl flex flex-col overflow-hidden">
//         <DialogTitle className="sr-only">
//           {brandName} {modelName} details
//         </DialogTitle>

//         <div className="flex-1 flex flex-col md:flex-row overflow-hidden min-h-0">

//           {/* LEFT: Gallery + Price + Seller */}
//           <div className={`w-full md:w-[45%] bg-slate-50 border-r border-slate-200 p-5 space-y-4 overflow-y-auto ${scrollbarHide}`}>

//             {/* Main image */}
//             <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-200">
//               {total > 0 && !brokenImgs[activeImg] ? (
//                 <img
//                   key={activeImg}
//                   src={images[activeImg]}
//                   alt={`Car photo ${activeImg + 1}`}
//                   className="h-full w-full object-cover"
//                   onError={() => setBrokenImgs((p) => ({ ...p, [activeImg]: true }))}
//                 />
//               ) : (
//                 <div className="flex h-full w-full flex-col items-center justify-center text-slate-400">
//                   <CarFront className="h-10 w-10 opacity-40 mb-2" />
//                   <span className="text-xs">{total === 0 ? "No images available" : "Image failed to load"}</span>
//                 </div>
//               )}

//               {total > 1 && (
//                 <>
//                   <button
//                     onClick={goPrev}
//                     aria-label="Previous image"
//                     className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-1.5 shadow hover:bg-white"
//                   >
//                     <ChevronLeft className="h-5 w-5 text-slate-800" />
//                   </button>
//                   <button
//                     onClick={goNext}
//                     aria-label="Next image"
//                     className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-1.5 shadow hover:bg-white"
//                   >
//                     <ChevronRight className="h-5 w-5 text-slate-800" />
//                   </button>
//                   <div className="absolute bottom-2 right-2 rounded-full bg-black/60 px-2.5 py-0.5 text-[11px] font-medium text-white">
//                     {activeImg + 1} / {total}
//                   </div>
//                 </>
//               )}
//             </div>

//             {/* Thumbnails */}
//             {total > 1 && (
//               <div className={`flex gap-2 overflow-x-auto pb-1 ${scrollbarHide}`}>
//                 {images.map((src, i) => (
//                   <button
//                     key={i}
//                     onClick={() => setActiveImg(i)}
//                     className={`h-14 w-20 shrink-0 overflow-hidden rounded-md border-2 transition ${
//                       i === activeImg ? "border-blue-600" : "border-transparent opacity-70 hover:opacity-100"
//                     }`}
//                   >
//                     {brokenImgs[i] ? (
//                       <div className="flex h-full w-full items-center justify-center bg-slate-200">
//                         <CarFront className="h-4 w-4 text-slate-400" />
//                       </div>
//                     ) : (
//                       <img
//                         src={src}
//                         alt={`Thumbnail ${i + 1}`}
//                         className="h-full w-full object-cover"
//                         onError={() => setBrokenImgs((p) => ({ ...p, [i]: true }))}
//                       />
//                     )}
//                   </button>
//                 ))}
//               </div>
//             )}

//             {/* Price */}
//             <div className="rounded-xl border border-slate-200 bg-white p-4">
//               <div className="text-xs text-slate-500">Expected Price</div>
//               <div className="mt-1 flex items-center justify-between">
//                 <div className="text-2xl font-bold text-slate-900">₹{formatPrice(c.expectedPrice)}</div>
//                 {c.negotiable && (
//                   <Badge className="bg-blue-100 text-blue-700 border-none text-[10px] font-semibold">Negotiable</Badge>
//                 )}
//               </div>
//             </div>

//             {/* Seller */}
//             <div className="rounded-xl border border-slate-200 bg-white p-4">
//               <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Seller</h3>
//               <div className="space-y-2.5 text-sm">
//                 <div className="flex items-center gap-2.5 text-slate-800">
//                   <User className="h-4 w-4 text-slate-400" />
//                   <span className="font-semibold">{safeRender(c.sellerName)}</span>
//                   {c.sellerType && (
//                     <Badge variant="outline" className="ml-auto text-[10px] capitalize">{c.sellerType}</Badge>
//                   )}
//                 </div>
//                 <div className="flex items-center gap-2.5 text-slate-800">
//                   <Phone className="h-4 w-4 text-slate-400" />
//                   <span>{safeRender(c.sellerMobile)}</span>
//                 </div>
//                 {c.sellerEmail && (
//                   <div className="flex items-center gap-2.5 text-slate-800 break-all">
//                     <Mail className="h-4 w-4 text-slate-400" />
//                     <span>{c.sellerEmail}</span>
//                   </div>
//                 )}
//                 <div className="flex items-center gap-2.5 text-slate-800">
//                   <MapPin className="h-4 w-4 text-slate-400" />
//                   <span>
//                     {[safeRender(c.city), safeRender(c.state)].filter((v) => v !== "—").join(", ") || "—"}
//                     {c.pincode ? ` - ${c.pincode}` : ""}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* RIGHT: Details */}
//           <div className={`w-full md:w-[55%] bg-white p-6 lg:p-8 overflow-y-auto ${scrollbarHide}`}>

//             {/* Title */}
//             <div className="mb-5">
//               <div className="flex flex-wrap items-center gap-2 mb-2">
//                 {c.status && (
//                   <Badge className={`border-none text-[10px] font-semibold uppercase ${statusColor[c.status] || "bg-slate-100 text-slate-700"}`}>
//                     {c.status}
//                   </Badge>
//                 )}
//                 {c.listingType && (
//                   <Badge variant="outline" className="text-[10px] capitalize">{c.listingType}</Badge>
//                 )}
//               </div>
//               <h2 className="text-2xl font-bold text-slate-900">
//                 {c.year} {brandName} {modelName}
//               </h2>
//               <p className="text-sm text-slate-500 mt-0.5">{c.variant || "Standard Variant"}</p>
//             </div>

//             {/* Key highlights */}
//             <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-7">
//               <Highlight icon={Calendar} label="Year" value={c.year} />
//               <Highlight icon={Gauge} label="KM Driven" value={c.kmDriven != null ? `${Number(c.kmDriven).toLocaleString()} km` : null} />
//               <Highlight icon={Fuel} label="Fuel" value={c.fuelType} />
//               <Highlight icon={Settings2} label="Transmission" value={c.transmission} />
//               <Highlight icon={Users} label="Owners" value={c.noOfOwners} />
//               <Highlight icon={CarFront} label="Colour" value={c.color} />
//             </div>

//             <div className="space-y-6">
//               <Section title="Registration">
//                 <Row label="Registration Number" value={c.registrationNumber} />
//                 <Row label="Registration City" value={c.registrationCity} />
//                 <Row label="Registration State" value={c.registrationState} />
//                 <Row label="RC Available" value={c.rcAvailable} />
//                 <Row label="RC Condition" value={c.rcCondition} />
//                 <Row label="Road Tax" value={c.roadTaxPaid} />
//                 <Row label="Duplicate Key" value={c.duplicateKey} />
//                 <Row label="Under Hypothecation" value={c.underHypothecation} />
//               </Section>

//               <Section title="Insurance">
//                 <Row label="Insurance Type" value={c.insuranceType} />
//                 <Row
//                   label="Insurance Expiry"
//                   value={
//                     c.insuranceExpiry ? (
//                       <span className={isInsuranceExpired ? "text-red-600" : ""}>
//                         {formatDate(c.insuranceExpiry)} {isInsuranceExpired && "(Expired)"}
//                       </span>
//                     ) : "—"
//                   }
//                 />
//               </Section>

//               <Section title="Listing">
//                 <Row label="Listed On" value={formatDate(c.createdAt)} />
//                 <Row label="Expires On" value={formatDate(c.listingExpiresAt)} />
//                 <Row label="Days Left" value={c.daysLeft} />
//                 <Row label="Inspection Status" value={c.inspectionStatus} />
//               </Section>

//               {c.description && (
//                 <Section title="Description">
//                   <p className="pt-2 text-sm leading-relaxed text-slate-700 whitespace-pre-line">{c.description}</p>
//                 </Section>
//               )}

//               {c.status === "rejected" && (
//                 <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4">
//                   <XCircle className="h-5 w-5 shrink-0 text-red-500" />
//                   <div>
//                     <div className="text-xs font-bold uppercase text-red-800 mb-0.5">Reason for Rejection</div>
//                     <div className="text-sm text-red-700">{safeRender(c.rejectionReason)}</div>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         <DialogFooter className="p-3 bg-slate-50 border-t">
//           <Button variant="outline" onClick={() => onOpenChange(false)} className="px-8">
//             Close
//           </Button>
//         </DialogFooter>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default ListingVerificationDetailsDialog;