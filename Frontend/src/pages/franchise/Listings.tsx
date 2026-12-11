
// import { useState, useEffect, useCallback } from "react";
// import { useToast } from "@/hooks/use-toast";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogFooter
// } from "@/components/ui/dialog";
// import { Search } from "lucide-react";

// // UI Components from shadcn/ui
// import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
// import { Button } from "@/components/ui/button";
// import { Skeleton } from "@/components/ui/skeleton";
// import {
//   AlertCircle,
//   CheckCircle2,
//   XCircle,
//   Loader2,
//   Clock,
//   Zap,
//   Ban,
//   Handshake,
//   LayoutGrid
// } from "lucide-react";

// // Service Imports
// import {
//   getFranchiseCarListings,
//   approveCarListing,
//   scheduleInspection,
//   assigninspection,
//   getMyinspections,
//   getCompletedInspectionByCarId,
//   rejectCarListing,
//   editFranchiseListing,
//   getCarInquiries,
//   markCarAsSold
// } from "@/services/franchiseService";

// // Child Component Imports
// import ListingVerificationHeader from "../franchise/pages/ListingVerificationHeader";
// import ListingVerificationListingsGrid from "../franchise/pages/ListingVerificationListingsGrid";
// import ListingVerificationDetailsDialog from "../franchise/pages/ListingVerificationDetailsDialog";
// import ListingVerificationReportDialog from "../franchise/pages/ListingVerificationReportDialog";
// import ListingVerificationScheduleDialog from "../franchise/pages/ListingVerificationScheduleDialog";
// import ListingVerificationAssignDialog from "../franchise/pages/ListingVerificationAssignDialog";
// import ListingVerificationApproveDialog from "../franchise/pages/ListingVerificationApproveDialog";
// import ListingVerificationRejectDialog from "../franchise/pages/ListingVerificationRejectDialog";
// import ListingVerificationEditDialog from "../franchise/pages/ListingVerificationEditDialog";
// import ListingVerificationInquiriesDialog from "../franchise/pages/ListingVerificationInquiriesDialog";

// // Interface for a single Car Inquiry
// export interface CarInquiry {
//   _id: string;
//   carId: string;
//   buyerName: string;
//   buyerPhone: string;
//   buyerEmail?: string;
//   buyerMessage?: string;
//   status: string;
//   createdAt: string;
// }

// // Interface for the entire Inquiry API Response
// export interface CarInquiriesResponse {
//   success: boolean;
//   message?: string;
//   car: {
//     make: string;
//     model: string;
//     variant: string;
//     year: number;
//   };
//   totalInquiries: number;
//   inquiries: CarInquiry[];
// }

// // Enhanced CarListing Interface
// export interface CarListing {
//   _id: string;
//   sellerName: string;
//   sellerMobile: string;
//   sellerEmail?: string;
//   city: {
//     _id: string;
//     name: string;
//   };
//   state: {
//     _id: string;
//     name: string;
//   };
//   pincode: string;
//   make: string;
//   model: string;
//   variant?: string;
//   year: number;
//   kmDriven: number;
//   fuelType: string;
//   rejectionReason?: string;
//   approvalRemark?: string;
//   transmission: string;
//   registrationCity: string;
//   registrationNumber: string;
//   noOfOwners: number;
//   color?: string;
//   expectedPrice: number;
//   negotiable: boolean;
//   description?: string;
//   images: string[];
//   inspectionVideo?: string;
//   status: "pending_verification" | "approved" | "live" | "sold" | "rejected";
//   qualityRating?: number;
//   createdAt: string;
//   inspectionStatus: "pending" | "user_accepted" | "scheduled" | "assigned" | "completed" | "rejected" | "user_rejected_schedule";
//   scheduledDate?: string;
//   scheduledTime?: string;
//   userPreferredDate?: string | null;
//   userPreferredTime?: string | null;
//   rescheduleReason?: string | null;
//   assignedinspection?: string;
//   listedBy?: {
//     _id: string;
//     email: string;
//     phone: string;
//   };
//   inspectionReport?: {
//     _id: string;
//     carId: string;
//     inspection?: { _id: string; fullName: string; phone: string; email: string; };
//     inspectionName?: string;
//     odometerReading?: number;
//     exteriorScore?: number;
//     interiorScore?: number;
//     engineMechanicalScore?: number;
//     tyresBrakesScore?: number;
//     tyreCondition?: string;
//     accidentHistory?: string;
//     vinChassisVerified?: boolean;
//     minorIssues?: string;
//     photos?: string[];
//   };
// }

// // Interface for inspection data
// export interface inspection {
//   _id: string;
//   fullName: string;
//   phone: string;
//   email: string;
// }

// // Define the types for your tabs
// export type TabStatus = "pending_verification" | "approved" | "live" | "sold" | "rejected";

// // Configuration for status UI
// export const statusConfig: Record<TabStatus, { label: string; color: string; icon: React.ReactNode }> = {
//   pending_verification: { label: "Pending Verification", color: "bg-yellow-500/20 text-yellow-700 border-yellow-500/30", icon: <Loader2 className="w-3 h-3 animate-spin" /> },
//   approved: { label: "Approved", color: "bg-blue-500/20 text-blue-700 border-blue-500/30", icon: <CheckCircle2 className="w-3 h-3" /> },
//   live: { label: "Live", color: "bg-green-500/20 text-green-700 border-green-500/30", icon: <CheckCircle2 className="w-3 h-3" /> },
//   sold: { label: "Sold", color: "bg-indigo-500/20 text-indigo-700 border-indigo-500/30", icon: <CheckCircle2 className="w-3 h-3" /> },
//   rejected: { label: "Rejected", color: "bg-red-500/20 text-red-700 border-red-500/30", icon: <XCircle className="w-3 h-3" /> },
// };

// const ListingVerification = () => {
//   const { toast } = useToast();

//   const [activeTab, setActiveTab] = useState<TabStatus>("pending_verification");
//   const [listings, setListings] = useState<CarListing[]>([]);
//   const [inspections, setinspections] = useState<inspection[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   // Dialog open/close states
//   const [selectedCar, setSelectedCar] = useState<CarListing | null>(null);
//   const [scheduleOpen, setScheduleOpen] = useState(false);
//   const [assignOpen, setAssignOpen] = useState(false);
//   const [approveOpen, setApproveOpen] = useState(false);
//   const [rejectOpen, setRejectOpen] = useState(false);
//   const [reportOpen, setReportOpen] = useState(false);
//   const [detailsOpen, setDetailsOpen] = useState(false);
//   const [editOpen, setEditOpen] = useState(false);
//   const [inquiriesOpen, setInquiriesOpen] = useState(false);
//   const [soldOpen, setSoldOpen] = useState(false);
//   const [soldPrice, setSoldPrice] = useState<number>(0);
//   const [soldTo, setSoldTo] = useState<string>("");
//   const [selling, setSelling] = useState(false);
//   const [buyerName, setBuyerName] = useState("");
// const [buyerContact, setBuyerContact] = useState("");
// const [buyerIdProofType, setBuyerIdProofType] = useState("Aadhaar");
// // ADD this:
// const [buyerIdProofImage, setBuyerIdProofImage] = useState<File | null>(null);
// const [idProofPreview, setIdProofPreview] = useState<string | null>(null);
// const [paymentMethod, setPaymentMethod] = useState("Cash");
// const [paymentReference, setPaymentReference] = useState("");

//   // Data states for dialogs
//   const [scheduleData, setScheduleData] = useState({ date: "", time: "" });
//   const [selectedinspectionId, setSelectedinspectionId] = useState("");
//   const [qualityRating, setQualityRating] = useState(7);
//   const [reportData, setReportData] = useState<CarListing | null>(null);
//   const [reportLoading, setReportLoading] = useState(false);
//   const [rejectReason, setRejectReason] = useState("");
//   const [editForm, setEditForm] = useState({
//     make: "",
//     model: "",
//     variant: "",
//     year: 0,
//     kmDriven: 0,
//     expectedPrice: 0,
//   });
//   const [carInquiries, setCarInquiries] = useState<CarInquiry[]>([]);
//   const [totalInquiriesCount, setTotalInquiriesCount] = useState(0);
//   const [inquiriesLoading, setInquiriesLoading] = useState(false);

//   const [approving, setApproving] = useState(false);
//   const [rejecting, setRejecting] = useState(false);
//   const [editing, setEditing] = useState(false);

//   // ── Filter states (1st code se liye) ──────────────────
//   const [searchText, setSearchText] = useState("");
//   const [filterMake, setFilterMake] = useState("");
//   const [filterFuel, setFilterFuel] = useState("");
//   const [filterTransmission, setFilterTransmission] = useState("");
//   const [filterMinPrice, setFilterMinPrice] = useState(0);
//   const [filterMaxPrice, setFilterMaxPrice] = useState(5000000);
//   const [filterYear, setFilterYear] = useState("");

//   // --- Header Tab Configuration ---
//   const tabConfig: Record<TabStatus, { label: string; icon: any; activeColor: string }> = {
//     pending_verification: {
//       label: "Pending",
//       icon: Clock,
//       activeColor: "data-[state=active]:bg-yellow-500 data-[state=active]:text-white shadow-yellow-200"
//     },
//     approved: {
//       label: "Approved",
//       icon: CheckCircle2,
//       activeColor: "data-[state=active]:bg-blue-600 data-[state=active]:text-white shadow-blue-200"
//     },
//     live: {
//       label: "Live Ads",
//       icon: Zap,
//       activeColor: "data-[state=active]:bg-green-600 data-[state=active]:text-white shadow-green-200"
//     },
//     rejected: {
//       label: "Rejected",
//       icon: Ban,
//       activeColor: "data-[state=active]:bg-red-600 data-[state=active]:text-white shadow-red-200"
//     },
//     sold: {
//       label: "Sold Out",
//       icon: Handshake,
//       activeColor: "data-[state=active]:bg-indigo-600 data-[state=active]:text-white shadow-indigo-200"
//     },
//   };

//   // --- FIXED ACTION HANDLER ---
// const handleMarkCarSold = async () => {
//   if (!selectedCar || soldPrice <= 0) {
//     toast({ title: "Error", description: "Please enter sold price", variant: "destructive" });
//     return;
//   }
//   if (!buyerName.trim() || !buyerContact.trim()) {
//     toast({ title: "Error", description: "Buyer name and contact are required", variant: "destructive" });
//     return;
//   }
//   setSelling(true);
//   try {
//     // FormData banao — file upload ke liye
//     const formData = new FormData();
//     formData.append("carId", selectedCar._id);
//     formData.append("soldPrice", String(soldPrice));
//     formData.append("buyerName", buyerName);
//     formData.append("buyerContact", buyerContact);
//     formData.append("buyerIdProofType", buyerIdProofType);
//     formData.append("paymentMethod", paymentMethod);
//     if (paymentReference) formData.append("paymentReference", paymentReference);
//     if (soldTo) formData.append("soldTo", soldTo);
//     if (buyerIdProofImage) formData.append("buyerIdProofImage", buyerIdProofImage);

//     const res = await markCarAsSold(formData); // service update bhi karni hogi
//     if (res.success) {
//       toast({ title: "Car marked as SOLD 🎉" });
//       setSoldOpen(false);
//       // Reset all fields
//       setSoldPrice(0);
//       setSoldTo("");
//       setBuyerName("");
//       setBuyerContact("");
//       setBuyerIdProofType("Aadhaar");
//       setBuyerIdProofImage(null);
//       setIdProofPreview(null);
//       setPaymentMethod("Cash");
//       setPaymentReference("");
//       fetchData();
//     } else {
//       throw new Error(res.message);
//     }
//   } catch (error: any) {
//     toast({ title: "Error", description: error.message, variant: "destructive" });
//   } finally {
//     setSelling(false);
//   }
// };

//   // ---------------- FETCH DATA ----------------
//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const listingsRes = await getFranchiseCarListings(activeTab);
//       if (listingsRes.success) {
//         setListings(listingsRes.data || []);
//       } else {
//         throw new Error(listingsRes.message || "Failed to fetch listings");
//       }
//       if (activeTab === "pending_verification") {
//         const inspectionsRes = await getMyinspections();
//         if (inspectionsRes.success) {
//           setinspections(inspectionsRes.data || []);
//         }
//       } else {
//         setinspections([]);
//       }
//     } catch (err: any) {
//       setError(err.message || "Failed to load data.");
//       setListings([]);
//     } finally {
//       setLoading(false);
//     }
//   }, [activeTab]);

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   // ---------------- HELPERS ----------------
//   const getinspectionName = useCallback((id?: string) =>
//     inspections.find(i => i._id === id)?.fullName || "Unassigned", [inspections]);

//   const getinspectionPhone = useCallback((id?: string) =>
//     inspections.find(i => i._id === id)?.phone || "N/A", [inspections]);

//   const formatDate = useCallback((d?: string) =>
//     d ? new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "N/A", []);

//   const formatDateTime = useCallback((dt?: string) => {
//     if (!dt) return "N/A";
//     const date = new Date(dt);
//     return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) +
//       " " +
//       date.toLocaleTimeString("en-IN", { hour: '2-digit', minute: '2-digit', hour12: true });
//   }, []);

//   const formatPrice = useCallback((price?: number) => {
//     if (price === undefined || price === null) return "N/A";
//     return new Intl.NumberFormat("en-IN", {
//       style: "currency",
//       currency: "INR",
//       maximumFractionDigits: 0,
//     }).format(price);
//   }, []);

//   // ---------------- ACTION HANDLERS ----------------
//   const handleViewReport = async (car: CarListing) => {
//     setSelectedCar(car);
//     setReportLoading(true);
//     setReportOpen(true);
//     try {
//       const res = await getCompletedInspectionByCarId(car._id);
//       if (res.success) setReportData(res.data);
//     } catch (error: any) {
//       toast({ title: "Error", description: error.message, variant: "destructive" });
//       setReportOpen(false);
//     } finally {
//       setReportLoading(false);
//     }
//   };

//   const handleScheduleSubmit = async () => {
//     if (!selectedCar || !scheduleData.date || !scheduleData.time) return;
//     try {
//       const res = await scheduleInspection({ carId: selectedCar._id, date: scheduleData.date, time: scheduleData.time });
//       if (res.success) {
//         toast({ title: "Scheduled successfully" });
//         setScheduleOpen(false);
//         fetchData();
//       }
//     } catch (err: any) {
//       toast({ title: "Error", description: err.message, variant: "destructive" });
//     }
//   };

//   const handleAssignSubmit = async () => {
//     if (!selectedCar || !selectedinspectionId) return;
//     try {
//       const res = await assigninspection({ carId: selectedCar._id, inspectionId: selectedinspectionId });
//       if (res.success) {
//         toast({ title: "Assigned successfully" });
//         setAssignOpen(false);
//         fetchData();
//       }
//     } catch (err: any) {
//       toast({ title: "Error", description: err.message, variant: "destructive" });
//     }
//   };

//   const handleApproveGoLive = async (carToApprove: CarListing, rating: number) => {
//     setApproving(true);
//     try {
//       const res = await approveCarListing(carToApprove._id, rating);
//       if (res.success) {
//         toast({ title: "Car is now LIVE! 🚀" });
//         setApproveOpen(false);
//         setReportOpen(false);
//         fetchData();
//       }
//     } catch (err: any) {
//       toast({ title: "Error", description: err.message, variant: "destructive" });
//     } finally {
//       setApproving(false);
//     }
//   };

//   const handleRejectListingSubmit = async () => {
//     if (!selectedCar || !rejectReason.trim()) return;
//     setRejecting(true);
//     try {
//       const res = await rejectCarListing(selectedCar._id, rejectReason);
//       if (res.success) {
//         toast({ title: "Rejected successfully" });
//         setRejectOpen(false);
//         fetchData();
//       }
//     } catch (err: any) {
//       toast({ title: "Error", description: err.message, variant: "destructive" });
//     } finally {
//       setRejecting(false);
//     }
//   };

//   const handleEditSubmit = async () => {
//     if (!selectedCar) return;
//     setEditing(true);
//     try {
//       const res = await editFranchiseListing(selectedCar._id, editForm);
//       if (res.success) {
//         toast({ title: "Updated successfully" });
//         setEditOpen(false);
//         fetchData();
//       }
//     } catch (err: any) {
//       toast({ title: "Error", description: err.message, variant: "destructive" });
//     } finally {
//       setEditing(false);
//     }
//   };

//   const handleViewInquiries = async (car: CarListing) => {
//     setSelectedCar(car);
//     setInquiriesLoading(true);
//     setInquiriesOpen(true);
//     try {
//       const res: CarInquiriesResponse = await getCarInquiries(car._id);
//       if (res.success) {
//         setCarInquiries(res.inquiries || []);
//         setTotalInquiriesCount(res.totalInquiries || 0);
//       }
//     } catch (error: any) {
//       toast({ title: "Error", description: error.message, variant: "destructive" });
//       setInquiriesOpen(false);
//     } finally {
//       setInquiriesLoading(false);
//     }
//   };

//   const openEditDialog = (car: CarListing) => {
//     setSelectedCar(car);
//     setEditForm({
//       make: car.make,
//       model: car.model,
//       variant: car.variant || '',
//       year: car.year,
//       kmDriven: car.kmDriven,
//       expectedPrice: car.expectedPrice,
//     });
//     setEditOpen(true);
//   };

//   const openApproveDialogFromReport = (car: CarListing, avgScore: number) => {
//     setSelectedCar(car);
//     setQualityRating(Math.round(avgScore) || 7);
//     setApproveOpen(true);
//   };

//   // ── Filter logic (1st code se liya, kuch bhi change nahi) ──
//   const filteredListings = listings.filter((car) => {
//     const matchesYear = !filterYear || car.year === Number(filterYear);
//     const search = searchText.toLowerCase();
//     const matchesSearch =
//       !search ||
//       car.sellerName?.toLowerCase().includes(search) ||
//       car.make?.toLowerCase().includes(search) ||
//       car.model?.toLowerCase().includes(search) ||
//       car.registrationNumber?.toLowerCase().includes(search);
//     const matchesMake = !filterMake || car.make === filterMake;
//     const matchesFuel = !filterFuel || car.fuelType === filterFuel;
//     const matchesTransmission = !filterTransmission || car.transmission === filterTransmission;
//     const matchesPrice = car.expectedPrice >= filterMinPrice && car.expectedPrice <= filterMaxPrice;
//     return matchesSearch && matchesMake && matchesFuel && matchesTransmission && matchesPrice && matchesYear;
//   });

//   // Dynamic options from listings
//   const uniqueMakes = [...new Set(listings.map((c) => c.make).filter(Boolean))];
//   const uniqueYears = [...new Set(listings.map((c) => c.year).filter(Boolean))].sort((a, b) => b - a);

//   return (
//     <div className="p-6 max-w-7xl mx-auto space-y-8 bg-slate-50/30 min-h-screen">
//       <ListingVerificationHeader onRefresh={fetchData} />

//       <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as TabStatus)} className="w-full">
//         <div className="flex items-center justify-between mb-4">
//           <label className="text-sm font-black text-slate-400 flex items-center gap-2 uppercase tracking-[0.2em]">
//             <LayoutGrid className="w-4 h-4" /> Listing Workflow
//           </label>
//         </div>

//         {/* ── FILTER BAR (1st code se lia, jaise ka taisa) ── */}
//         <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-3 mb-4">
//           <div className="flex flex-wrap gap-3 items-center">

//             {/* Search */}
//             <div className="relative flex-[2] min-w-[180px]">
//               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
//               <input
//                 type="text"
//                 placeholder="Seller, Make, Model, Reg No..."
//                 value={searchText}
//                 onChange={(e) => setSearchText(e.target.value)}
//                 className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-300"
//               />
//             </div>

//             {/* Make filter */}
//             <select
//               value={filterMake}
//               onChange={(e) => setFilterMake(e.target.value)}
//               className="flex-1 min-w-[120px] py-2 px-3 text-sm border border-slate-200 rounded-xl bg-slate-50"
//             >
//               <option value="">All Makes</option>
//               {uniqueMakes.map((m) => <option key={m}>{m}</option>)}
//             </select>

//             {/* Year filter */}
//             <select
//               value={filterYear}
//               onChange={(e) => setFilterYear(e.target.value)}
//               className="flex-1 min-w-[110px] py-2 px-3 text-sm border border-slate-200 rounded-xl bg-slate-50"
//             >
//               <option value="">All Years</option>
//               {uniqueYears.map((y) => (
//                 <option key={y} value={y}>{y}</option>
//               ))}
//             </select>

//             {/* Fuel filter */}
//             <select
//               value={filterFuel}
//               onChange={(e) => setFilterFuel(e.target.value)}
//               className="flex-1 min-w-[110px] py-2 px-3 text-sm border border-slate-200 rounded-xl bg-slate-50"
//             >
//               <option value="">All Fuels</option>
//               {["Petrol", "Diesel", "CNG", "Electric"].map((f) => <option key={f}>{f}</option>)}
//             </select>

//             {/* Transmission filter */}
//             <select
//               value={filterTransmission}
//               onChange={(e) => setFilterTransmission(e.target.value)}
//               className="flex-1 min-w-[130px] py-2 px-3 text-sm border border-slate-200 rounded-xl bg-slate-50"
//             >
//               <option value="">All Transmission</option>
//               {["Manual", "Automatic"].map((t) => <option key={t}>{t}</option>)}
//             </select>

//             {/* Clear button */}
//             <button
//               onClick={() => {
//                 setSearchText("");
//                 setFilterMake("");
//                 setFilterFuel("");
//                 setFilterTransmission("");
//                 setFilterYear("");
//                 setFilterMinPrice(0);
//                 setFilterMaxPrice(5000000);
//               }}
//               className="py-2 px-4 text-sm border border-slate-200 rounded-xl text-slate-500 hover:bg-slate-50"
//             >
//               Clear
//             </button>
//           </div>

//           {/* Price Range */}
//           <div className="flex flex-wrap items-center gap-3">
//             <span className="text-xs text-slate-500">Price Range:</span>
//             <input
//               type="range" min={0} max={5000000} step={50000}
//               value={filterMinPrice}
//               onChange={(e) => setFilterMinPrice(Number(e.target.value))}
//               className="flex-1 min-w-[100px]"
//             />
//             <input
//               type="range" min={0} max={5000000} step={50000}
//               value={filterMaxPrice}
//               onChange={(e) => setFilterMaxPrice(Number(e.target.value))}
//               className="flex-1 min-w-[100px]"
//             />
//             <span className="text-xs font-medium text-slate-700 bg-slate-100 px-3 py-1 rounded-lg whitespace-nowrap">
//               {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(filterMinPrice)}
//               {" – "}
//               {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(filterMaxPrice)}
//             </span>
//           </div>
//         </div>

//         {/* ── TABS ── */}
//         <TabsList className="bg-white border border-slate-200 h-auto p-1.5 shadow-sm rounded-2xl w-full flex flex-wrap lg:flex-nowrap gap-1">
//           {(Object.keys(tabConfig) as TabStatus[]).map((status) => {
//             const config = tabConfig[status];
//             const Icon = config.icon;
//             return (
//               <TabsTrigger
//                 key={status}
//                 value={status}
//                 className={`
//                   flex-1 flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl transition-all duration-300
//                   text-slate-500 font-bold text-sm hover:bg-slate-50
//                   ${config.activeColor} data-[state=active]:shadow-lg
//                 `}
//               >
//                 <Icon className="w-4 h-4" />
//                 <span className="hidden sm:inline">{config.label}</span>
//                 {activeTab === status && !loading && listings.length > 0 && (
//                   <span className="ml-1 bg-white/20 px-2 py-0.5 rounded-md text-[10px] backdrop-blur-md">
//                     {filteredListings.length}
//                   </span>
//                 )}
//               </TabsTrigger>
//             );
//           })}
//         </TabsList>

//         <TabsContent value={activeTab} className="mt-8 outline-none">
//           <ListingVerificationListingsGrid
//             loading={loading}
//             error={error}
//             listings={filteredListings}
//             activeTab={activeTab}
//             statusConfig={statusConfig}
//             inspections={inspections}
//             getinspectionName={getinspectionName}
//             getinspectionPhone={getinspectionPhone}
//             formatDate={formatDate}
//             formatPrice={formatPrice}
//             onScheduleClick={(car) => { setSelectedCar(car); setScheduleOpen(true); }}
//             onAssignClick={(car) => { setSelectedCar(car); setAssignOpen(true); }}
//             onViewReportClick={handleViewReport}
//             onDetailsClick={(car) => { setSelectedCar(car); setDetailsOpen(true); }}
//             onEditClick={openEditDialog}
//             onRejectClick={(car) => { setSelectedCar(car); setRejectOpen(true); }}
//             onViewInquiriesClick={handleViewInquiries}
//             onMarkSoldClick={(car) => {
//               setSelectedCar(car);
//               setSoldPrice(0);
//               setSoldTo("");
//               setSoldOpen(true);
//             }}
//           />
//         </TabsContent>
//       </Tabs>

//       {/* ── DIALOGS (2nd code se, kuch bhi change nahi) ── */}
//       <ListingVerificationDetailsDialog
//         open={detailsOpen}
//         onOpenChange={setDetailsOpen}
//         car={selectedCar}
//         formatPrice={formatPrice}
//       />

//       <ListingVerificationReportDialog
//         open={reportOpen}
//         onOpenChange={setReportOpen}
//         car={selectedCar}
//         reportData={reportData}
//         reportLoading={reportLoading}
//         formatPrice={formatPrice}
//         onApproveGoLive={openApproveDialogFromReport}
//       />

//       <ListingVerificationScheduleDialog
//         open={scheduleOpen}
//         onOpenChange={setScheduleOpen}
//         selectedCar={selectedCar}
//         scheduleData={scheduleData}
//         onScheduleDataChange={setScheduleData}
//         onSubmit={handleScheduleSubmit}
//       />

//       <ListingVerificationAssignDialog
//         open={assignOpen}
//         onOpenChange={setAssignOpen}
//         selectedCar={selectedCar}
//         selectedinspectionId={selectedinspectionId}
//         oninspectionIdChange={setSelectedinspectionId}
//         onSubmit={handleAssignSubmit}
//       />

//       <ListingVerificationApproveDialog
//         open={approveOpen}
//         onOpenChange={setApproveOpen}
//         selectedCar={selectedCar}
//         qualityRating={qualityRating}
//         onQualityRatingChange={setQualityRating}
//         onSubmit={() => handleApproveGoLive(selectedCar!, qualityRating)}
//         approving={approving}
//       />

//       <ListingVerificationRejectDialog
//         open={rejectOpen}
//         onOpenChange={setRejectOpen}
//         selectedCar={selectedCar}
//         rejectReason={rejectReason}
//         onRejectReasonChange={setRejectReason}
//         onSubmit={handleRejectListingSubmit}
//         rejecting={rejecting}
//       />

//       <ListingVerificationEditDialog
//         open={editOpen}
//         onOpenChange={setEditOpen}
//         selectedCar={selectedCar}
//         editForm={editForm}
//         onEditFormChange={(field, value) => setEditForm(prev => ({ ...prev, [field]: value }))}
//         onSubmit={handleEditSubmit}
//         editing={editing}
//       />

//       <ListingVerificationInquiriesDialog
//         open={inquiriesOpen}
//         onOpenChange={setInquiriesOpen}
//         selectedCar={selectedCar}
//         carInquiries={carInquiries}
//         totalInquiriesCount={totalInquiriesCount}
//         inquiriesLoading={inquiriesLoading}
//         formatDateTime={formatDateTime}
//       />

//       {/* SOLD DIALOG */}
//      {/* SOLD DIALOG */}
// <Dialog open={soldOpen} onOpenChange={(open) => {
//   setSoldOpen(open);
//   if (!open) {
//     // Reset on close
//     setBuyerIdProofImage(null);
//     setIdProofPreview(null);
//   }
// }}>
//   <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
//     <DialogHeader>
//       <DialogTitle className="flex items-center gap-2 text-lg font-bold">
//         <Handshake className="w-5 h-5 text-indigo-600" />
//         Mark Car as Sold
//         {selectedCar && (
//           <span className="ml-auto text-sm font-normal text-slate-500">
//           {typeof selectedCar.make === 'object' ? (selectedCar.make as any)?.name : selectedCar.make}{' '}
// {typeof selectedCar.model === 'object' ? (selectedCar.model as any)?.name : selectedCar.model}{' '}
// ({selectedCar.year})
//           </span>
//         )}
//       </DialogTitle>
//     </DialogHeader>

//     <div className="space-y-4 py-2">
      
//       {/* ── Buyer Info ── */}
//       <div className="bg-slate-50 rounded-xl p-4 space-y-3 border border-slate-100">
//         <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Buyer Details</p>
//         <div className="grid grid-cols-2 gap-3">
//           <div>
//             <label className="text-xs font-semibold text-slate-600 mb-1 block">Buyer Name *</label>
//             <input
//               className="w-full border border-slate-200 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300"
//               value={buyerName}
//               onChange={e => setBuyerName(e.target.value)}
//               placeholder="Full name"
//             />
//           </div>
//           <div>
//             <label className="text-xs font-semibold text-slate-600 mb-1 block">Contact Number *</label>
//             <input
//               className="w-full border border-slate-200 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300"
//               value={buyerContact}
//               onChange={e => setBuyerContact(e.target.value)}
//               placeholder="10-digit mobile"
//               maxLength={10}
//             />
//           </div>
//         </div>
//       </div>

//       {/* ── ID Proof Section (UPDATED) ── */}
//       <div className="bg-slate-50 rounded-xl p-4 space-y-3 border border-slate-100">
//         <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">ID Proof</p>
        
//         {/* ID Proof Type Dropdown */}
//         <div>
//           <label className="text-xs font-semibold text-slate-600 mb-1 block">ID Proof Type *</label>
//           <select
//             className="w-full border border-slate-200 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300"
//             value={buyerIdProofType}
//             onChange={e => setBuyerIdProofType(e.target.value)}
//           >
//             {['Aadhaar', 'Driving Licence', 'Passport', 'Voter ID', 'PAN Card'].map(t => (
//               <option key={t}>{t}</option>
//             ))}
//           </select>
//         </div>

//         {/* ID Proof Image Upload */}
//         <div>
//           <label className="text-xs font-semibold text-slate-600 mb-1 block">
//             Upload {buyerIdProofType} Image
//           </label>
          
//           {/* Drop zone / Upload area */}
//           <label
//             htmlFor="id-proof-upload"
//             className={`
//               flex flex-col items-center justify-center w-full h-32 rounded-xl border-2 border-dashed cursor-pointer transition-all
//               ${idProofPreview
//                 ? "border-indigo-300 bg-indigo-50"
//                 : "border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/50"
//               }
//             `}
//           >
//             {idProofPreview ? (
//               /* Preview Image */
//               <div className="relative w-full h-full flex items-center justify-center p-2">
//                 <img
//                   src={idProofPreview}
//                   alt="ID Proof Preview"
//                   className="max-h-full max-w-full object-contain rounded-lg"
//                 />
//                 {/* Remove button */}
//                 <button
//                   type="button"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     setBuyerIdProofImage(null);
//                     setIdProofPreview(null);
//                   }}
//                   className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600 transition-colors"
//                 >
//                   ×
//                 </button>
//               </div>
//             ) : (
//               /* Upload Prompt */
//               <div className="flex flex-col items-center gap-1.5 text-slate-400">
//                 <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
//                   {/* Upload Icon */}
//                   <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
//                   </svg>
//                 </div>
//                 <span className="text-xs font-medium">Click to upload {buyerIdProofType}</span>
//                 <span className="text-[10px]">JPG, PNG, PDF up to 10MB</span>
//               </div>
//             )}
//             <input
//               id="id-proof-upload"
//               type="file"
//               accept="image/*,application/pdf"
//               className="hidden"
//               onChange={(e) => {
//                 const file = e.target.files?.[0];
//                 if (!file) return;
//                 setBuyerIdProofImage(file);
//                 // Preview only for images
//                 if (file.type.startsWith("image/")) {
//                   const reader = new FileReader();
//                   reader.onload = (ev) => setIdProofPreview(ev.target?.result as string);
//                   reader.readAsDataURL(file);
//                 } else {
//                   // PDF — show filename as preview indicator
//                   setIdProofPreview(null);
//                 }
//               }}
//             />
//           </label>
          
//           {/* PDF filename display */}
//           {buyerIdProofImage && !idProofPreview && (
//             <div className="mt-2 flex items-center gap-2 text-xs text-slate-600 bg-slate-100 rounded-lg px-3 py-2">
//               <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-red-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//               </svg>
//               <span className="truncate">{buyerIdProofImage.name}</span>
//               <button
//                 type="button"
//                 onClick={() => { setBuyerIdProofImage(null); setIdProofPreview(null); }}
//                 className="ml-auto text-red-500 hover:text-red-700 font-bold"
//               >×</button>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* ── Sale Details ── */}
//       <div className="bg-slate-50 rounded-xl p-4 space-y-3 border border-slate-100">
//         <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Sale Details</p>
//         <div>
//           <label className="text-xs font-semibold text-slate-600 mb-1 block">Sold Price (₹) *</label>
//           <input
//             type="number"
//             className="w-full border border-slate-200 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300"
//             value={soldPrice || ""}
//             onChange={e => setSoldPrice(Number(e.target.value))}
//             placeholder="Enter final sale price"
//           />
//         </div>
//         <div className="grid grid-cols-2 gap-3">
//           <div>
//             <label className="text-xs font-semibold text-slate-600 mb-1 block">Payment Method *</label>
//             <select
//               className="w-full border border-slate-200 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300"
//               value={paymentMethod}
//               onChange={e => setPaymentMethod(e.target.value)}
//             >
//               {['Cash', 'Finance/Loan', 'Walk-in Deal', 'Bank Transfer', 'UPI', 'Cheque', 'DD (Demand Draft)'].map(m => (
//                 <option key={m}>{m}</option>
//               ))}
//             </select>
//           </div>
//           <div>
//             <label className="text-xs font-semibold text-slate-600 mb-1 block">Payment Reference</label>
//             <input
//               className="w-full border border-slate-200 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300"
//               value={paymentReference}
//               onChange={e => setPaymentReference(e.target.value)}
//               placeholder="UPI ID / Loan No. etc."
//             />
//           </div>
//         </div>
//       </div>

//     </div>

//     <DialogFooter className="gap-2">
//       <Button variant="outline" onClick={() => setSoldOpen(false)} disabled={selling}>
//         Cancel
//       </Button>
//       <Button
//         onClick={handleMarkCarSold}
//         disabled={selling}
//         className="bg-indigo-600 hover:bg-indigo-700 text-white min-w-[130px]"
//       >
//         {selling ? (
//           <>
//             <Loader2 className="w-4 h-4 mr-2 animate-spin" />
//             Saving...
//           </>
//         ) : (
//           <>
//             <Handshake className="w-4 h-4 mr-2" />
//             Confirm Sold
//           </>
//         )}
//       </Button>
//     </DialogFooter>
//   </DialogContent>
// </Dialog>
//     </div>
//   );
// };

// export default ListingVerification;



// import { useState, useEffect, useCallback } from "react";
// import { useSearchParams } from "react-router-dom";  // ← FIX: URL tab sync
// import { useToast } from "@/hooks/use-toast";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogFooter
// } from "@/components/ui/dialog";
// import { Search } from "lucide-react";

// // UI Components from shadcn/ui
// import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
// import { Button } from "@/components/ui/button";
// import { Skeleton } from "@/components/ui/skeleton";
// import {
//   AlertCircle,
//   CheckCircle2,
//   XCircle,
//   Loader2,
//   Clock,
//   Zap,
//   Ban,
//   Handshake,
//   LayoutGrid
// } from "lucide-react";

// // Service Imports
// import {
//   getFranchiseCarListings,
//   approveCarListing,
//   scheduleInspection,
//   assigninspection,
//   getMyinspections,
//   getCompletedInspectionByCarId,
//   rejectCarListing,
//   editFranchiseListing,
//   getCarInquiries,
//   markCarAsSold
// } from "@/services/franchiseService";

// // Child Component Imports
// import ListingVerificationHeader from "../franchise/pages/ListingVerificationHeader";
// import ListingVerificationListingsGrid from "../franchise/pages/ListingVerificationListingsGrid";
// import ListingVerificationDetailsDialog from "../franchise/pages/ListingVerificationDetailsDialog";
// import ListingVerificationReportDialog from "../franchise/pages/ListingVerificationReportDialog";
// import ListingVerificationScheduleDialog from "../franchise/pages/ListingVerificationScheduleDialog";
// import ListingVerificationAssignDialog from "../franchise/pages/ListingVerificationAssignDialog";
// import ListingVerificationApproveDialog from "../franchise/pages/ListingVerificationApproveDialog";
// import ListingVerificationRejectDialog from "../franchise/pages/ListingVerificationRejectDialog";
// import ListingVerificationEditDialog from "../franchise/pages/ListingVerificationEditDialog";
// import ListingVerificationInquiriesDialog from "../franchise/pages/ListingVerificationInquiriesDialog";

// // ── NEW: Invoice Dialog ──────────────────────────────────────
// import ListingVerificationInvoiceDialog from "../franchise/pages/ListingVerificationInvoiceDialog";

// // Interface for a single Car Inquiry
// export interface CarInquiry {
//   _id: string;
//   carId: string;
//   buyerName: string;
//   buyerPhone: string;
//   buyerEmail?: string;
//   buyerMessage?: string;
//   status: string;
//   createdAt: string;
// }

// // Interface for the entire Inquiry API Response
// export interface CarInquiriesResponse {
//   success: boolean;
//   message?: string;
//   car: {
//     make: string;
//     model: string;
//     variant: string;
//     year: number;
//   };
//   totalInquiries: number;
//   inquiries: CarInquiry[];
// }

// // Enhanced CarListing Interface
// export interface CarListing {
//   _id: string;
//   sellerName: string;
//   sellerMobile: string;
//   sellerEmail?: string;
//   city: { _id: string; name: string; };
//   state: { _id: string; name: string; };
//   pincode: string;
//   make: string;
//   model: string;
//   variant?: string;
//   year: number;
//   kmDriven: number;
//   fuelType: string;
//   rejectionReason?: string;
//   approvalRemark?: string;
//   transmission: string;
//   registrationCity: string;
//   registrationNumber: string;
//   noOfOwners: number;
//   color?: string;
//   expectedPrice: number;
//   negotiable: boolean;
//   description?: string;
//   images: string[];
//   inspectionVideo?: string;
//   status: "pending_verification" | "approved" | "live" | "sold" | "rejected";
//   qualityRating?: number;
//   createdAt: string;
//   inspectionStatus: "pending" | "user_accepted" | "scheduled" | "assigned" | "completed" | "rejected" | "user_rejected_schedule";
//   scheduledDate?: string;
//   scheduledTime?: string;
//   userPreferredDate?: string | null;
//   userPreferredTime?: string | null;
//   rescheduleReason?: string | null;
//   assignedinspection?: string;
//   listedBy?: { _id: string; email: string; phone: string; };
//   inspectionReport?: {
//     _id: string;
//     carId: string;
//     inspection?: { _id: string; fullName: string; phone: string; email: string; };
//     inspectionName?: string;
//     odometerReading?: number;
//     exteriorScore?: number;
//     interiorScore?: number;
//     engineMechanicalScore?: number;
//     tyresBrakesScore?: number;
//     tyreCondition?: string;
//     accidentHistory?: string;
//     vinChassisVerified?: boolean;
//     minorIssues?: string;
//     photos?: string[];
//   };
// }

// // Interface for inspection data
// export interface inspection {
//   _id: string;
//   fullName: string;
//   phone: string;
//   email: string;
// }

// // Define the types for your tabs
// export type TabStatus = "pending_verification" | "approved" | "live" | "sold" | "rejected";

// // Configuration for status UI
// export const statusConfig: Record<TabStatus, { label: string; color: string; icon: React.ReactNode }> = {
//   pending_verification: { label: "Pending Verification", color: "bg-yellow-500/20 text-yellow-700 border-yellow-500/30", icon: <Loader2 className="w-3 h-3 animate-spin" /> },
//   approved:  { label: "Approved",  color: "bg-blue-500/20 text-blue-700 border-blue-500/30",    icon: <CheckCircle2 className="w-3 h-3" /> },
//   live:      { label: "Live",      color: "bg-green-500/20 text-green-700 border-green-500/30", icon: <CheckCircle2 className="w-3 h-3" /> },
//   sold:      { label: "Sold",      color: "bg-indigo-500/20 text-indigo-700 border-indigo-500/30", icon: <CheckCircle2 className="w-3 h-3" /> },
//   rejected:  { label: "Rejected",  color: "bg-red-500/20 text-red-700 border-red-500/30",       icon: <XCircle className="w-3 h-3" /> },
// };

// const ListingVerification = () => {
//   const { toast } = useToast();

//   // ── FIX: Read ?status= from URL to auto-activate the correct tab ──
//   const [searchParams] = useSearchParams();

//   const [activeTab, setActiveTab] = useState<TabStatus>("pending_verification");
//   const [listings, setListings] = useState<CarListing[]>([]);
//   const [inspections, setinspections] = useState<inspection[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   // Dialog open/close states
//   const [selectedCar, setSelectedCar] = useState<CarListing | null>(null);
//   const [scheduleOpen, setScheduleOpen] = useState(false);
//   const [assignOpen, setAssignOpen] = useState(false);
//   const [approveOpen, setApproveOpen] = useState(false);
//   const [rejectOpen, setRejectOpen] = useState(false);
//   const [reportOpen, setReportOpen] = useState(false);
//   const [detailsOpen, setDetailsOpen] = useState(false);
//   const [editOpen, setEditOpen] = useState(false);
//   const [inquiriesOpen, setInquiriesOpen] = useState(false);
//   const [soldOpen, setSoldOpen] = useState(false);

//   // ── NEW: Invoice dialog state ──────────────────────────
//   const [invoiceOpen, setInvoiceOpen] = useState(false);
//   const [invoiceCarId, setInvoiceCarId] = useState<string | null>(null);
//   const [invoiceCarName, setInvoiceCarName] = useState<string>("");

//   const [soldPrice, setSoldPrice] = useState<number>(0);
//   const [soldTo, setSoldTo] = useState<string>("");
//   const [selling, setSelling] = useState(false);
//   const [buyerName, setBuyerName] = useState("");
//   const [buyerContact, setBuyerContact] = useState("");
//   const [buyerIdProofType, setBuyerIdProofType] = useState("Aadhaar");
//   const [buyerIdProofImage, setBuyerIdProofImage] = useState<File | null>(null);
//   const [idProofPreview, setIdProofPreview] = useState<string | null>(null);
//   const [paymentMethod, setPaymentMethod] = useState("Cash");
//   const [paymentReference, setPaymentReference] = useState("");

//   // Data states for dialogs
//   const [scheduleData, setScheduleData] = useState({ date: "", time: "" });
//   const [selectedinspectionId, setSelectedinspectionId] = useState("");
//   const [qualityRating, setQualityRating] = useState(7);
//   const [reportData, setReportData] = useState<CarListing | null>(null);
//   const [reportLoading, setReportLoading] = useState(false);
//   const [rejectReason, setRejectReason] = useState("");
//   const [editForm, setEditForm] = useState({ make: "", model: "", variant: "", year: 0, kmDriven: 0, expectedPrice: 0 });
//   const [carInquiries, setCarInquiries] = useState<CarInquiry[]>([]);
//   const [totalInquiriesCount, setTotalInquiriesCount] = useState(0);
//   const [inquiriesLoading, setInquiriesLoading] = useState(false);
//   const [approving, setApproving] = useState(false);
//   const [rejecting, setRejecting] = useState(false);
//   const [editing, setEditing] = useState(false);

//   // Filter states
//   const [searchText, setSearchText] = useState("");
//   const [filterMake, setFilterMake] = useState("");
//   const [filterFuel, setFilterFuel] = useState("");
//   const [filterTransmission, setFilterTransmission] = useState("");
//   const [filterMinPrice, setFilterMinPrice] = useState(0);
//   const [filterMaxPrice, setFilterMaxPrice] = useState(5000000);
//   const [filterYear, setFilterYear] = useState("");

//   // ── FIX: Read ?status= URL param on mount and when URL changes ──
//   useEffect(() => {
//     const statusParam = searchParams.get("status");
//     const validStatuses: TabStatus[] = ["pending_verification", "approved", "live", "sold", "rejected"];
//     if (statusParam && validStatuses.includes(statusParam as TabStatus)) {
//       setActiveTab(statusParam as TabStatus);
//     }
//   }, [searchParams]);

//   // Tab config
//   const tabConfig: Record<TabStatus, { label: string; icon: any; activeColor: string }> = {
//     pending_verification: {
//       label: "Pending", icon: Clock,
//       activeColor: "data-[state=active]:bg-yellow-500 data-[state=active]:text-white shadow-yellow-200"
//     },
//     approved: {
//       label: "Approved", icon: CheckCircle2,
//       activeColor: "data-[state=active]:bg-blue-600 data-[state=active]:text-white shadow-blue-200"
//     },
//     live: {
//       label: "Live Ads", icon: Zap,
//       activeColor: "data-[state=active]:bg-green-600 data-[state=active]:text-white shadow-green-200"
//     },
//     rejected: {
//       label: "Rejected", icon: Ban,
//       activeColor: "data-[state=active]:bg-red-600 data-[state=active]:text-white shadow-red-200"
//     },
//     sold: {
//       label: "Sold Out", icon: Handshake,
//       activeColor: "data-[state=active]:bg-indigo-600 data-[state=active]:text-white shadow-indigo-200"
//     },
//   };

//   const handleMarkCarSold = async () => {
//     if (!selectedCar || soldPrice <= 0) {
//       toast({ title: "Error", description: "Please enter sold price", variant: "destructive" });
//       return;
//     }
//     if (!buyerName.trim() || !buyerContact.trim()) {
//       toast({ title: "Error", description: "Buyer name and contact are required", variant: "destructive" });
//       return;
//     }
//     setSelling(true);
//     try {
//       const formData = new FormData();
//       formData.append("carId", selectedCar._id);
//       formData.append("soldPrice", String(soldPrice));
//       formData.append("buyerName", buyerName);
//       formData.append("buyerContact", buyerContact);
//       formData.append("buyerIdProofType", buyerIdProofType);
//       formData.append("paymentMethod", paymentMethod);
//       if (paymentReference) formData.append("paymentReference", paymentReference);
//       if (soldTo) formData.append("soldTo", soldTo);
//       if (buyerIdProofImage) formData.append("buyerIdProofImage", buyerIdProofImage);

//       const res = await markCarAsSold(formData);
//       if (res.success) {
//         toast({ title: "Car marked as SOLD 🎉" });
//         setSoldOpen(false);
//         setSoldPrice(0); setSoldTo(""); setBuyerName(""); setBuyerContact("");
//         setBuyerIdProofType("Aadhaar"); setBuyerIdProofImage(null); setIdProofPreview(null);
//         setPaymentMethod("Cash"); setPaymentReference("");
//         fetchData();
//       } else {
//         throw new Error(res.message);
//       }
//     } catch (error: any) {
//       toast({ title: "Error", description: error.message, variant: "destructive" });
//     } finally {
//       setSelling(false);
//     }
//   };

//   const fetchData = useCallback(async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const listingsRes = await getFranchiseCarListings(activeTab);
//       if (listingsRes.success) {
//         setListings(listingsRes.data || []);
//       } else {
//         throw new Error(listingsRes.message || "Failed to fetch listings");
//       }
//       if (activeTab === "pending_verification") {
//         const inspectionsRes = await getMyinspections();
//         if (inspectionsRes.success) setinspections(inspectionsRes.data || []);
//       } else {
//         setinspections([]);
//       }
//     } catch (err: any) {
//       setError(err.message || "Failed to load data.");
//       setListings([]);
//     } finally {
//       setLoading(false);
//     }
//   }, [activeTab]);

//   useEffect(() => { fetchData(); }, [fetchData]);

//   // Helpers
//   const getinspectionName = useCallback((id?: string) =>
//     inspections.find(i => i._id === id)?.fullName || "Unassigned", [inspections]);

//   const getinspectionPhone = useCallback((id?: string) =>
//     inspections.find(i => i._id === id)?.phone || "N/A", [inspections]);

//   const formatDate = useCallback((d?: string) =>
//     d ? new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "N/A", []);

//   const formatDateTime = useCallback((dt?: string) => {
//     if (!dt) return "N/A";
//     const date = new Date(dt);
//     return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) +
//       " " + date.toLocaleTimeString("en-IN", { hour: '2-digit', minute: '2-digit', hour12: true });
//   }, []);

//   const formatPrice = useCallback((price?: number) => {
//     if (price === undefined || price === null) return "N/A";
//     return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);
//   }, []);

//   // Action handlers
//   const handleViewReport = async (car: CarListing) => {
//     setSelectedCar(car);
//     setReportLoading(true);
//     setReportOpen(true);
//     try {
//       const res = await getCompletedInspectionByCarId(car._id);
//       if (res.success) setReportData(res.data);
//     } catch (error: any) {
//       toast({ title: "Error", description: error.message, variant: "destructive" });
//       setReportOpen(false);
//     } finally {
//       setReportLoading(false);
//     }
//   };

//   const handleScheduleSubmit = async () => {
//     if (!selectedCar || !scheduleData.date || !scheduleData.time) return;
//     try {
//       const res = await scheduleInspection({ carId: selectedCar._id, date: scheduleData.date, time: scheduleData.time });
//       if (res.success) { toast({ title: "Scheduled successfully" }); setScheduleOpen(false); fetchData(); }
//     } catch (err: any) {
//       toast({ title: "Error", description: err.message, variant: "destructive" });
//     }
//   };

//   const handleAssignSubmit = async () => {
//     if (!selectedCar || !selectedinspectionId) return;
//     try {
//       const res = await assigninspection({ carId: selectedCar._id, inspectionId: selectedinspectionId });
//       if (res.success) { toast({ title: "Assigned successfully" }); setAssignOpen(false); fetchData(); }
//     } catch (err: any) {
//       toast({ title: "Error", description: err.message, variant: "destructive" });
//     }
//   };

//   const handleApproveGoLive = async (carToApprove: CarListing, rating: number) => {
//     setApproving(true);
//     try {
//       const res = await approveCarListing(carToApprove._id, rating);
//       if (res.success) { toast({ title: "Car is now LIVE! 🚀" }); setApproveOpen(false); setReportOpen(false); fetchData(); }
//     } catch (err: any) {
//       toast({ title: "Error", description: err.message, variant: "destructive" });
//     } finally { setApproving(false); }
//   };

//   const handleRejectListingSubmit = async () => {
//     if (!selectedCar || !rejectReason.trim()) return;
//     setRejecting(true);
//     try {
//       const res = await rejectCarListing(selectedCar._id, rejectReason);
//       if (res.success) { toast({ title: "Rejected successfully" }); setRejectOpen(false); fetchData(); }
//     } catch (err: any) {
//       toast({ title: "Error", description: err.message, variant: "destructive" });
//     } finally { setRejecting(false); }
//   };

//   const handleEditSubmit = async () => {
//     if (!selectedCar) return;
//     setEditing(true);
//     try {
//       const res = await editFranchiseListing(selectedCar._id, editForm);
//       if (res.success) { toast({ title: "Updated successfully" }); setEditOpen(false); fetchData(); }
//     } catch (err: any) {
//       toast({ title: "Error", description: err.message, variant: "destructive" });
//     } finally { setEditing(false); }
//   };

//   const handleViewInquiries = async (car: CarListing) => {
//     setSelectedCar(car);
//     setInquiriesLoading(true);
//     setInquiriesOpen(true);
//     try {
//       const res: CarInquiriesResponse = await getCarInquiries(car._id);
//       if (res.success) { setCarInquiries(res.inquiries || []); setTotalInquiriesCount(res.totalInquiries || 0); }
//     } catch (error: any) {
//       toast({ title: "Error", description: error.message, variant: "destructive" });
//       setInquiriesOpen(false);
//     } finally { setInquiriesLoading(false); }
//   };

//   const openEditDialog = (car: CarListing) => {
//     setSelectedCar(car);
//     setEditForm({ make: car.make, model: car.model, variant: car.variant || '', year: car.year, kmDriven: car.kmDriven, expectedPrice: car.expectedPrice });
//     setEditOpen(true);
//   };

//   const openApproveDialogFromReport = (car: CarListing, avgScore: number) => {
//     setSelectedCar(car);
//     setQualityRating(Math.round(avgScore) || 7);
//     setApproveOpen(true);
//   };

//   // ── NEW: Open invoice dialog ────────────────────────────
//   const handleViewInvoice = (car: CarListing) => {
//     const brandName = typeof car.brand === 'object' ? (car.brand as any)?.name : car.make;
//     const modelName = typeof car.model === 'object' ? (car.model as any)?.name : car.model;
//     setInvoiceCarId(car._id);
//     setInvoiceCarName(`${brandName} ${modelName} ${car.year}`);
//     setInvoiceOpen(true);
//   };

//   // Filter logic
//   const filteredListings = listings.filter((car) => {
//     const matchesYear = !filterYear || car.year === Number(filterYear);
//     const search = searchText.toLowerCase();
//     const matchesSearch = !search ||
//       car.sellerName?.toLowerCase().includes(search) ||
//       car.make?.toLowerCase().includes(search) ||
//       car.model?.toLowerCase().includes(search) ||
//       car.registrationNumber?.toLowerCase().includes(search);
//     const matchesMake = !filterMake || car.make === filterMake;
//     const matchesFuel = !filterFuel || car.fuelType === filterFuel;
//     const matchesTransmission = !filterTransmission || car.transmission === filterTransmission;
//     const matchesPrice = car.expectedPrice >= filterMinPrice && car.expectedPrice <= filterMaxPrice;
//     return matchesSearch && matchesMake && matchesFuel && matchesTransmission && matchesPrice && matchesYear;
//   });

//   const uniqueMakes = [...new Set(listings.map((c) => c.make).filter(Boolean))];
//   const uniqueYears = [...new Set(listings.map((c) => c.year).filter(Boolean))].sort((a, b) => b - a);

//   return (
//     <div className="p-6 max-w-7xl mx-auto space-y-8 bg-slate-50/30 min-h-screen">
//       <ListingVerificationHeader onRefresh={fetchData} />

//       <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as TabStatus)} className="w-full">
//         <div className="flex items-center justify-between mb-4">
//           <label className="text-sm font-black text-slate-400 flex items-center gap-2 uppercase tracking-[0.2em]">
//             <LayoutGrid className="w-4 h-4" /> Listing Workflow
//           </label>
//         </div>

//         {/* Filter Bar */}
//         <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-3 mb-4">
//           <div className="flex flex-wrap gap-3 items-center">
//             <div className="relative flex-[2] min-w-[180px]">
//               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
//               <input
//                 type="text"
//                 placeholder="Seller, Make, Model, Reg No..."
//                 value={searchText}
//                 onChange={(e) => setSearchText(e.target.value)}
//                 className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-300"
//               />
//             </div>
//             <select value={filterMake} onChange={(e) => setFilterMake(e.target.value)}
//               className="flex-1 min-w-[120px] py-2 px-3 text-sm border border-slate-200 rounded-xl bg-slate-50">
//               <option value="">All Makes</option>
//               {uniqueMakes.map((m) => <option key={m}>{m}</option>)}
//             </select>
//             <select value={filterYear} onChange={(e) => setFilterYear(e.target.value)}
//               className="flex-1 min-w-[110px] py-2 px-3 text-sm border border-slate-200 rounded-xl bg-slate-50">
//               <option value="">All Years</option>
//               {uniqueYears.map((y) => <option key={y} value={y}>{y}</option>)}
//             </select>
//             <select value={filterFuel} onChange={(e) => setFilterFuel(e.target.value)}
//               className="flex-1 min-w-[110px] py-2 px-3 text-sm border border-slate-200 rounded-xl bg-slate-50">
//               <option value="">All Fuels</option>
//               {["Petrol", "Diesel", "CNG", "Electric"].map((f) => <option key={f}>{f}</option>)}
//             </select>
//             <select value={filterTransmission} onChange={(e) => setFilterTransmission(e.target.value)}
//               className="flex-1 min-w-[130px] py-2 px-3 text-sm border border-slate-200 rounded-xl bg-slate-50">
//               <option value="">All Transmission</option>
//               {["Manual", "Automatic"].map((t) => <option key={t}>{t}</option>)}
//             </select>
//             <button
//               onClick={() => { setSearchText(""); setFilterMake(""); setFilterFuel(""); setFilterTransmission(""); setFilterYear(""); setFilterMinPrice(0); setFilterMaxPrice(5000000); }}
//               className="py-2 px-4 text-sm border border-slate-200 rounded-xl text-slate-500 hover:bg-slate-50"
//             >Clear</button>
//           </div>
//           <div className="flex flex-wrap items-center gap-3">
//             <span className="text-xs text-slate-500">Price Range:</span>
//             <input type="range" min={0} max={5000000} step={50000} value={filterMinPrice}
//               onChange={(e) => setFilterMinPrice(Number(e.target.value))} className="flex-1 min-w-[100px]" />
//             <input type="range" min={0} max={5000000} step={50000} value={filterMaxPrice}
//               onChange={(e) => setFilterMaxPrice(Number(e.target.value))} className="flex-1 min-w-[100px]" />
//             <span className="text-xs font-medium text-slate-700 bg-slate-100 px-3 py-1 rounded-lg whitespace-nowrap">
//               {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(filterMinPrice)}
//               {" – "}
//               {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(filterMaxPrice)}
//             </span>
//           </div>
//         </div>

//         {/* Tabs */}
//         <TabsList className="bg-white border border-slate-200 h-auto p-1.5 shadow-sm rounded-2xl w-full flex flex-wrap lg:flex-nowrap gap-1">
//           {(Object.keys(tabConfig) as TabStatus[]).map((status) => {
//             const config = tabConfig[status];
//             const Icon = config.icon;
//             return (
//               <TabsTrigger
//                 key={status}
//                 value={status}
//                 className={`
//                   flex-1 flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl transition-all duration-300
//                   text-slate-500 font-bold text-sm hover:bg-slate-50
//                   ${config.activeColor} data-[state=active]:shadow-lg
//                 `}
//               >
//                 <Icon className="w-4 h-4" />
//                 <span className="hidden sm:inline">{config.label}</span>
//                 {activeTab === status && !loading && listings.length > 0 && (
//                   <span className="ml-1 bg-white/20 px-2 py-0.5 rounded-md text-[10px] backdrop-blur-md">
//                     {filteredListings.length}
//                   </span>
//                 )}
//               </TabsTrigger>
//             );
//           })}
//         </TabsList>

//         <TabsContent value={activeTab} className="mt-8 outline-none">
//           <ListingVerificationListingsGrid
//             loading={loading}
//             error={error}
//             listings={filteredListings}
//             activeTab={activeTab}
//             statusConfig={statusConfig}
//             inspections={inspections}
//             getinspectionName={getinspectionName}
//             getinspectionPhone={getinspectionPhone}
//             formatDate={formatDate}
//             formatPrice={formatPrice}
//             onScheduleClick={(car) => { setSelectedCar(car); setScheduleOpen(true); }}
//             onAssignClick={(car) => { setSelectedCar(car); setAssignOpen(true); }}
//             onViewReportClick={handleViewReport}
//             onDetailsClick={(car) => { setSelectedCar(car); setDetailsOpen(true); }}
//             onEditClick={openEditDialog}
//             onRejectClick={(car) => { setSelectedCar(car); setRejectOpen(true); }}
//             onViewInquiriesClick={handleViewInquiries}
//             onMarkSoldClick={(car) => { setSelectedCar(car); setSoldPrice(0); setSoldTo(""); setSoldOpen(true); }}
//             // ── NEW prop ──
//             onViewInvoiceClick={handleViewInvoice}
//           />
//         </TabsContent>
//       </Tabs>

//       {/* ── All Dialogs ── */}
//       <ListingVerificationDetailsDialog
//         open={detailsOpen} onOpenChange={setDetailsOpen}
//         car={selectedCar} formatPrice={formatPrice}
//       />
//       <ListingVerificationReportDialog
//         open={reportOpen} onOpenChange={setReportOpen}
//         car={selectedCar} reportData={reportData} reportLoading={reportLoading}
//         formatPrice={formatPrice} onApproveGoLive={openApproveDialogFromReport}
//       />
//       <ListingVerificationScheduleDialog
//         open={scheduleOpen} onOpenChange={setScheduleOpen}
//         selectedCar={selectedCar} scheduleData={scheduleData}
//         onScheduleDataChange={setScheduleData} onSubmit={handleScheduleSubmit}
//       />
//       <ListingVerificationAssignDialog
//         open={assignOpen} onOpenChange={setAssignOpen}
//         selectedCar={selectedCar} selectedinspectionId={selectedinspectionId}
//         oninspectionIdChange={setSelectedinspectionId} onSubmit={handleAssignSubmit}
//       />
//       <ListingVerificationApproveDialog
//         open={approveOpen} onOpenChange={setApproveOpen}
//         selectedCar={selectedCar} qualityRating={qualityRating}
//         onQualityRatingChange={setQualityRating}
//         onSubmit={() => handleApproveGoLive(selectedCar!, qualityRating)} approving={approving}
//       />
//       <ListingVerificationRejectDialog
//         open={rejectOpen} onOpenChange={setRejectOpen}
//         selectedCar={selectedCar} rejectReason={rejectReason}
//         onRejectReasonChange={setRejectReason} onSubmit={handleRejectListingSubmit} rejecting={rejecting}
//       />
//       <ListingVerificationEditDialog
//         open={editOpen} onOpenChange={setEditOpen}
//         selectedCar={selectedCar} editForm={editForm}
//         onEditFormChange={(field, value) => setEditForm(prev => ({ ...prev, [field]: value }))}
//         onSubmit={handleEditSubmit} editing={editing}
//       />
//       <ListingVerificationInquiriesDialog
//         open={inquiriesOpen} onOpenChange={setInquiriesOpen}
//         selectedCar={selectedCar} carInquiries={carInquiries}
//         totalInquiriesCount={totalInquiriesCount} inquiriesLoading={inquiriesLoading}
//         formatDateTime={formatDateTime}
//       />

//       {/* ── NEW: Invoice Dialog ── */}
//       <ListingVerificationInvoiceDialog
//         open={invoiceOpen}
//         onOpenChange={setInvoiceOpen}
//         carId={invoiceCarId}
//         carName={invoiceCarName}
//       />

//       {/* SOLD DIALOG */}
//       <Dialog open={soldOpen} onOpenChange={(open) => {
//         setSoldOpen(open);
//         if (!open) { setBuyerIdProofImage(null); setIdProofPreview(null); }
//       }}>
//         <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
//           <DialogHeader>
//             <DialogTitle className="flex items-center gap-2 text-lg font-bold">
//               <Handshake className="w-5 h-5 text-indigo-600" />
//               Mark Car as Sold
//               {selectedCar && (
//                 <span className="ml-auto text-sm font-normal text-slate-500">
//                   {typeof selectedCar.make === 'object' ? (selectedCar.make as any)?.name : selectedCar.make}{' '}
//                   {typeof selectedCar.model === 'object' ? (selectedCar.model as any)?.name : selectedCar.model}{' '}
//                   ({selectedCar.year})
//                 </span>
//               )}
//             </DialogTitle>
//           </DialogHeader>

//           <div className="space-y-4 py-2">
//             {/* Buyer Info */}
//             <div className="bg-slate-50 rounded-xl p-4 space-y-3 border border-slate-100">
//               <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Buyer Details</p>
//               <div className="grid grid-cols-2 gap-3">
//                 <div>
//                   <label className="text-xs font-semibold text-slate-600 mb-1 block">Buyer Name *</label>
//                   <input className="w-full border border-slate-200 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                     value={buyerName} onChange={e => setBuyerName(e.target.value)} placeholder="Full name" />
//                 </div>
//                 <div>
//                   <label className="text-xs font-semibold text-slate-600 mb-1 block">Contact Number *</label>
//                   <input className="w-full border border-slate-200 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                     value={buyerContact} onChange={e => setBuyerContact(e.target.value)} placeholder="10-digit mobile" maxLength={10} />
//                 </div>
//               </div>
//             </div>

//             {/* ID Proof */}
//             <div className="bg-slate-50 rounded-xl p-4 space-y-3 border border-slate-100">
//               <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">ID Proof</p>
//               <div>
//                 <label className="text-xs font-semibold text-slate-600 mb-1 block">ID Proof Type *</label>
//                 <select className="w-full border border-slate-200 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                   value={buyerIdProofType} onChange={e => setBuyerIdProofType(e.target.value)}>
//                   {['Aadhaar', 'Driving Licence', 'Passport', 'Voter ID', 'PAN Card'].map(t => <option key={t}>{t}</option>)}
//                 </select>
//               </div>
//               <div>
//                 <label className="text-xs font-semibold text-slate-600 mb-1 block">Upload {buyerIdProofType} Image</label>
//                 <label htmlFor="id-proof-upload"
//                   className={`flex flex-col items-center justify-center w-full h-32 rounded-xl border-2 border-dashed cursor-pointer transition-all ${
//                     idProofPreview ? "border-indigo-300 bg-indigo-50" : "border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/50"}`}>
//                   {idProofPreview ? (
//                     <div className="relative w-full h-full flex items-center justify-center p-2">
//                       <img src={idProofPreview} alt="ID Proof Preview" className="max-h-full max-w-full object-contain rounded-lg" />
//                       <button type="button" onClick={(e) => { e.preventDefault(); setBuyerIdProofImage(null); setIdProofPreview(null); }}
//                         className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600">×</button>
//                     </div>
//                   ) : (
//                     <div className="flex flex-col items-center gap-1.5 text-slate-400">
//                       <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
//                         <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
//                         </svg>
//                       </div>
//                       <span className="text-xs font-medium">Click to upload {buyerIdProofType}</span>
//                       <span className="text-[10px]">JPG, PNG, PDF up to 10MB</span>
//                     </div>
//                   )}
//                   <input id="id-proof-upload" type="file" accept="image/*,application/pdf" className="hidden"
//                     onChange={(e) => {
//                       const file = e.target.files?.[0];
//                       if (!file) return;
//                       setBuyerIdProofImage(file);
//                       if (file.type.startsWith("image/")) {
//                         const reader = new FileReader();
//                         reader.onload = (ev) => setIdProofPreview(ev.target?.result as string);
//                         reader.readAsDataURL(file);
//                       } else { setIdProofPreview(null); }
//                     }} />
//                 </label>
//                 {buyerIdProofImage && !idProofPreview && (
//                   <div className="mt-2 flex items-center gap-2 text-xs text-slate-600 bg-slate-100 rounded-lg px-3 py-2">
//                     <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-red-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                     </svg>
//                     <span className="truncate">{buyerIdProofImage.name}</span>
//                     <button type="button" onClick={() => { setBuyerIdProofImage(null); setIdProofPreview(null); }} className="ml-auto text-red-500 hover:text-red-700 font-bold">×</button>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* Sale Details */}
//             <div className="bg-slate-50 rounded-xl p-4 space-y-3 border border-slate-100">
//               <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Sale Details</p>
//               <div>
//                 <label className="text-xs font-semibold text-slate-600 mb-1 block">Sold Price (₹) *</label>
//                 <input type="number" className="w-full border border-slate-200 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                   value={soldPrice || ""} onChange={e => setSoldPrice(Number(e.target.value))} placeholder="Enter final sale price" />
//               </div>
//               <div className="grid grid-cols-2 gap-3">
//                 <div>
//                   <label className="text-xs font-semibold text-slate-600 mb-1 block">Payment Method *</label>
//                   <select className="w-full border border-slate-200 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                     value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)}>
//                     {['Cash', 'Finance/Loan', 'Walk-in Deal', 'Bank Transfer', 'UPI', 'Cheque', 'DD (Demand Draft)'].map(m => <option key={m}>{m}</option>)}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="text-xs font-semibold text-slate-600 mb-1 block">Payment Reference</label>
//                   <input className="w-full border border-slate-200 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300"
//                     value={paymentReference} onChange={e => setPaymentReference(e.target.value)} placeholder="UPI ID / Loan No. etc." />
//                 </div>
//               </div>
//             </div>
//           </div>

//           <DialogFooter className="gap-2">
//             <Button variant="outline" onClick={() => setSoldOpen(false)} disabled={selling}>Cancel</Button>
//             <Button onClick={handleMarkCarSold} disabled={selling} className="bg-indigo-600 hover:bg-indigo-700 text-white min-w-[130px]">
//               {selling ? (<><Loader2 className="w-4 h-4 mr-2 animate-spin" />Saving...</>) : (<><Handshake className="w-4 h-4 mr-2" />Confirm Sold</>)}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// };

// export default ListingVerification;

import { useState, useEffect, useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from "@/components/ui/dialog";
import { Search } from "lucide-react";

// UI Components from shadcn/ui
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  XCircle,
  Loader2,
  Clock,
  Zap,
  Ban,
  Handshake,
  LayoutGrid
} from "lucide-react";

// Service Imports
import {
  getFranchiseCarListings,
  approveCarListing,
  scheduleInspection,
  assigninspection,
  getMyinspections,
  getCompletedInspectionByCarId,
  rejectCarListing,
  editFranchiseListing,
  getCarInquiries,
  markCarAsSold
} from "@/services/franchiseService";

// Child Component Imports
import ListingVerificationHeader from "../franchise/pages/ListingVerificationHeader";
import ListingVerificationListingsGrid from "../franchise/pages/ListingVerificationListingsGrid";
import ListingVerificationDetailsDialog from "../franchise/pages/ListingVerificationDetailsDialog";
import ListingVerificationReportDialog from "../franchise/pages/ListingVerificationReportDialog";
import ListingVerificationScheduleDialog from "../franchise/pages/ListingVerificationScheduleDialog";
import ListingVerificationAssignDialog from "../franchise/pages/ListingVerificationAssignDialog";
import ListingVerificationApproveDialog from "../franchise/pages/ListingVerificationApproveDialog";
import ListingVerificationRejectDialog from "../franchise/pages/ListingVerificationRejectDialog";
import ListingVerificationEditDialog from "../franchise/pages/ListingVerificationEditDialog";
import ListingVerificationInquiriesDialog from "../franchise/pages/ListingVerificationInquiriesDialog";
import ListingVerificationInvoiceDialog from "../franchise/pages/ListingVerificationInvoiceDialog";

// Interface for a single Car Inquiry
export interface CarInquiry {
  _id: string;
  carId: string;
  buyerName: string;
  buyerPhone: string;
  buyerEmail?: string;
  buyerMessage?: string;
  status: string;
  createdAt: string;
}

// Interface for the entire Inquiry API Response
export interface CarInquiriesResponse {
  success: boolean;
  message?: string;
  car: {
    make: string;
    model: string;
    variant: string;
    year: number;
  };
  totalInquiries: number;
  inquiries: CarInquiry[];
}

// Enhanced CarListing Interface
export interface CarListing {
  _id: string;
  sellerName: string;
  sellerMobile: string;
  sellerEmail?: string;
  city: { _id: string; name: string; };
  state: { _id: string; name: string; };
  pincode: string;
  make: string;
  model: string;
  brand?: { _id: string; name: string } | string; // raw API field (kept for reference)
  variant?: string;
  year: number;
  kmDriven: number;
  fuelType: string;
  rejectionReason?: string;
  approvalRemark?: string;
  transmission: string;
  registrationCity: string;
  registrationNumber: string;
  noOfOwners: number;
  color?: string;
  expectedPrice: number;
  negotiable: boolean;
  description?: string;
  images: string[];
  inspectionVideo?: string;
  status: "pending_verification" | "approved" | "live" | "sold" | "rejected";
  qualityRating?: number;
  createdAt: string;
  inspectionStatus: "pending" | "user_accepted" | "scheduled" | "assigned" | "completed" | "rejected" | "user_rejected_schedule";
  scheduledDate?: string;
  scheduledTime?: string;
  userPreferredDate?: string | null;
  userPreferredTime?: string | null;
  rescheduleReason?: string | null;
  assignedinspection?: string;
  listedBy?: { _id: string; email: string; phone: string; };
  inspectionReport?: {
    _id: string;
    carId: string;
    inspection?: { _id: string; fullName: string; phone: string; email: string; };
    inspectionName?: string;
    odometerReading?: number;
    exteriorScore?: number;
    interiorScore?: number;
    engineMechanicalScore?: number;
    tyresBrakesScore?: number;
    tyreCondition?: string;
    accidentHistory?: string;
    vinChassisVerified?: boolean;
    minorIssues?: string;
    photos?: string[];
  };
}

// Interface for inspection data
export interface inspection {
  _id: string;
  fullName: string;
  phone: string;
  email: string;
}

// Define the types for your tabs
export type TabStatus = "pending_verification" | "approved" | "live" | "sold" | "rejected";

// Configuration for status UI
export const statusConfig: Record<TabStatus, { label: string; color: string; icon: React.ReactNode }> = {
  pending_verification: { label: "Pending Verification", color: "bg-yellow-500/20 text-yellow-700 border-yellow-500/30", icon: <Loader2 className="w-3 h-3 animate-spin" /> },
  approved:  { label: "Approved",  color: "bg-blue-500/20 text-blue-700 border-blue-500/30",    icon: <CheckCircle2 className="w-3 h-3" /> },
  live:      { label: "Live",      color: "bg-green-500/20 text-green-700 border-green-500/30", icon: <CheckCircle2 className="w-3 h-3" /> },
  sold:      { label: "Sold",      color: "bg-indigo-500/20 text-indigo-700 border-indigo-500/30", icon: <CheckCircle2 className="w-3 h-3" /> },
  rejected:  { label: "Rejected",  color: "bg-red-500/20 text-red-700 border-red-500/30",       icon: <XCircle className="w-3 h-3" /> },
};

// ── Price slider constants ──────────────────────────────────
const MIN_SLIDER_MAX = 5000000;  // slider ki minimum upper range (50 lakh)
const PRICE_STEP = 50000;

const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

// ── API se aaya data normalize karo: brand/model objects -> strings ──
const normalizeListing = (c: any): CarListing => {
  const makeName =
    c?.make && typeof c.make === "object" ? c.make?.name
    : c?.make ? c.make
    : c?.brand && typeof c.brand === "object" ? c.brand?.name
    : c?.brand ?? "";

  const modelName = c?.model && typeof c.model === "object" ? c.model?.name : c?.model ?? "";

  return {
    ...c,
    make: makeName,
    model: modelName,
    expectedPrice: Number(c?.expectedPrice) || 0,
  };
};

const ListingVerification = () => {
  const { toast } = useToast();

  // Read ?status= from URL to auto-activate the correct tab
  const [searchParams] = useSearchParams();

  const [activeTab, setActiveTab] = useState<TabStatus>("pending_verification");
  const [listings, setListings] = useState<CarListing[]>([]);
  const [inspections, setinspections] = useState<inspection[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Dialog open/close states
  const [selectedCar, setSelectedCar] = useState<CarListing | null>(null);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [assignOpen, setAssignOpen] = useState(false);
  const [approveOpen, setApproveOpen] = useState(false);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [inquiriesOpen, setInquiriesOpen] = useState(false);
  const [soldOpen, setSoldOpen] = useState(false);

  // Invoice dialog state
  const [invoiceOpen, setInvoiceOpen] = useState(false);
  const [invoiceCarId, setInvoiceCarId] = useState<string | null>(null);
  const [invoiceCarName, setInvoiceCarName] = useState<string>("");

  const [soldPrice, setSoldPrice] = useState<number>(0);
  const [soldTo, setSoldTo] = useState<string>("");
  const [selling, setSelling] = useState(false);
  const [buyerName, setBuyerName] = useState("");
  const [buyerContact, setBuyerContact] = useState("");
  const [buyerIdProofType, setBuyerIdProofType] = useState("Aadhaar");
  const [buyerIdProofImage, setBuyerIdProofImage] = useState<File | null>(null);
  const [idProofPreview, setIdProofPreview] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [paymentReference, setPaymentReference] = useState("");

  // Data states for dialogs
  const [scheduleData, setScheduleData] = useState({ date: "", time: "" });
  const [selectedinspectionId, setSelectedinspectionId] = useState("");
  const [qualityRating, setQualityRating] = useState(7);
  const [reportData, setReportData] = useState<CarListing | null>(null);
  const [reportLoading, setReportLoading] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [editForm, setEditForm] = useState({ make: "", model: "", variant: "", year: 0, kmDriven: 0, expectedPrice: 0 });
  const [carInquiries, setCarInquiries] = useState<CarInquiry[]>([]);
  const [totalInquiriesCount, setTotalInquiriesCount] = useState(0);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);
  const [approving, setApproving] = useState(false);
  const [rejecting, setRejecting] = useState(false);
  const [editing, setEditing] = useState(false);

  // Filter states
  const [searchText, setSearchText] = useState("");
  const [filterMake, setFilterMake] = useState("");
  const [filterFuel, setFilterFuel] = useState("");
  const [filterTransmission, setFilterTransmission] = useState("");
  const [filterYear, setFilterYear] = useState("");

  // ── FIX: Price filter ──
  // null  => user ne touch nahi kiya => koi limit nahi lagegi
  // number => user ne slider hilaya => us value tak filter
  const [filterMinPrice, setFilterMinPrice] = useState<number | null>(null);
  const [filterMaxPrice, setFilterMaxPrice] = useState<number | null>(null);

  // Slider ki upper range listings ke hisaab se (kam se kam 50 lakh)
  const sliderMax = useMemo(() => {
    const highest = Math.max(0, ...listings.map((l) => l.expectedPrice || 0));
    const base = Math.max(MIN_SLIDER_MAX, highest);
    return Math.ceil(base / PRICE_STEP) * PRICE_STEP;
  }, [listings]);

  const minPriceValue = filterMinPrice ?? 0;
  const maxPriceValue = filterMaxPrice ?? sliderMax;

  // Read ?status= URL param on mount and when URL changes
  useEffect(() => {
    const statusParam = searchParams.get("status");
    const validStatuses: TabStatus[] = ["pending_verification", "approved", "live", "sold", "rejected"];
    if (statusParam && validStatuses.includes(statusParam as TabStatus)) {
      setActiveTab(statusParam as TabStatus);
    }
  }, [searchParams]);

  // Tab config
  const tabConfig: Record<TabStatus, { label: string; icon: any; activeColor: string }> = {
    pending_verification: {
      label: "Pending", icon: Clock,
      activeColor: "data-[state=active]:bg-yellow-500 data-[state=active]:text-white shadow-yellow-200"
    },
    approved: {
      label: "Approved", icon: CheckCircle2,
      activeColor: "data-[state=active]:bg-blue-600 data-[state=active]:text-white shadow-blue-200"
    },
    live: {
      label: "Live Ads", icon: Zap,
      activeColor: "data-[state=active]:bg-green-600 data-[state=active]:text-white shadow-green-200"
    },
    rejected: {
      label: "Rejected", icon: Ban,
      activeColor: "data-[state=active]:bg-red-600 data-[state=active]:text-white shadow-red-200"
    },
    sold: {
      label: "Sold Out", icon: Handshake,
      activeColor: "data-[state=active]:bg-indigo-600 data-[state=active]:text-white shadow-indigo-200"
    },
  };

  const resetFilters = () => {
    setSearchText("");
    setFilterMake("");
    setFilterFuel("");
    setFilterTransmission("");
    setFilterYear("");
    setFilterMinPrice(null);
    setFilterMaxPrice(null);
  };

  const handleMarkCarSold = async () => {
    if (!selectedCar || soldPrice <= 0) {
      toast({ title: "Error", description: "Please enter sold price", variant: "destructive" });
      return;
    }
    if (!buyerName.trim() || !buyerContact.trim()) {
      toast({ title: "Error", description: "Buyer name and contact are required", variant: "destructive" });
      return;
    }
    setSelling(true);
    try {
      const formData = new FormData();
      formData.append("carId", selectedCar._id);
      formData.append("soldPrice", String(soldPrice));
      formData.append("buyerName", buyerName);
      formData.append("buyerContact", buyerContact);
      formData.append("buyerIdProofType", buyerIdProofType);
      formData.append("paymentMethod", paymentMethod);
      if (paymentReference) formData.append("paymentReference", paymentReference);
      if (soldTo) formData.append("soldTo", soldTo);
      if (buyerIdProofImage) formData.append("buyerIdProofImage", buyerIdProofImage);

      const res = await markCarAsSold(formData);
      if (res.success) {
        toast({ title: "Car marked as SOLD 🎉" });
        setSoldOpen(false);
        setSoldPrice(0); setSoldTo(""); setBuyerName(""); setBuyerContact("");
        setBuyerIdProofType("Aadhaar"); setBuyerIdProofImage(null); setIdProofPreview(null);
        setPaymentMethod("Cash"); setPaymentReference("");
        fetchData();
      } else {
        throw new Error(res.message);
      }
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } finally {
      setSelling(false);
    }
  };

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const listingsRes = await getFranchiseCarListings(activeTab);
      if (listingsRes.success) {
        // ── FIX: brand/model objects ko strings mein normalize karo ──
        setListings((listingsRes.data || []).map(normalizeListing));
      } else {
        throw new Error(listingsRes.message || "Failed to fetch listings");
      }
      if (activeTab === "pending_verification") {
        const inspectionsRes = await getMyinspections();
        if (inspectionsRes.success) setinspections(inspectionsRes.data || []);
      } else {
        setinspections([]);
      }
    } catch (err: any) {
      setError(err.message || "Failed to load data.");
      setListings([]);
    } finally {
      setLoading(false);
    }
  }, [activeTab]);

  useEffect(() => { fetchData(); }, [fetchData]);

  // Helpers
  const getinspectionName = useCallback((id?: string) =>
    inspections.find(i => i._id === id)?.fullName || "Unassigned", [inspections]);

  const getinspectionPhone = useCallback((id?: string) =>
    inspections.find(i => i._id === id)?.phone || "N/A", [inspections]);

  const formatDate = useCallback((d?: string) =>
    d ? new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "N/A", []);

  const formatDateTime = useCallback((dt?: string) => {
    if (!dt) return "N/A";
    const date = new Date(dt);
    return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) +
      " " + date.toLocaleTimeString("en-IN", { hour: '2-digit', minute: '2-digit', hour12: true });
  }, []);

  const formatPrice = useCallback((price?: number) => {
    if (price === undefined || price === null) return "N/A";
    return formatINR(price);
  }, []);

  // Action handlers
  const handleViewReport = async (car: CarListing) => {
    setSelectedCar(car);
    setReportLoading(true);
    setReportOpen(true);
    try {
      const res = await getCompletedInspectionByCarId(car._id);
      if (res.success) setReportData(res.data);
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
      setReportOpen(false);
    } finally {
      setReportLoading(false);
    }
  };

  const handleScheduleSubmit = async () => {
    if (!selectedCar || !scheduleData.date || !scheduleData.time) return;
    try {
      const res = await scheduleInspection({ carId: selectedCar._id, date: scheduleData.date, time: scheduleData.time });
      if (res.success) { toast({ title: "Scheduled successfully" }); setScheduleOpen(false); fetchData(); }
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    }
  };

  const handleAssignSubmit = async () => {
    if (!selectedCar || !selectedinspectionId) return;
    try {
      const res = await assigninspection({ carId: selectedCar._id, inspectionId: selectedinspectionId });
      if (res.success) { toast({ title: "Assigned successfully" }); setAssignOpen(false); fetchData(); }
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    }
  };

  const handleApproveGoLive = async (carToApprove: CarListing, rating: number) => {
    setApproving(true);
    try {
      const res = await approveCarListing(carToApprove._id, rating);
      if (res.success) { toast({ title: "Car is now LIVE! 🚀" }); setApproveOpen(false); setReportOpen(false); fetchData(); }
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally { setApproving(false); }
  };

  const handleRejectListingSubmit = async () => {
    if (!selectedCar || !rejectReason.trim()) return;
    setRejecting(true);
    try {
      const res = await rejectCarListing(selectedCar._id, rejectReason);
      if (res.success) { toast({ title: "Rejected successfully" }); setRejectOpen(false); fetchData(); }
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally { setRejecting(false); }
  };

  const handleEditSubmit = async () => {
    if (!selectedCar) return;
    setEditing(true);
    try {
      const res = await editFranchiseListing(selectedCar._id, editForm);
      if (res.success) { toast({ title: "Updated successfully" }); setEditOpen(false); fetchData(); }
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally { setEditing(false); }
  };

  const handleViewInquiries = async (car: CarListing) => {
    setSelectedCar(car);
    setInquiriesLoading(true);
    setInquiriesOpen(true);
    try {
      const res: CarInquiriesResponse = await getCarInquiries(car._id);
      if (res.success) { setCarInquiries(res.inquiries || []); setTotalInquiriesCount(res.totalInquiries || 0); }
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
      setInquiriesOpen(false);
    } finally { setInquiriesLoading(false); }
  };

  const openEditDialog = (car: CarListing) => {
    setSelectedCar(car);
    setEditForm({ make: car.make, model: car.model, variant: car.variant || '', year: car.year, kmDriven: car.kmDriven, expectedPrice: car.expectedPrice });
    setEditOpen(true);
  };

  const openApproveDialogFromReport = (car: CarListing, avgScore: number) => {
    setSelectedCar(car);
    setQualityRating(Math.round(avgScore) || 7);
    setApproveOpen(true);
  };

  // Open invoice dialog (make/model ab already strings hain)
  const handleViewInvoice = (car: CarListing) => {
    setInvoiceCarId(car._id);
    setInvoiceCarName(`${car.make} ${car.model} ${car.year}`);
    setInvoiceOpen(true);
  };

  // Filter logic
  const filteredListings = listings.filter((car) => {
    const matchesYear = !filterYear || car.year === Number(filterYear);
    const search = searchText.toLowerCase();
    const matchesSearch = !search ||
      car.sellerName?.toLowerCase().includes(search) ||
      car.make?.toLowerCase().includes(search) ||
      car.model?.toLowerCase().includes(search) ||
      car.registrationNumber?.toLowerCase().includes(search);
    const matchesMake = !filterMake || car.make === filterMake;
    const matchesFuel = !filterFuel || car.fuelType === filterFuel;
    const matchesTransmission = !filterTransmission || car.transmission === filterTransmission;

    // ── FIX: price filter tabhi lagega jab user ne slider change kiya ho ──
    const matchesMinPrice = filterMinPrice === null || car.expectedPrice >= filterMinPrice;
    const matchesMaxPrice = filterMaxPrice === null || car.expectedPrice <= filterMaxPrice;

    return matchesSearch && matchesMake && matchesFuel && matchesTransmission &&
      matchesMinPrice && matchesMaxPrice && matchesYear;
  });

  const uniqueMakes = [...new Set(listings.map((c) => c.make).filter(Boolean))];
  const uniqueYears = [...new Set(listings.map((c) => c.year).filter(Boolean))].sort((a, b) => b - a);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 bg-slate-50/30 min-h-screen">
      <ListingVerificationHeader onRefresh={fetchData} />

      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as TabStatus)} className="w-full">
        <div className="flex items-center justify-between mb-4">
          <label className="text-sm font-black text-slate-400 flex items-center gap-2 uppercase tracking-[0.2em]">
            <LayoutGrid className="w-4 h-4" /> Listing Workflow
          </label>
        </div>

        {/* Filter Bar */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-3 mb-4">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="relative flex-[2] min-w-[180px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Seller, Make, Model, Reg No..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>
            <select value={filterMake} onChange={(e) => setFilterMake(e.target.value)}
              className="flex-1 min-w-[120px] py-2 px-3 text-sm border border-slate-200 rounded-xl bg-slate-50">
              <option value="">All Makes</option>
              {uniqueMakes.map((m) => <option key={m}>{m}</option>)}
            </select>
            <select value={filterYear} onChange={(e) => setFilterYear(e.target.value)}
              className="flex-1 min-w-[110px] py-2 px-3 text-sm border border-slate-200 rounded-xl bg-slate-50">
              <option value="">All Years</option>
              {uniqueYears.map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
            <select value={filterFuel} onChange={(e) => setFilterFuel(e.target.value)}
              className="flex-1 min-w-[110px] py-2 px-3 text-sm border border-slate-200 rounded-xl bg-slate-50">
              <option value="">All Fuels</option>
              {["Petrol", "Diesel", "CNG", "Electric"].map((f) => <option key={f}>{f}</option>)}
            </select>
            <select value={filterTransmission} onChange={(e) => setFilterTransmission(e.target.value)}
              className="flex-1 min-w-[130px] py-2 px-3 text-sm border border-slate-200 rounded-xl bg-slate-50">
              <option value="">All Transmission</option>
              {["Manual", "Automatic"].map((t) => <option key={t}>{t}</option>)}
            </select>
            <button
              onClick={resetFilters}
              className="py-2 px-4 text-sm border border-slate-200 rounded-xl text-slate-500 hover:bg-slate-50"
            >Clear</button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs text-slate-500">Price Range:</span>
            <input type="range" min={0} max={sliderMax} step={PRICE_STEP} value={minPriceValue}
              onChange={(e) => {
                const v = Number(e.target.value);
                setFilterMinPrice(v === 0 ? null : v);
              }}
              className="flex-1 min-w-[100px]" />
            <input type="range" min={0} max={sliderMax} step={PRICE_STEP} value={maxPriceValue}
              onChange={(e) => {
                const v = Number(e.target.value);
                setFilterMaxPrice(v >= sliderMax ? null : v);
              }}
              className="flex-1 min-w-[100px]" />
            <span className="text-xs font-medium text-slate-700 bg-slate-100 px-3 py-1 rounded-lg whitespace-nowrap">
              {formatINR(minPriceValue)}
              {" – "}
              {formatINR(maxPriceValue)}
            </span>
          </div>
        </div>

        {/* Tabs */}
        <TabsList className="bg-white border border-slate-200 h-auto p-1.5 shadow-sm rounded-2xl w-full flex flex-wrap lg:flex-nowrap gap-1">
          {(Object.keys(tabConfig) as TabStatus[]).map((status) => {
            const config = tabConfig[status];
            const Icon = config.icon;
            return (
              <TabsTrigger
                key={status}
                value={status}
                className={`
                  flex-1 flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl transition-all duration-300
                  text-slate-500 font-bold text-sm hover:bg-slate-50
                  ${config.activeColor} data-[state=active]:shadow-lg
                `}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{config.label}</span>
                {activeTab === status && !loading && listings.length > 0 && (
                  <span className="ml-1 bg-white/20 px-2 py-0.5 rounded-md text-[10px] backdrop-blur-md">
                    {filteredListings.length}
                  </span>
                )}
              </TabsTrigger>
            );
          })}
        </TabsList>

        <TabsContent value={activeTab} className="mt-8 outline-none">
          <ListingVerificationListingsGrid
            loading={loading}
            error={error}
            listings={filteredListings}
            activeTab={activeTab}
            statusConfig={statusConfig}
            inspections={inspections}
            getinspectionName={getinspectionName}
            getinspectionPhone={getinspectionPhone}
            formatDate={formatDate}
            formatPrice={formatPrice}
            onScheduleClick={(car) => { setSelectedCar(car); setScheduleOpen(true); }}
            onAssignClick={(car) => { setSelectedCar(car); setAssignOpen(true); }}
            onViewReportClick={handleViewReport}
            onDetailsClick={(car) => { setSelectedCar(car); setDetailsOpen(true); }}
            onEditClick={openEditDialog}
            onRejectClick={(car) => { setSelectedCar(car); setRejectOpen(true); }}
            onViewInquiriesClick={handleViewInquiries}
            onMarkSoldClick={(car) => { setSelectedCar(car); setSoldPrice(0); setSoldTo(""); setSoldOpen(true); }}
            onViewInvoiceClick={handleViewInvoice}
          />
        </TabsContent>
      </Tabs>

      {/* ── All Dialogs ── */}
      <ListingVerificationDetailsDialog
        open={detailsOpen} onOpenChange={setDetailsOpen}
        car={selectedCar} formatPrice={formatPrice}
      />
      <ListingVerificationReportDialog
        open={reportOpen} onOpenChange={setReportOpen}
        car={selectedCar} reportData={reportData} reportLoading={reportLoading}
        formatPrice={formatPrice} onApproveGoLive={openApproveDialogFromReport}
      />
      <ListingVerificationScheduleDialog
        open={scheduleOpen} onOpenChange={setScheduleOpen}
        selectedCar={selectedCar} scheduleData={scheduleData}
        onScheduleDataChange={setScheduleData} onSubmit={handleScheduleSubmit}
      />
      <ListingVerificationAssignDialog
        open={assignOpen} onOpenChange={setAssignOpen}
        selectedCar={selectedCar} selectedinspectionId={selectedinspectionId}
        oninspectionIdChange={setSelectedinspectionId} onSubmit={handleAssignSubmit}
      />
      <ListingVerificationApproveDialog
        open={approveOpen} onOpenChange={setApproveOpen}
        selectedCar={selectedCar} qualityRating={qualityRating}
        onQualityRatingChange={setQualityRating}
        onSubmit={() => handleApproveGoLive(selectedCar!, qualityRating)} approving={approving}
      />
      <ListingVerificationRejectDialog
        open={rejectOpen} onOpenChange={setRejectOpen}
        selectedCar={selectedCar} rejectReason={rejectReason}
        onRejectReasonChange={setRejectReason} onSubmit={handleRejectListingSubmit} rejecting={rejecting}
      />
      <ListingVerificationEditDialog
        open={editOpen} onOpenChange={setEditOpen}
        selectedCar={selectedCar} editForm={editForm}
        onEditFormChange={(field, value) => setEditForm(prev => ({ ...prev, [field]: value }))}
        onSubmit={handleEditSubmit} editing={editing}
      />
      <ListingVerificationInquiriesDialog
        open={inquiriesOpen} onOpenChange={setInquiriesOpen}
        selectedCar={selectedCar} carInquiries={carInquiries}
        totalInquiriesCount={totalInquiriesCount} inquiriesLoading={inquiriesLoading}
        formatDateTime={formatDateTime}
      />

      {/* Invoice Dialog */}
      <ListingVerificationInvoiceDialog
        open={invoiceOpen}
        onOpenChange={setInvoiceOpen}
        carId={invoiceCarId}
        carName={invoiceCarName}
      />

      {/* SOLD DIALOG */}
      <Dialog open={soldOpen} onOpenChange={(open) => {
        setSoldOpen(open);
        if (!open) { setBuyerIdProofImage(null); setIdProofPreview(null); }
      }}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-lg font-bold">
              <Handshake className="w-5 h-5 text-indigo-600" />
              Mark Car as Sold
              {selectedCar && (
                <span className="ml-auto text-sm font-normal text-slate-500">
                  {selectedCar.make} {selectedCar.model} ({selectedCar.year})
                </span>
              )}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            {/* Buyer Info */}
            <div className="bg-slate-50 rounded-xl p-4 space-y-3 border border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Buyer Details</p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-600 mb-1 block">Buyer Name *</label>
                  <input className="w-full border border-slate-200 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300"
                    value={buyerName} onChange={e => setBuyerName(e.target.value)} placeholder="Full name" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 mb-1 block">Contact Number *</label>
                  <input className="w-full border border-slate-200 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300"
                    value={buyerContact} onChange={e => setBuyerContact(e.target.value)} placeholder="10-digit mobile" maxLength={10} />
                </div>
              </div>
            </div>

            {/* ID Proof */}
            <div className="bg-slate-50 rounded-xl p-4 space-y-3 border border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">ID Proof</p>
              <div>
                <label className="text-xs font-semibold text-slate-600 mb-1 block">ID Proof Type *</label>
                <select className="w-full border border-slate-200 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300"
                  value={buyerIdProofType} onChange={e => setBuyerIdProofType(e.target.value)}>
                  {['Aadhaar', 'Driving Licence', 'Passport', 'Voter ID', 'PAN Card'].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 mb-1 block">Upload {buyerIdProofType} Image</label>
                <label htmlFor="id-proof-upload"
                  className={`flex flex-col items-center justify-center w-full h-32 rounded-xl border-2 border-dashed cursor-pointer transition-all ${
                    idProofPreview ? "border-indigo-300 bg-indigo-50" : "border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/50"}`}>
                  {idProofPreview ? (
                    <div className="relative w-full h-full flex items-center justify-center p-2">
                      <img src={idProofPreview} alt="ID Proof Preview" className="max-h-full max-w-full object-contain rounded-lg" />
                      <button type="button" onClick={(e) => { e.preventDefault(); setBuyerIdProofImage(null); setIdProofPreview(null); }}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600">×</button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-1.5 text-slate-400">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                        </svg>
                      </div>
                      <span className="text-xs font-medium">Click to upload {buyerIdProofType}</span>
                      <span className="text-[10px]">JPG, PNG, PDF up to 10MB</span>
                    </div>
                  )}
                  <input id="id-proof-upload" type="file" accept="image/*,application/pdf" className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      setBuyerIdProofImage(file);
                      if (file.type.startsWith("image/")) {
                        const reader = new FileReader();
                        reader.onload = (ev) => setIdProofPreview(ev.target?.result as string);
                        reader.readAsDataURL(file);
                      } else { setIdProofPreview(null); }
                    }} />
                </label>
                {buyerIdProofImage && !idProofPreview && (
                  <div className="mt-2 flex items-center gap-2 text-xs text-slate-600 bg-slate-100 rounded-lg px-3 py-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-red-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span className="truncate">{buyerIdProofImage.name}</span>
                    <button type="button" onClick={() => { setBuyerIdProofImage(null); setIdProofPreview(null); }} className="ml-auto text-red-500 hover:text-red-700 font-bold">×</button>
                  </div>
                )}
              </div>
            </div>

            {/* Sale Details */}
            <div className="bg-slate-50 rounded-xl p-4 space-y-3 border border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Sale Details</p>
              <div>
                <label className="text-xs font-semibold text-slate-600 mb-1 block">Sold Price (₹) *</label>
                <input type="number" className="w-full border border-slate-200 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300"
                  value={soldPrice || ""} onChange={e => setSoldPrice(Number(e.target.value))} placeholder="Enter final sale price" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-600 mb-1 block">Payment Method *</label>
                  <select className="w-full border border-slate-200 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300"
                    value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)}>
                    {['Cash', 'Finance/Loan', 'Walk-in Deal', 'Bank Transfer', 'UPI', 'Cheque', 'DD (Demand Draft)'].map(m => <option key={m}>{m}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 mb-1 block">Payment Reference</label>
                  <input className="w-full border border-slate-200 rounded-lg p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300"
                    value={paymentReference} onChange={e => setPaymentReference(e.target.value)} placeholder="UPI ID / Loan No. etc." />
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setSoldOpen(false)} disabled={selling}>Cancel</Button>
            <Button onClick={handleMarkCarSold} disabled={selling} className="bg-indigo-600 hover:bg-indigo-700 text-white min-w-[130px]">
              {selling ? (<><Loader2 className="w-4 h-4 mr-2 animate-spin" />Saving...</>) : (<><Handshake className="w-4 h-4 mr-2" />Confirm Sold</>)}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ListingVerification;