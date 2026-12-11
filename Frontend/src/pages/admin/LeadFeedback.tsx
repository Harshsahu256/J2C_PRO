

// import React, { useState, useEffect, useMemo } from "react";
// import { getLeadFeedbacksAdmin } from "../../services/adminService";
// import { Card } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// import {
//   Star,
//   Search,
//   MessageSquare,
//   RefreshCw,
//   Loader2,
//   User,
//   X,
//   ArrowUpDown,
//   TrendingUp,
//   AlertTriangle,
// } from "lucide-react";
// import { toast } from "sonner";

// export default function LeadFeedback() {
//   const [feedbacks, setFeedbacks] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const [ratingFilter, setRatingFilter] = useState("all");
//   const [leadTypeFilter, setLeadTypeFilter] = useState("all");
//   const [cityFilter, setCityFilter] = useState("all");
//   const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");

//   useEffect(() => {
//     fetchFeedbacks();
//   }, []);

//   const fetchFeedbacks = async () => {
//     setLoading(true);
//     try {
//       const res = await getLeadFeedbacksAdmin();
//       setFeedbacks(res.data || []);
//     } catch (err: any) {
//       toast.error("Failed to load feedbacks");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const leadTypeOptions = useMemo(() => {
//     const set = new Set(feedbacks.map((f) => f.leadType).filter(Boolean));
//     return Array.from(set);
//   }, [feedbacks]);

//   const cityOptions = useMemo(() => {
//     const set = new Set(feedbacks.map((f) => f.city).filter(Boolean));
//     return Array.from(set);
//   }, [feedbacks]);

//   const filtered = useMemo(() => {
//     let result = feedbacks.filter((item) => {
//       const q = search.toLowerCase();
//       const matchesSearch =
//         !q ||
//         item.customerName?.toLowerCase().includes(q) ||
//         item.dealerName?.toLowerCase().includes(q) ||
//         item.comment?.toLowerCase().includes(q) ||
//         item.city?.toLowerCase().includes(q);

//       const matchesRating =
//         ratingFilter === "all" ||
//         (ratingFilter === "low" && item.rating <= 2) ||
//         (ratingFilter === "high" && item.rating >= 4) ||
//         String(item.rating) === ratingFilter;

//       const matchesLeadType =
//         leadTypeFilter === "all" || item.leadType === leadTypeFilter;

//       const matchesCity =
//         cityFilter === "all" || item.city === cityFilter;

//       return matchesSearch && matchesRating && matchesLeadType && matchesCity;
//     });

//     result = [...result].sort((a, b) => {
//       const dateA = new Date(a.ratedAt).getTime();
//       const dateB = new Date(b.ratedAt).getTime();
//       return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
//     });

//     return result;
//   }, [feedbacks, search, ratingFilter, leadTypeFilter, cityFilter, sortOrder]);

//   const stats = useMemo(() => {
//     const total = feedbacks.length;
//     const avg =
//       total > 0
//         ? (feedbacks.reduce((sum, f) => sum + (f.rating || 0), 0) / total).toFixed(1)
//         : "0.0";
//     const lowCount = feedbacks.filter((f) => f.rating <= 2).length;
//     return { total, avg, lowCount };
//   }, [feedbacks]);

//   const activeFilters: { label: string; onClear: () => void }[] = [];
//   if (search) activeFilters.push({ label: `Search: "${search}"`, onClear: () => setSearch("") });
//   if (ratingFilter !== "all")
//     activeFilters.push({
//       label: `Rating: ${ratingFilter === "high" ? "4-5★" : ratingFilter === "low" ? "1-2★" : `${ratingFilter}★`}`,
//       onClear: () => setRatingFilter("all"),
//     });
//   if (leadTypeFilter !== "all")
//     activeFilters.push({ label: `Lead: ${leadTypeFilter}`, onClear: () => setLeadTypeFilter("all") });
//   if (cityFilter !== "all")
//     activeFilters.push({ label: `City: ${cityFilter}`, onClear: () => setCityFilter("all") });

//   const clearAllFilters = () => {
//     setSearch("");
//     setRatingFilter("all");
//     setLeadTypeFilter("all");
//     setCityFilter("all");
//   };

//   // Which quick-filter stat card is "active" right now
//   const activeStatCard: "all" | "high" | "low" =
//     ratingFilter === "high" ? "high" : ratingFilter === "low" ? "low" : "all";

//   const handleStatCardClick = (card: "all" | "high" | "low") => {
//     if (card === "all") {
//       clearAllFilters();
//     } else {
//       setRatingFilter(card);
//     }
//   };

//   return (
//     <div className="space-y-6 p-6 max-w-7xl mx-auto animate-fade-in">
//       {/* Header */}
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl md:text-3xl font-bold tracking-tight flex items-center gap-2">
//             <MessageSquare className="h-7 w-7 text-primary" /> Dealer Lead Reviews & Feedback
//           </h1>
//           <p className="text-xs text-muted-foreground mt-1">
//             Monitor ratings, fraud reports, and conversion feedback submitted by dealers for purchased leads.
//           </p>
//         </div>
//         <Button variant="outline" size="sm" onClick={fetchFeedbacks} disabled={loading}>
//           <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} /> Refresh
//         </Button>
//       </div>

//       {/* Quick Stats — clickable filter shortcuts */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
//         <Card
//           onClick={() => handleStatCardClick("all")}
//           className={`p-4 flex items-center gap-3 shadow-sm cursor-pointer select-none transition-all hover:shadow-md hover:-translate-y-0.5 ${
//             activeStatCard === "all" ? "ring-2 ring-primary border-primary" : ""
//           }`}
//           title="Show all feedbacks"
//         >
//           <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center">
//             <MessageSquare className="h-4 w-4 text-primary" />
//           </div>
//           <div>
//             <div className="text-lg font-bold leading-none">{stats.total}</div>
//             <div className="text-[11px] text-muted-foreground mt-1">Total Feedbacks</div>
//           </div>
//         </Card>

//         <Card
//           onClick={() => handleStatCardClick("high")}
//           className={`p-4 flex items-center gap-3 shadow-sm cursor-pointer select-none transition-all hover:shadow-md hover:-translate-y-0.5 ${
//             activeStatCard === "high" ? "ring-2 ring-amber-400 border-amber-400" : ""
//           }`}
//           title="Filter: 4 & 5 star ratings"
//         >
//           <div className="h-9 w-9 rounded-lg bg-amber-100 flex items-center justify-center">
//             <TrendingUp className="h-4 w-4 text-amber-600" />
//           </div>
//           <div>
//             <div className="text-lg font-bold leading-none">{stats.avg} / 5</div>
//             <div className="text-[11px] text-muted-foreground mt-1">Average Rating</div>
//           </div>
//         </Card>

//         <Card
//           onClick={() => handleStatCardClick("low")}
//           className={`p-4 flex items-center gap-3 shadow-sm cursor-pointer select-none transition-all hover:shadow-md hover:-translate-y-0.5 ${
//             activeStatCard === "low" ? "ring-2 ring-rose-400 border-rose-400" : ""
//           }`}
//           title="Filter: 1 & 2 star ratings (issues / fraud)"
//         >
//           <div className="h-9 w-9 rounded-lg bg-rose-100 flex items-center justify-center">
//             <AlertTriangle className="h-4 w-4 text-rose-600" />
//           </div>
//           <div>
//             <div className="text-lg font-bold leading-none">{stats.lowCount}</div>
//             <div className="text-[11px] text-muted-foreground mt-1">Low Ratings (1-2★)</div>
//           </div>
//         </Card>
//       </div>

//       {/* Filter Bar */}
//       <Card className="p-4 space-y-3 shadow-sm">
//         <div className="flex flex-wrap items-center gap-3">
//           <div className="relative flex-1 min-w-[240px]">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//             <Input
//               placeholder="Search by customer, dealer, or feedback comment..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="pl-9"
//             />
//             {search && (
//               <button
//                 onClick={() => setSearch("")}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
//               >
//                 <X className="h-3.5 w-3.5" />
//               </button>
//             )}
//           </div>

//           <select
//             value={ratingFilter}
//             onChange={(e) => setRatingFilter(e.target.value)}
//             className="px-3 py-2 rounded-xl border text-xs font-semibold outline-none bg-background cursor-pointer hover:border-primary/50 transition-colors"
//           >
//             <option value="all">All Ratings</option>
//             <option value="high">4 & 5 Stars (Satisfied)</option>
//             <option value="low">1 & 2 Stars (Issues / Fraud)</option>
//             <option value="5">5 Stars</option>
//             <option value="4">4 Stars</option>
//             <option value="3">3 Stars</option>
//             <option value="2">2 Stars</option>
//             <option value="1">1 Star</option>
//           </select>

//           <select
//             value={leadTypeFilter}
//             onChange={(e) => setLeadTypeFilter(e.target.value)}
//             className="px-3 py-2 rounded-xl border text-xs font-semibold outline-none bg-background cursor-pointer hover:border-primary/50 transition-colors"
//           >
//             <option value="all">All Lead Types</option>
//             {leadTypeOptions.map((type) => (
//               <option key={type} value={type}>
//                 {type}
//               </option>
//             ))}
//           </select>

//           <select
//             value={cityFilter}
//             onChange={(e) => setCityFilter(e.target.value)}
//             className="px-3 py-2 rounded-xl border text-xs font-semibold outline-none bg-background cursor-pointer hover:border-primary/50 transition-colors"
//           >
//             <option value="all">All Cities</option>
//             {cityOptions.map((city) => (
//               <option key={city} value={city}>
//                 {city}
//               </option>
//             ))}
//           </select>

//           <button
//             onClick={() => setSortOrder(sortOrder === "newest" ? "oldest" : "newest")}
//             className="px-3 py-2 rounded-xl border text-xs font-semibold outline-none bg-background cursor-pointer hover:border-primary/50 transition-colors flex items-center gap-1.5"
//           >
//             <ArrowUpDown className="h-3.5 w-3.5" />
//             {sortOrder === "newest" ? "Newest First" : "Oldest First"}
//           </button>
//         </div>

//         {/* Active Filter Chips */}
//         {activeFilters.length > 0 && (
//           <div className="flex flex-wrap items-center gap-2 pt-1 border-t">
//             <span className="text-[11px] text-muted-foreground font-medium">Active filters:</span>
//             {activeFilters.map((f, i) => (
//               <Badge
//                 key={i}
//                 variant="secondary"
//                 className="text-[10px] gap-1 pr-1.5 cursor-pointer hover:bg-secondary/80"
//                 onClick={f.onClear}
//               >
//                 {f.label}
//                 <X className="h-3 w-3" />
//               </Badge>
//             ))}
//             <button
//               onClick={clearAllFilters}
//               className="text-[11px] text-primary font-semibold hover:underline ml-1"
//             >
//               Clear all
//             </button>
//           </div>
//         )}

//         <div className="text-[11px] text-muted-foreground">
//           Showing <span className="font-semibold text-foreground">{filtered.length}</span> of{" "}
//           <span className="font-semibold text-foreground">{feedbacks.length}</span> feedbacks
//         </div>
//       </Card>

//       {/* Feedback Table */}
//       <Card className="overflow-hidden border shadow-sm">
//         <Table>
//           <TableHeader>
//             <TableRow className="bg-muted/40 text-xs uppercase font-bold">
//               <TableHead>Lead Info</TableHead>
//               <TableHead>Reviewed By Dealer</TableHead>
//               <TableHead>Rating</TableHead>
//               <TableHead>Dealer Feedback / Reason</TableHead>
//               <TableHead className="text-right">Date</TableHead>
//             </TableRow>
//           </TableHeader>
//           <TableBody>
//             {loading ? (
//               <TableRow>
//                 <TableCell colSpan={5} className="text-center py-12 text-muted-foreground">
//                   <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" /> Loading feedbacks...
//                 </TableCell>
//               </TableRow>
//             ) : filtered.length === 0 ? (
//               <TableRow>
//                 <TableCell colSpan={5} className="text-center py-12 text-muted-foreground">
//                   <div className="flex flex-col items-center gap-2">
//                     <Search className="h-8 w-8 text-muted-foreground/40" />
//                     <span>No dealer feedback found matching your filter.</span>
//                     {activeFilters.length > 0 && (
//                       <button
//                         onClick={clearAllFilters}
//                         className="text-xs text-primary font-semibold hover:underline"
//                       >
//                         Clear filters
//                       </button>
//                     )}
//                   </div>
//                 </TableCell>
//               </TableRow>
//             ) : (
//               filtered.map((fb, idx) => (
//                 <TableRow key={idx} className="hover:bg-muted/30 transition-colors">
//                   <TableCell>
//                     <div className="font-bold text-sm">{fb.customerName}</div>
//                     <div className="text-xs text-muted-foreground">{fb.customerPhone} · {fb.city}</div>
//                     <Badge variant="outline" className="text-[9px] uppercase mt-1">
//                       {fb.leadType} Lead
//                     </Badge>
//                   </TableCell>

//                   <TableCell>
//                     <div className="font-semibold text-sm flex items-center gap-1.5">
//                       <User className="h-3.5 w-3.5 text-muted-foreground" />
//                       {fb.dealerName}
//                     </div>
//                     <div className="text-xs text-muted-foreground">{fb.dealerEmail}</div>
//                   </TableCell>

//                   <TableCell>
//                     <div className="flex items-center gap-1">
//                       {[1, 2, 3, 4, 5].map((star) => (
//                         <Star
//                           key={star}
//                           size={15}
//                           className={star <= fb.rating ? "fill-amber-400 text-amber-400" : "text-slate-200"}
//                         />
//                       ))}
//                       <span className="font-bold text-xs ml-1">({fb.rating}/5)</span>
//                     </div>
//                   </TableCell>

//                   <TableCell className="max-w-md">
//                     <p
//                       className={`text-xs font-medium rounded-lg p-2.5 border ${
//                         fb.rating <= 2
//                           ? "bg-rose-50 text-rose-800 border-rose-100"
//                           : "bg-slate-50 text-slate-700 border-slate-200"
//                       }`}
//                     >
//                       {fb.comment || "No written comment provided."}
//                     </p>
//                   </TableCell>

//                   <TableCell className="text-right text-xs text-muted-foreground whitespace-nowrap">
//                     {new Date(fb.ratedAt).toLocaleDateString("en-IN", {
//                       day: "numeric",
//                       month: "short",
//                       year: "numeric",
//                     })}
//                   </TableCell>
//                 </TableRow>
//               ))
//             )}
//           </TableBody>
//         </Table>
//       </Card>
//     </div>
//   );
// }

// import React, { useState, useEffect, useMemo } from "react";
// import { getLeadFeedbacksAdmin, processLeadRefundAdmin } from "../../services/adminService";
// import { Card } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogFooter,
//   DialogDescription,
// } from "@/components/ui/dialog";
// import {
//   Star,
//   Search,
//   MessageSquare,
//   RefreshCw,
//   Loader2,
//   User,
//   X,
//   ArrowUpDown,
//   TrendingUp,
//   AlertTriangle,
//   CheckCircle2,
//   XCircle,
//   IndianRupee,
//   RotateCcw
// } from "lucide-react";
// import { toast } from "sonner";

// export default function LeadFeedback() {
//   const [feedbacks, setFeedbacks] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const [ratingFilter, setRatingFilter] = useState("all");
//   const [refundFilter, setRefundFilter] = useState("all"); // all | pending | approved | rejected
//   const [leadTypeFilter, setLeadTypeFilter] = useState("all");
//   const [cityFilter, setCityFilter] = useState("all");
//   const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");

//   // 🔥 Refund Action Dialog State (Hybrid: Pre-filled + Editable)
//   const [actionItem, setActionItem] = useState<any>(null);
//   const [actionType, setActionType] = useState<"approve" | "reject">("approve");
//   const [refundAmount, setRefundAmount] = useState<number>(0);
//   const [adminRemark, setAdminRemark] = useState<string>("");
//   const [processing, setProcessing] = useState(false);

//   useEffect(() => {
//     fetchFeedbacks();
//   }, []);

//   const fetchFeedbacks = async () => {
//     setLoading(true);
//     try {
//       const res = await getLeadFeedbacksAdmin();
//       setFeedbacks(res.data || []);
//     } catch (err: any) {
//       toast.error(err.response?.data?.message || "Failed to load feedbacks");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const leadTypeOptions = useMemo(() => {
//     const set = new Set(feedbacks.map((f) => f.leadType).filter(Boolean));
//     return Array.from(set);
//   }, [feedbacks]);

//   const cityOptions = useMemo(() => {
//     const set = new Set(feedbacks.map((f) => f.city).filter(Boolean));
//     return Array.from(set);
//   }, [feedbacks]);

//   const filtered = useMemo(() => {
//     let result = feedbacks.filter((item) => {
//       const q = search.toLowerCase();
//       const matchesSearch =
//         !q ||
//         item.customerName?.toLowerCase().includes(q) ||
//         item.dealerName?.toLowerCase().includes(q) ||
//         item.comment?.toLowerCase().includes(q) ||
//         item.city?.toLowerCase().includes(q);

//       const matchesRating =
//         ratingFilter === "all" ||
//         (ratingFilter === "low" && item.rating <= 2) ||
//         (ratingFilter === "high" && item.rating >= 4) ||
//         String(item.rating) === ratingFilter;

//       const matchesRefund =
//         refundFilter === "all" ||
//         (refundFilter === "pending" && item.refundStatus === "pending") ||
//         (refundFilter === "approved" && item.refundStatus === "approved") ||
//         (refundFilter === "rejected" && item.refundStatus === "rejected");

//       const matchesLeadType =
//         leadTypeFilter === "all" || item.leadType === leadTypeFilter;

//       const matchesCity =
//         cityFilter === "all" || item.city === cityFilter;

//       return matchesSearch && matchesRating && matchesRefund && matchesLeadType && matchesCity;
//     });

//     result = [...result].sort((a, b) => {
//       const dateA = new Date(a.ratedAt).getTime();
//       const dateB = new Date(b.ratedAt).getTime();
//       return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
//     });

//     return result;
//   }, [feedbacks, search, ratingFilter, refundFilter, leadTypeFilter, cityFilter, sortOrder]);

//   const stats = useMemo(() => {
//     const total = feedbacks.length;
//     const avg =
//       total > 0
//         ? (feedbacks.reduce((sum, f) => sum + (f.rating || 0), 0) / total).toFixed(1)
//         : "0.0";
//     const lowCount = feedbacks.filter((f) => f.rating <= 2).length;
//     const pendingRefunds = feedbacks.filter((f) => f.refundStatus === "pending").length;
//     return { total, avg, lowCount, pendingRefunds };
//   }, [feedbacks]);

//   const activeFilters: { label: string; onClear: () => void }[] = [];
//   if (search) activeFilters.push({ label: `Search: "${search}"`, onClear: () => setSearch("") });
//   if (ratingFilter !== "all")
//     activeFilters.push({
//       label: `Rating: ${ratingFilter === "high" ? "4-5★" : ratingFilter === "low" ? "1-2★" : `${ratingFilter}★`}`,
//       onClear: () => setRatingFilter("all"),
//     });
//   if (refundFilter !== "all")
//     activeFilters.push({
//       label: `Refund: ${refundFilter.toUpperCase()}`,
//       onClear: () => setRefundFilter("all"),
//     });
//   if (leadTypeFilter !== "all")
//     activeFilters.push({ label: `Lead: ${leadTypeFilter}`, onClear: () => setLeadTypeFilter("all") });
//   if (cityFilter !== "all")
//     activeFilters.push({ label: `City: ${cityFilter}`, onClear: () => setCityFilter("all") });

//   const clearAllFilters = () => {
//     setSearch("");
//     setRatingFilter("all");
//     setRefundFilter("all");
//     setLeadTypeFilter("all");
//     setCityFilter("all");
//   };

//   // Open modal with auto-filled lead purchase price
// // Open modal with auto-filled lead purchase price
//   const handleOpenRefundModal = (fb: any, action: "approve" | "reject") => {
//     setActionItem(fb);
//     setActionType(action);
//     // 👇 dono check karein (leadPrice ya price)
//     setRefundAmount(fb.refundAmount || fb.leadPrice || fb.price || 0);
//     setAdminRemark(action === "approve" ? "Verified invalid lead. Refund approved." : "");
//   };

//   // 🔥 SUBMIT ADMIN ACTION
//   const handleProcessRefund = async () => {
//     if (!actionItem) return;
//     if (actionType === "approve" && refundAmount <= 0) {
//       toast.error("Refund amount must be greater than 0");
//       return;
//     }
//     if (actionType === "reject" && !adminRemark.trim()) {
//       toast.error("Please enter a reason for rejecting the refund");
//       return;
//     }

//     setProcessing(true);
//     try {
//       const res = await processLeadRefundAdmin({
//         leadId: actionItem.leadId || actionItem._id,       // 👈 Fallback lagaya
//         ratingId: actionItem.ratingId || actionItem._id,   // 👈 Fallback lagaya
//         dealerId: actionItem.dealerId,                     // 👈 Naya: dealerId bhi bhejo
//         action: actionType,
//         refundAmount: Number(refundAmount),
//         adminRemark: adminRemark,
//       });

//       toast.success(res.message || "Refund processed successfully!");
//       setActionItem(null);
//       fetchFeedbacks();
//     } catch (err: any) {
//       toast.error(err.response?.data?.message || err.message || "Failed to process refund action");
//     } finally {
//       setProcessing(false);
//     }
//   };
//   return (
//     <div className="space-y-6 p-6 max-w-7xl mx-auto animate-fade-in">
//       {/* Header */}
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl md:text-3xl font-bold tracking-tight flex items-center gap-2">
//             <MessageSquare className="h-7 w-7 text-primary" /> Dealer Lead Reviews & Dispute Refunds
//           </h1>
//           <p className="text-xs text-muted-foreground mt-1">
//             Monitor ratings, fraud reports, and resolve wallet refund disputes submitted by dealers.
//           </p>
//         </div>
//         <Button variant="outline" size="sm" onClick={fetchFeedbacks} disabled={loading}>
//           <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} /> Refresh
//         </Button>
//       </div>

//       {/* Quick Stats (4 Clickable Cards) */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
//         <Card
//           onClick={() => { setRatingFilter("all"); setRefundFilter("all"); }}
//           className={`p-4 flex items-center gap-3 shadow-sm cursor-pointer select-none transition-all hover:shadow-md hover:-translate-y-0.5 ${
//             ratingFilter === "all" && refundFilter === "all" ? "ring-2 ring-primary border-primary" : ""
//           }`}
//           title="Show all feedbacks"
//         >
//           <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center">
//             <MessageSquare className="h-4 w-4 text-primary" />
//           </div>
//           <div>
//             <div className="text-lg font-bold leading-none">{stats.total}</div>
//             <div className="text-[11px] text-muted-foreground mt-1">Total Feedbacks</div>
//           </div>
//         </Card>

//         {/* 4th Stat: Pending Claims */}
//         <Card
//           onClick={() => { setRefundFilter("pending"); setRatingFilter("all"); }}
//           className={`p-4 flex items-center gap-3 shadow-sm cursor-pointer select-none transition-all hover:shadow-md hover:-translate-y-0.5 ${
//             refundFilter === "pending" ? "ring-2 ring-rose-500 border-rose-500 bg-rose-50/20" : ""
//           }`}
//           title="Filter: Pending refund dispute claims"
//         >
//           <div className="h-9 w-9 rounded-lg bg-rose-100 flex items-center justify-center">
//             <AlertTriangle className="h-4 w-4 text-rose-600" />
//           </div>
//           <div>
//             <div className="text-lg font-bold leading-none text-rose-600">{stats.pendingRefunds}</div>
//             <div className="text-[11px] text-muted-foreground mt-1">Pending Disputes</div>
//           </div>
//         </Card>

//         <Card
//           onClick={() => { setRatingFilter("high"); setRefundFilter("all"); }}
//           className={`p-4 flex items-center gap-3 shadow-sm cursor-pointer select-none transition-all hover:shadow-md hover:-translate-y-0.5 ${
//             ratingFilter === "high" ? "ring-2 ring-amber-400 border-amber-400" : ""
//           }`}
//           title="Filter: 4 & 5 star ratings"
//         >
//           <div className="h-9 w-9 rounded-lg bg-amber-100 flex items-center justify-center">
//             <TrendingUp className="h-4 w-4 text-amber-600" />
//           </div>
//           <div>
//             <div className="text-lg font-bold leading-none">{stats.avg} / 5</div>
//             <div className="text-[11px] text-muted-foreground mt-1">Average Rating</div>
//           </div>
//         </Card>

//         <Card
//           onClick={() => { setRatingFilter("low"); setRefundFilter("all"); }}
//           className={`p-4 flex items-center gap-3 shadow-sm cursor-pointer select-none transition-all hover:shadow-md hover:-translate-y-0.5 ${
//             ratingFilter === "low" ? "ring-2 ring-rose-400 border-rose-400" : ""
//           }`}
//           title="Filter: 1 & 2 star ratings (issues / fraud)"
//         >
//           <div className="h-9 w-9 rounded-lg bg-rose-100 flex items-center justify-center">
//             <Star className="h-4 w-4 text-rose-600" />
//           </div>
//           <div>
//             <div className="text-lg font-bold leading-none">{stats.lowCount}</div>
//             <div className="text-[11px] text-muted-foreground mt-1">Low Ratings (1-2★)</div>
//           </div>
//         </Card>
//       </div>

//       {/* Filter Bar */}
//       <Card className="p-4 space-y-3 shadow-sm">
//         <div className="flex flex-wrap items-center gap-3">
//           <div className="relative flex-1 min-w-[240px]">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//             <Input
//               placeholder="Search by customer, dealer, or feedback comment..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="pl-9"
//             />
//             {search && (
//               <button
//                 onClick={() => setSearch("")}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
//               >
//                 <X className="h-3.5 w-3.5" />
//               </button>
//             )}
//           </div>

//           {/* Refund Dispute Filter */}
//           <select
//             value={refundFilter}
//             onChange={(e) => setRefundFilter(e.target.value)}
//             className="px-3 py-2 rounded-xl border text-xs font-semibold outline-none bg-background cursor-pointer hover:border-primary/50 transition-colors"
//           >
//             <option value="all">All Dispute Statuses</option>
//             <option value="pending">⏳ Pending Claims Only</option>
//             <option value="approved">✅ Approved Refunds</option>
//             <option value="rejected">❌ Rejected Claims</option>
//           </select>

//           <select
//             value={ratingFilter}
//             onChange={(e) => setRatingFilter(e.target.value)}
//             className="px-3 py-2 rounded-xl border text-xs font-semibold outline-none bg-background cursor-pointer hover:border-primary/50 transition-colors"
//           >
//             <option value="all">All Ratings</option>
//             <option value="high">4 & 5 Stars (Satisfied)</option>
//             <option value="low">1 & 2 Stars (Issues / Fraud)</option>
//             <option value="5">5 Stars</option>
//             <option value="4">4 Stars</option>
//             <option value="3">3 Stars</option>
//             <option value="2">2 Stars</option>
//             <option value="1">1 Star</option>
//           </select>

//           <select
//             value={leadTypeFilter}
//             onChange={(e) => setLeadTypeFilter(e.target.value)}
//             className="px-3 py-2 rounded-xl border text-xs font-semibold outline-none bg-background cursor-pointer hover:border-primary/50 transition-colors"
//           >
//             <option value="all">All Lead Types</option>
//             {leadTypeOptions.map((type) => (
//               <option key={type} value={type}>
//                 {type}
//               </option>
//             ))}
//           </select>

//           <select
//             value={cityFilter}
//             onChange={(e) => setCityFilter(e.target.value)}
//             className="px-3 py-2 rounded-xl border text-xs font-semibold outline-none bg-background cursor-pointer hover:border-primary/50 transition-colors"
//           >
//             <option value="all">All Cities</option>
//             {cityOptions.map((city) => (
//               <option key={city} value={city}>
//                 {city}
//               </option>
//             ))}
//           </select>

//           <button
//             onClick={() => setSortOrder(sortOrder === "newest" ? "oldest" : "newest")}
//             className="px-3 py-2 rounded-xl border text-xs font-semibold outline-none bg-background cursor-pointer hover:border-primary/50 transition-colors flex items-center gap-1.5"
//           >
//             <ArrowUpDown className="h-3.5 w-3.5" />
//             {sortOrder === "newest" ? "Newest First" : "Oldest First"}
//           </button>
//         </div>

//         {/* Active Filter Chips */}
//         {activeFilters.length > 0 && (
//           <div className="flex flex-wrap items-center gap-2 pt-1 border-t">
//             <span className="text-[11px] text-muted-foreground font-medium">Active filters:</span>
//             {activeFilters.map((f, i) => (
//               <Badge
//                 key={i}
//                 variant="secondary"
//                 className="text-[10px] gap-1 pr-1.5 cursor-pointer hover:bg-secondary/80"
//                 onClick={f.onClear}
//               >
//                 {f.label}
//                 <X className="h-3 w-3" />
//               </Badge>
//             ))}
//             <button
//               onClick={clearAllFilters}
//               className="text-[11px] text-primary font-semibold hover:underline ml-1"
//             >
//               Clear all
//             </button>
//           </div>
//         )}

//         <div className="text-[11px] text-muted-foreground">
//           Showing <span className="font-semibold text-foreground">{filtered.length}</span> of{" "}
//           <span className="font-semibold text-foreground">{feedbacks.length}</span> feedbacks
//         </div>
//       </Card>

//       {/* Feedback Table */}
//       <Card className="overflow-hidden border shadow-sm">
//         <Table>
//           <TableHeader>
//             <TableRow className="bg-muted/40 text-xs uppercase font-bold">
//               <TableHead>Lead Info</TableHead>
//               <TableHead>Reviewed By Dealer</TableHead>
//               <TableHead>Rating</TableHead>
//               <TableHead>Dealer Feedback & Dispute</TableHead>
//               <TableHead>Date</TableHead>
//               <TableHead className="text-right">Refund Action</TableHead>
//             </TableRow>
//           </TableHeader>
//           <TableBody>
//             {loading ? (
//               <TableRow>
//                 <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
//                   <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" /> Loading feedbacks...
//                 </TableCell>
//               </TableRow>
//             ) : filtered.length === 0 ? (
//               <TableRow>
//                 <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
//                   No dealer feedback found matching your filter.
//                 </TableCell>
//               </TableRow>
//             ) : (
//               filtered.map((fb, idx) => (
//                 <TableRow key={idx} className="hover:bg-muted/30 transition-colors">
//                   <TableCell>
//                     <div className="font-bold text-sm">{fb.customerName}</div>
//                     <div className="text-xs text-muted-foreground">{fb.customerPhone} · {fb.city}</div>
//                     <div className="flex items-center gap-2 mt-1">
//                       <Badge variant="outline" className="text-[9px] uppercase">
//                         {fb.leadType} Lead
//                       </Badge>
//                       <span className="text-[11px] font-semibold text-slate-700">Cost: ₹{fb.leadPrice || 0}</span>
//                     </div>
//                   </TableCell>

//                   <TableCell>
//                     <div className="font-semibold text-sm flex items-center gap-1.5">
//                       <User className="h-3.5 w-3.5 text-muted-foreground" />
//                       {fb.dealerName}
//                     </div>
//                     <div className="text-xs text-muted-foreground">{fb.dealerEmail}</div>
//                   </TableCell>

//                   <TableCell>
//                     <div className="flex items-center gap-1">
//                       {[1, 2, 3, 4, 5].map((star) => (
//                         <Star
//                           key={star}
//                           size={15}
//                           className={star <= fb.rating ? "fill-amber-400 text-amber-400" : "text-slate-200"}
//                         />
//                       ))}
//                       <span className="font-bold text-xs ml-1">({fb.rating}/5)</span>
//                     </div>
//                   </TableCell>

//                   <TableCell className="max-w-md">
//                     {/* Refund Claim Pill */}
//                     {fb.isRefundRequested && (
//                       <div className="mb-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-rose-100 text-rose-700 border border-rose-200">
//                         <AlertTriangle className="h-3 w-3" /> Dispute: {fb.refundReason}
//                       </div>
//                     )}
//                     <p
//                       className={`text-xs font-medium rounded-lg p-2.5 border ${
//                         fb.rating <= 2
//                           ? "bg-rose-50 text-rose-800 border-rose-100"
//                           : "bg-slate-50 text-slate-700 border-slate-200"
//                       }`}
//                     >
//                       {fb.comment || "No written comment provided."}
//                     </p>
//                   </TableCell>

//                   <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
//                     {new Date(fb.ratedAt).toLocaleDateString("en-IN", {
//                       day: "numeric",
//                       month: "short",
//                       year: "numeric",
//                     })}
//                   </TableCell>

//                   {/* 🔥 REFUND BUTTON IS ALWAYS VISIBLE UNLESS ALREADY REFUNDED */}
//                   <TableCell className="text-right">
//                     {fb.refundStatus === "approved" ? (
//                       <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 text-xs py-1">
//                         <CheckCircle2 className="h-3.5 w-3.5 mr-1 text-emerald-600" /> Refunded ₹{fb.refundAmount || fb.leadPrice}
//                       </Badge>
//                     ) : fb.refundStatus === "pending" ? (
//                       <div className="flex items-center justify-end gap-1.5">
//                         <Button
//                           size="sm"
//                           className="h-8 text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-sm"
//                           onClick={() => handleOpenRefundModal(fb, "approve")}
//                         >
//                           Approve (₹{fb.refundAmount || fb.leadPrice})
//                         </Button>
//                         <Button
//                           size="sm"
//                           variant="outline"
//                           className="h-8 text-xs text-rose-600 border-rose-200 hover:bg-rose-50"
//                           onClick={() => handleOpenRefundModal(fb, "reject")}
//                         >
//                           Reject
//                         </Button>
//                       </div>
//                     ) : (
//                       /* Agar dealer ne box tick nahi bhi kiya, tab bhi Admin chahe toh yahan se direct refund de sakta hai */
//                       <div className="flex items-center justify-end gap-1.5">
//                         {fb.refundStatus === "rejected" && (
//                           <Badge variant="outline" className="text-rose-700 border-rose-200 bg-rose-50 text-[10px] mr-1">
//                             Rejected
//                           </Badge>
//                         )}
//                         <Button
//                           size="sm"
//                           variant="outline"
//                           className="h-8 text-xs border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-semibold"
//                           onClick={() => handleOpenRefundModal(fb, "approve")}
//                         >
//                           <RotateCcw className="h-3 w-3 mr-1" /> Refund Lead
//                         </Button>
//                       </div>
//                     )}
//                   </TableCell>
//                 </TableRow>
//               ))
//             )}
//           </TableBody>
//         </Table>
//       </Card>

//       {/* 🔥 HYBRID ACTION MODAL (Auto-filled + Editable) */}
//       <Dialog open={!!actionItem} onOpenChange={(o) => !o && setActionItem(null)}>
//         <DialogContent className="max-w-md">
//           <DialogHeader>
//             <DialogTitle className="flex items-center gap-2 text-xl font-bold">
//               {actionType === "approve" ? (
//                 <span className="text-emerald-600 flex items-center gap-1.5">
//                   <CheckCircle2 className="h-5 w-5" /> Approve Wallet Refund
//                 </span>
//               ) : (
//                 <span className="text-rose-600 flex items-center gap-1.5">
//                   <XCircle className="h-5 w-5" /> Reject Refund Claim
//                 </span>
//               )}
//             </DialogTitle>
//             <DialogDescription>
//               {actionType === "approve"
//                 ? "This amount will be directly credited to the dealer's wallet balance."
//                 : "Provide a reason for rejecting this dispute claim."}
//             </DialogDescription>
//           </DialogHeader>

//           {actionItem && (
//             <div className="space-y-4 py-2">
//               <div className="p-3 bg-muted/40 rounded-xl space-y-1.5 text-xs">
//                 <div className="flex justify-between">
//                   <span className="text-muted-foreground">Dealer:</span>
//                   <span className="font-bold">{actionItem.dealerName}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-muted-foreground">Customer:</span>
//                   <span className="font-bold">{actionItem.customerName} ({actionItem.customerPhone})</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-muted-foreground">Claim / Reason:</span>
//                   <span className="font-bold text-rose-600">{actionItem.refundReason || "Fraud/Invalid lead complaint"}</span>
//                 </div>
//                 <div className="flex justify-between border-t pt-1">
//                   <span className="text-muted-foreground">Original Lead Price:</span>
//                   <span className="font-bold text-slate-800">₹{actionItem.leadPrice || 0}</span>
//                 </div>
//               </div>

//               {actionType === "approve" && (
//                 <div className="space-y-1.5">
//                   <label className="text-xs font-bold text-slate-800 flex items-center justify-between">
//                     <span>Refund Amount to Credit (₹)</span>
//                     <span className="text-[10px] text-muted-foreground font-normal">Pre-filled with purchase price</span>
//                   </label>
//                   <div className="relative">
//                     <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//                     <Input
//                       type="number"
//                       value={refundAmount}
//                       onChange={(e) => setRefundAmount(Number(e.target.value))}
//                       className="pl-9 h-11 font-bold text-base"
//                     />
//                   </div>
//                 </div>
//               )}

//               <div className="space-y-1.5">
//                 <label className="text-xs font-bold text-slate-800">
//                   {actionType === "approve" ? "Admin Remark (Optional)" : "Rejection Reason (Required)"}
//                 </label>
//                 <Input
//                   placeholder={actionType === "approve" ? "e.g. Verified invalid number" : "e.g. Customer is valid, call again"}
//                   value={adminRemark}
//                   onChange={(e) => setAdminRemark(e.target.value)}
//                   className="h-10 text-xs"
//                 />
//               </div>
//             </div>
//           )}

//           <DialogFooter className="mt-2">
//             <Button variant="ghost" onClick={() => setActionItem(null)}>Cancel</Button>
//             <Button
//               disabled={processing}
//               className={`font-semibold ${
//                 actionType === "approve"
//                   ? "bg-emerald-600 hover:bg-emerald-700 text-white"
//                   : "bg-rose-600 hover:bg-rose-700 text-white"
//               }`}
//               onClick={handleProcessRefund}
//             >
//               {processing ? (
//                 <Loader2 className="h-4 w-4 animate-spin mr-2" />
//               ) : actionType === "approve" ? (
//                 `Credit ₹${refundAmount} to Wallet`
//               ) : (
//                 "Confirm Rejection"
//               )}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// }

// import React, { useState, useEffect, useMemo } from "react";
// import { getLeadFeedbacksAdmin, processLeadRefundAdmin } from "../../services/adminService";
// import { Card } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogFooter,
//   DialogDescription,
// } from "@/components/ui/dialog";
// import {
//   Star,
//   Search,
//   MessageSquare,
//   RefreshCw,
//   Loader2,
//   User,
//   X,
//   ArrowUpDown,
//   TrendingUp,
//   AlertTriangle,
//   CheckCircle2,
//   XCircle,
//   IndianRupee,
//   RotateCcw,
//   Eye,
//   Phone,
//   MapPin,
//   Car as CarIcon,
//   Calendar,
//   FileText
// } from "lucide-react";
// import { toast } from "sonner";

// export default function LeadFeedback() {
//   const [feedbacks, setFeedbacks] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const [ratingFilter, setRatingFilter] = useState("all");
//   const [refundFilter, setRefundFilter] = useState("all"); // all | pending | approved | rejected
//   const [leadTypeFilter, setLeadTypeFilter] = useState("all");
//   const [cityFilter, setCityFilter] = useState("all");
//   const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");

//   // 🔥 Dialog States
//   const [actionItem, setActionItem] = useState<any>(null); // For Approve/Reject Modal
//   const [viewItem, setViewItem] = useState<any>(null);     // 👁️ For Deep Detail Modal
//   const [actionType, setActionType] = useState<"approve" | "reject">("approve");
//   const [refundAmount, setRefundAmount] = useState<number>(0);
//   const [adminRemark, setAdminRemark] = useState<string>("");
//   const [processing, setProcessing] = useState(false);

//   useEffect(() => {
//     fetchFeedbacks();
//   }, []);

//   const fetchFeedbacks = async () => {
//     setLoading(true);
//     try {
//       const res = await getLeadFeedbacksAdmin();
//       setFeedbacks(res.data || []);
//     } catch (err: any) {
//       toast.error(err.response?.data?.message || "Failed to load feedbacks");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const leadTypeOptions = useMemo(() => {
//     const set = new Set(feedbacks.map((f) => f.leadType).filter(Boolean));
//     return Array.from(set);
//   }, [feedbacks]);

//   const cityOptions = useMemo(() => {
//     const set = new Set(feedbacks.map((f) => f.city).filter(Boolean));
//     return Array.from(set);
//   }, [feedbacks]);

//   const filtered = useMemo(() => {
//     let result = feedbacks.filter((item) => {
//       const q = search.toLowerCase();
//       const matchesSearch =
//         !q ||
//         item.customerName?.toLowerCase().includes(q) ||
//         item.dealerName?.toLowerCase().includes(q) ||
//         item.comment?.toLowerCase().includes(q) ||
//         item.city?.toLowerCase().includes(q);

//       const matchesRating =
//         ratingFilter === "all" ||
//         (ratingFilter === "low" && item.rating <= 2) ||
//         (ratingFilter === "high" && item.rating >= 4) ||
//         String(item.rating) === ratingFilter;

//       const matchesRefund =
//         refundFilter === "all" ||
//         (refundFilter === "pending" && item.refundStatus === "pending") ||
//         (refundFilter === "approved" && item.refundStatus === "approved") ||
//         (refundFilter === "rejected" && item.refundStatus === "rejected");

//       const matchesLeadType =
//         leadTypeFilter === "all" || item.leadType === leadTypeFilter;

//       const matchesCity =
//         cityFilter === "all" || item.city === cityFilter;

//       return matchesSearch && matchesRating && matchesRefund && matchesLeadType && matchesCity;
//     });

//     result = [...result].sort((a, b) => {
//       const dateA = new Date(a.ratedAt).getTime();
//       const dateB = new Date(b.ratedAt).getTime();
//       return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
//     });

//     return result;
//   }, [feedbacks, search, ratingFilter, refundFilter, leadTypeFilter, cityFilter, sortOrder]);

//   const stats = useMemo(() => {
//     const total = feedbacks.length;
//     const avg =
//       total > 0
//         ? (feedbacks.reduce((sum, f) => sum + (f.rating || 0), 0) / total).toFixed(1)
//         : "0.0";
//     const lowCount = feedbacks.filter((f) => f.rating <= 2).length;
//     const pendingRefunds = feedbacks.filter((f) => f.refundStatus === "pending").length;
//     return { total, avg, lowCount, pendingRefunds };
//   }, [feedbacks]);

//   const activeFilters: { label: string; onClear: () => void }[] = [];
//   if (search) activeFilters.push({ label: `Search: "${search}"`, onClear: () => setSearch("") });
//   if (ratingFilter !== "all")
//     activeFilters.push({
//       label: `Rating: ${ratingFilter === "high" ? "4-5★" : ratingFilter === "low" ? "1-2★" : `${ratingFilter}★`}`,
//       onClear: () => setRatingFilter("all"),
//     });
//   if (refundFilter !== "all")
//     activeFilters.push({
//       label: `Refund: ${refundFilter.toUpperCase()}`,
//       onClear: () => setRefundFilter("all"),
//     });
//   if (leadTypeFilter !== "all")
//     activeFilters.push({ label: `Lead: ${leadTypeFilter}`, onClear: () => setLeadTypeFilter("all") });
//   if (cityFilter !== "all")
//     activeFilters.push({ label: `City: ${cityFilter}`, onClear: () => setCityFilter("all") });

//   const clearAllFilters = () => {
//     setSearch("");
//     setRatingFilter("all");
//     setRefundFilter("all");
//     setLeadTypeFilter("all");
//     setCityFilter("all");
//   };

//   // Open modal with auto-filled lead purchase price
//   const handleOpenRefundModal = (fb: any, action: "approve" | "reject") => {
//     // Agar pehle se approved hai toh roko
//     if (fb.refundStatus === "approved") {
//       toast.info("This lead has already been refunded!");
//       return;
//     }
//     setActionItem(fb);
//     setActionType(action);
//     setRefundAmount(fb.refundAmount || fb.leadPrice || fb.price || 0);
//     setAdminRemark(action === "approve" ? "Verified invalid lead. Refund approved." : "");
//   };

//   // 🔥 SUBMIT ADMIN ACTION
//   const handleProcessRefund = async () => {
//     if (!actionItem) return;
//     if (actionType === "approve" && refundAmount <= 0) {
//       toast.error("Refund amount must be greater than 0");
//       return;
//     }
//     if (actionType === "reject" && !adminRemark.trim()) {
//       toast.error("Please enter a reason for rejecting the refund");
//       return;
//     }

//     setProcessing(true);
//     try {
//       const res = await processLeadRefundAdmin({
//         leadId: actionItem.leadId || actionItem._id,
//         ratingId: actionItem.ratingId || actionItem._id,
//         dealerId: actionItem.dealerId,
//         action: actionType,
//         refundAmount: Number(refundAmount),
//         adminRemark: adminRemark,
//       });

//       toast.success(res.message || "Refund processed successfully!");

//       // 🔒 INSTANT STATE LOCK: Turant UI me status 'approved' karke button gayab kar do!
//       setFeedbacks((prev) =>
//         prev.map((item) => {
//           if (
//             (actionItem.ratingId && item.ratingId === actionItem.ratingId) ||
//             (item.leadId === actionItem.leadId && item.dealerId === actionItem.dealerId)
//           ) {
//             return {
//               ...item,
//               refundStatus: actionType === "approve" ? "approved" : "rejected",
//               refundAmount: Number(refundAmount),
//               adminRemark: adminRemark,
//               refundedAt: new Date(),
//             };
//           }
//           return item;
//         })
//       );

//       setActionItem(null);
//       fetchFeedbacks(); // Refresh data from DB
//     } catch (err: any) {
//       toast.error(err.response?.data?.message || err.message || "Failed to process refund action");
//     } finally {
//       setProcessing(false);
//     }
//   };

//   return (
//     <div className="space-y-6 p-6 max-w-7xl mx-auto animate-fade-in">
//       {/* Header */}
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl md:text-3xl font-bold tracking-tight flex items-center gap-2">
//             <MessageSquare className="h-7 w-7 text-primary" /> Dealer Lead Reviews & Dispute Refunds
//           </h1>
//           <p className="text-xs text-muted-foreground mt-1">
//             Monitor ratings, fraud reports, and resolve wallet refund disputes submitted by dealers.
//           </p>
//         </div>
//         <Button variant="outline" size="sm" onClick={fetchFeedbacks} disabled={loading}>
//           <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} /> Refresh
//         </Button>
//       </div>

//       {/* Quick Stats (4 Clickable Cards) */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
//         <Card
//           onClick={() => { setRatingFilter("all"); setRefundFilter("all"); }}
//           className={`p-4 flex items-center gap-3 shadow-sm cursor-pointer select-none transition-all hover:shadow-md hover:-translate-y-0.5 ${
//             ratingFilter === "all" && refundFilter === "all" ? "ring-2 ring-primary border-primary" : ""
//           }`}
//           title="Show all feedbacks"
//         >
//           <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center">
//             <MessageSquare className="h-4 w-4 text-primary" />
//           </div>
//           <div>
//             <div className="text-lg font-bold leading-none">{stats.total}</div>
//             <div className="text-[11px] text-muted-foreground mt-1">Total Feedbacks</div>
//           </div>
//         </Card>

//         {/* 4th Stat: Pending Claims */}
//         <Card
//           onClick={() => { setRefundFilter("pending"); setRatingFilter("all"); }}
//           className={`p-4 flex items-center gap-3 shadow-sm cursor-pointer select-none transition-all hover:shadow-md hover:-translate-y-0.5 ${
//             refundFilter === "pending" ? "ring-2 ring-rose-500 border-rose-500 bg-rose-50/20" : ""
//           }`}
//           title="Filter: Pending refund dispute claims"
//         >
//           <div className="h-9 w-9 rounded-lg bg-rose-100 flex items-center justify-center">
//             <AlertTriangle className="h-4 w-4 text-rose-600" />
//           </div>
//           <div>
//             <div className="text-lg font-bold leading-none text-rose-600">{stats.pendingRefunds}</div>
//             <div className="text-[11px] text-muted-foreground mt-1">Pending Disputes</div>
//           </div>
//         </Card>

//         <Card
//           onClick={() => { setRatingFilter("high"); setRefundFilter("all"); }}
//           className={`p-4 flex items-center gap-3 shadow-sm cursor-pointer select-none transition-all hover:shadow-md hover:-translate-y-0.5 ${
//             ratingFilter === "high" ? "ring-2 ring-amber-400 border-amber-400" : ""
//           }`}
//           title="Filter: 4 & 5 star ratings"
//         >
//           <div className="h-9 w-9 rounded-lg bg-amber-100 flex items-center justify-center">
//             <TrendingUp className="h-4 w-4 text-amber-600" />
//           </div>
//           <div>
//             <div className="text-lg font-bold leading-none">{stats.avg} / 5</div>
//             <div className="text-[11px] text-muted-foreground mt-1">Average Rating</div>
//           </div>
//         </Card>

//         <Card
//           onClick={() => { setRatingFilter("low"); setRefundFilter("all"); }}
//           className={`p-4 flex items-center gap-3 shadow-sm cursor-pointer select-none transition-all hover:shadow-md hover:-translate-y-0.5 ${
//             ratingFilter === "low" ? "ring-2 ring-rose-400 border-rose-400" : ""
//           }`}
//           title="Filter: 1 & 2 star ratings (issues / fraud)"
//         >
//           <div className="h-9 w-9 rounded-lg bg-rose-100 flex items-center justify-center">
//             <Star className="h-4 w-4 text-rose-600" />
//           </div>
//           <div>
//             <div className="text-lg font-bold leading-none">{stats.lowCount}</div>
//             <div className="text-[11px] text-muted-foreground mt-1">Low Ratings (1-2★)</div>
//           </div>
//         </Card>
//       </div>

//       {/* Filter Bar */}
//       <Card className="p-4 space-y-3 shadow-sm">
//         <div className="flex flex-wrap items-center gap-3">
//           <div className="relative flex-1 min-w-[240px]">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//             <Input
//               placeholder="Search by customer, dealer, or feedback comment..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="pl-9"
//             />
//             {search && (
//               <button
//                 onClick={() => setSearch("")}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
//               >
//                 <X className="h-3.5 w-3.5" />
//               </button>
//             )}
//           </div>

//           <select
//             value={refundFilter}
//             onChange={(e) => setRefundFilter(e.target.value)}
//             className="px-3 py-2 rounded-xl border text-xs font-semibold outline-none bg-background cursor-pointer hover:border-primary/50 transition-colors"
//           >
//             <option value="all">All Dispute Statuses</option>
//             <option value="pending">⏳ Pending Claims Only</option>
//             <option value="approved">✅ Approved Refunds</option>
//             <option value="rejected">❌ Rejected Claims</option>
//           </select>

//           <select
//             value={ratingFilter}
//             onChange={(e) => setRatingFilter(e.target.value)}
//             className="px-3 py-2 rounded-xl border text-xs font-semibold outline-none bg-background cursor-pointer hover:border-primary/50 transition-colors"
//           >
//             <option value="all">All Ratings</option>
//             <option value="high">4 & 5 Stars</option>
//             <option value="low">1 & 2 Stars</option>
//           </select>

//           <select
//             value={leadTypeFilter}
//             onChange={(e) => setLeadTypeFilter(e.target.value)}
//             className="px-3 py-2 rounded-xl border text-xs font-semibold outline-none bg-background cursor-pointer hover:border-primary/50 transition-colors"
//           >
//             <option value="all">All Lead Types</option>
//             {leadTypeOptions.map((type) => (
//               <option key={type} value={type}>
//                 {type}
//               </option>
//             ))}
//           </select>

//           <select
//             value={cityFilter}
//             onChange={(e) => setCityFilter(e.target.value)}
//             className="px-3 py-2 rounded-xl border text-xs font-semibold outline-none bg-background cursor-pointer hover:border-primary/50 transition-colors"
//           >
//             <option value="all">All Cities</option>
//             {cityOptions.map((city) => (
//               <option key={city} value={city}>
//                 {city}
//               </option>
//             ))}
//           </select>

//           <button
//             onClick={() => setSortOrder(sortOrder === "newest" ? "oldest" : "newest")}
//             className="px-3 py-2 rounded-xl border text-xs font-semibold outline-none bg-background cursor-pointer hover:border-primary/50 transition-colors flex items-center gap-1.5"
//           >
//             <ArrowUpDown className="h-3.5 w-3.5" />
//             {sortOrder === "newest" ? "Newest First" : "Oldest First"}
//           </button>
//         </div>

//         {/* Active Filter Chips */}
//         {activeFilters.length > 0 && (
//           <div className="flex flex-wrap items-center gap-2 pt-1 border-t">
//             <span className="text-[11px] text-muted-foreground font-medium">Active filters:</span>
//             {activeFilters.map((f, i) => (
//               <Badge
//                 key={i}
//                 variant="secondary"
//                 className="text-[10px] gap-1 pr-1.5 cursor-pointer hover:bg-secondary/80"
//                 onClick={f.onClear}
//               >
//                 {f.label}
//                 <X className="h-3 w-3" />
//               </Badge>
//             ))}
//             <button
//               onClick={clearAllFilters}
//               className="text-[11px] text-primary font-semibold hover:underline ml-1"
//             >
//               Clear all
//             </button>
//           </div>
//         )}

//         <div className="text-[11px] text-muted-foreground">
//           Showing <span className="font-semibold text-foreground">{filtered.length}</span> of{" "}
//           <span className="font-semibold text-foreground">{feedbacks.length}</span> feedbacks
//         </div>
//       </Card>

//       {/* Feedback Table */}
//       <Card className="overflow-hidden border shadow-sm">
//         <Table>
//           <TableHeader>
//             <TableRow className="bg-muted/40 text-xs uppercase font-bold">
//               <TableHead>Lead Info</TableHead>
//               <TableHead>Reviewed By Dealer</TableHead>
//               <TableHead>Rating</TableHead>
//               <TableHead>Dealer Feedback & Dispute</TableHead>
//               <TableHead>Date</TableHead>
//               <TableHead className="text-right">Action</TableHead>
//             </TableRow>
//           </TableHeader>
//           <TableBody>
//             {loading ? (
//               <TableRow>
//                 <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
//                   <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" /> Loading feedbacks...
//                 </TableCell>
//               </TableRow>
//             ) : filtered.length === 0 ? (
//               <TableRow>
//                 <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
//                   No dealer feedback found matching your filter.
//                 </TableCell>
//               </TableRow>
//             ) : (
//               filtered.map((fb, idx) => (
//                 <TableRow key={idx} className="hover:bg-muted/30 transition-colors">
//                   <TableCell>
//                     <div className="font-bold text-sm">{fb.customerName}</div>
//                     <div className="text-xs text-muted-foreground">{fb.customerPhone} · {fb.city}</div>
//                     <div className="flex items-center gap-2 mt-1">
//                       <Badge variant="outline" className="text-[9px] uppercase">
//                         {fb.leadType} Lead
//                       </Badge>
//                       <span className="text-[11px] font-semibold text-slate-700">Cost: ₹{fb.leadPrice || fb.price || 0}</span>
//                     </div>
//                   </TableCell>

//                   <TableCell>
//                     <div className="font-semibold text-sm flex items-center gap-1.5">
//                       <User className="h-3.5 w-3.5 text-muted-foreground" />
//                       {fb.dealerName}
//                     </div>
//                     <div className="text-xs text-muted-foreground">{fb.dealerEmail}</div>
//                   </TableCell>

//                   <TableCell>
//                     <div className="flex items-center gap-1">
//                       {[1, 2, 3, 4, 5].map((star) => (
//                         <Star
//                           key={star}
//                           size={15}
//                           className={star <= fb.rating ? "fill-amber-400 text-amber-400" : "text-slate-200"}
//                         />
//                       ))}
//                       <span className="font-bold text-xs ml-1">({fb.rating}/5)</span>
//                     </div>
//                   </TableCell>

//                   <TableCell className="max-w-md">
//                     {/* Refund Claim Pill */}
//                     {fb.isRefundRequested && (
//                       <div className="mb-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-rose-100 text-rose-700 border border-rose-200">
//                         <AlertTriangle className="h-3 w-3" /> Dispute: {fb.refundReason}
//                       </div>
//                     )}
//                     <p
//                       className={`text-xs font-medium rounded-lg p-2.5 border ${
//                         fb.rating <= 2
//                           ? "bg-rose-50 text-rose-800 border-rose-100"
//                           : "bg-slate-50 text-slate-700 border-slate-200"
//                       }`}
//                     >
//                       {fb.comment || "No written comment provided."}
//                     </p>
//                   </TableCell>

//                   <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
//                     {new Date(fb.ratedAt).toLocaleDateString("en-IN", {
//                       day: "numeric",
//                       month: "short",
//                       year: "numeric",
//                     })}
//                   </TableCell>

//                   {/* 🔥 ACTION CELL (EYE ICON + LOCKED REFUND STATUS) */}
//                   <TableCell className="text-right">
//                     <div className="flex items-center justify-end gap-2">
                      
//                       {/* 👁️ VIEW FULL DETAILS BUTTON */}
//                       <Button
//                         size="sm"
//                         variant="ghost"
//                         className="h-8 w-8 p-0 text-slate-600 hover:text-primary hover:bg-primary/10 rounded-lg"
//                         onClick={() => setViewItem(fb)}
//                         title="View Full Lead & Feedback Details"
//                       >
//                         <Eye className="h-4 w-4" />
//                       </Button>

//                       {/* 🔒 STATUS OR ACTION BUTTONS */}
//                       {fb.refundStatus === "approved" ? (
//                         /* 👉 EK BAAR REFUND HONE PAR BUTTON PERMANENTLY GAYAB & GREEN BADGE DISPLAY */
//                         <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold shadow-xs">
//                           <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
//                           <span>Refunded ₹{fb.refundAmount || fb.leadPrice || fb.price || 0}</span>
//                         </div>
//                       ) : fb.refundStatus === "pending" ? (
//                         /* ⏳ PENDING HO TOH APPROVE / REJECT BUTTONS */
//                         <div className="flex items-center gap-1.5">
//                           <Button
//                             size="sm"
//                             className="h-8 text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-sm"
//                             onClick={() => handleOpenRefundModal(fb, "approve")}
//                           >
//                             Approve (₹{fb.refundAmount || fb.leadPrice || fb.price || 0})
//                           </Button>
//                           <Button
//                             size="sm"
//                             variant="outline"
//                             className="h-8 text-xs text-rose-600 border-rose-200 hover:bg-rose-50"
//                             onClick={() => handleOpenRefundModal(fb, "reject")}
//                           >
//                             Reject
//                           </Button>
//                         </div>
//                       ) : (
//                         /* 🔄 STANDARD REVIEW: AGAR ADMIN DIRECT REFUND DENA CHAHE */
//                         <div className="flex items-center gap-1.5">
//                           {fb.refundStatus === "rejected" && (
//                             <Badge variant="outline" className="text-rose-700 border-rose-200 bg-rose-50 text-[10px]">
//                               Rejected
//                             </Badge>
//                           )}
//                           <Button
//                             size="sm"
//                             variant="outline"
//                             className="h-8 text-xs border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-semibold"
//                             onClick={() => handleOpenRefundModal(fb, "approve")}
//                           >
//                             <RotateCcw className="h-3 w-3 mr-1" /> Refund Lead
//                           </Button>
//                         </div>
//                       )}

//                     </div>
//                   </TableCell>
//                 </TableRow>
//               ))
//             )}
//           </TableBody>
//         </Table>
//       </Card>

//       {/* 👁️ NAYA: COMPLETE DEEP DETAILS MODAL (OPENED BY EYE ICON) */}
//       <Dialog open={!!viewItem} onOpenChange={(o) => !o && setViewItem(null)}>
//         <DialogContent className="max-w-xl max-h-[85vh] overflow-y-auto">
//           <DialogHeader>
//             <div className="flex items-center justify-between">
//               <DialogTitle className="text-xl font-bold flex items-center gap-2">
//                 <FileText className="h-5 w-5 text-primary" /> Lead & Dispute Deep Details
//               </DialogTitle>
//               <Badge variant="outline" className="text-xs uppercase font-bold">
//                 {viewItem?.leadType || "Buy"} Lead
//               </Badge>
//             </div>
//             <DialogDescription>
//               Complete audit trail of the lead, customer, dealer complaint, and refund status.
//             </DialogDescription>
//           </DialogHeader>

//           {viewItem && (
//             <div className="space-y-4 py-2 text-xs">
              
//               {/* SECTION 1: CUSTOMER & LEAD INFORMATION */}
//               <div className="p-3.5 bg-slate-50 border rounded-xl space-y-2">
//                 <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px] flex items-center gap-1.5 border-b pb-1.5">
//                   <User className="h-3.5 w-3.5 text-primary" /> Customer & Lead Information
//                 </h4>
//                 <div className="grid grid-cols-2 gap-3 pt-1">
//                   <div>
//                     <span className="text-muted-foreground block text-[10px] uppercase font-semibold">Lead Title</span>
//                     <span className="font-bold text-slate-900 text-sm">{viewItem.leadTitle || viewItem.customerName}</span>
//                   </div>
//                   <div>
//                     <span className="text-muted-foreground block text-[10px] uppercase font-semibold">Customer Phone</span>
//                     <span className="font-bold text-slate-900 text-sm">{viewItem.customerPhone || "N/A"}</span>
//                   </div>
//                   <div>
//                     <span className="text-muted-foreground block text-[10px] uppercase font-semibold">City</span>
//                     <span className="font-semibold">{viewItem.city || "N/A"}</span>
//                   </div>
//                   <div>
//                     <span className="text-muted-foreground block text-[10px] uppercase font-semibold">Purchase Cost</span>
//                     <span className="font-bold text-emerald-700 text-sm">₹{viewItem.leadPrice || viewItem.price || 0}</span>
//                   </div>
//                 </div>
//               </div>

//               {/* SECTION 2: DEALER INFORMATION */}
//               <div className="p-3.5 bg-blue-50/40 border border-blue-100 rounded-xl space-y-2">
//                 <h4 className="font-bold text-blue-900 uppercase tracking-wider text-[11px] flex items-center gap-1.5 border-b border-blue-100 pb-1.5">
//                   <Phone className="h-3.5 w-3.5 text-blue-600" /> Dealer Information
//                 </h4>
//                 <div className="grid grid-cols-2 gap-3 pt-1">
//                   <div>
//                     <span className="text-muted-foreground block text-[10px] uppercase font-semibold">Dealer Name</span>
//                     <span className="font-bold text-slate-900">{viewItem.dealerName}</span>
//                   </div>
//                   <div>
//                     <span className="text-muted-foreground block text-[10px] uppercase font-semibold">Firm Name</span>
//                     <span className="font-semibold">{viewItem.dealerFirm || "N/A"}</span>
//                   </div>
//                   <div>
//                     <span className="text-muted-foreground block text-[10px] uppercase font-semibold">Email Address</span>
//                     <span className="font-medium text-slate-700">{viewItem.dealerEmail || "N/A"}</span>
//                   </div>
//                   <div>
//                     <span className="text-muted-foreground block text-[10px] uppercase font-semibold">Contact Phone</span>
//                     <span className="font-medium text-slate-700">{viewItem.dealerPhone || "N/A"}</span>
//                   </div>
//                 </div>
//               </div>

//               {/* SECTION 3: DEALER FEEDBACK & DISPUTE CLAIM */}
//               <div className="p-3.5 bg-rose-50/40 border border-rose-100 rounded-xl space-y-2">
//                 <div className="flex items-center justify-between border-b border-rose-100 pb-1.5">
//                   <h4 className="font-bold text-rose-900 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
//                     <AlertTriangle className="h-3.5 w-3.5 text-rose-600" /> Dealer Complaint & Rating
//                   </h4>
//                   <div className="flex items-center gap-1">
//                     {[1, 2, 3, 4, 5].map((star) => (
//                       <Star
//                         key={star}
//                         size={12}
//                         className={star <= viewItem.rating ? "fill-amber-400 text-amber-400" : "text-slate-200"}
//                       />
//                     ))}
//                     <span className="font-bold ml-1">({viewItem.rating}/5)</span>
//                   </div>
//                 </div>

//                 <div className="pt-1 space-y-2">
//                   {viewItem.isRefundRequested && (
//                     <div>
//                       <span className="text-muted-foreground block text-[10px] uppercase font-semibold">Dispute Reason:</span>
//                       <Badge variant="destructive" className="mt-0.5 text-[10px]">
//                         {viewItem.refundReason || "Fraud/Invalid Lead"}
//                       </Badge>
//                     </div>
//                   )}

//                   <div>
//                     <span className="text-muted-foreground block text-[10px] uppercase font-semibold">Written Comment / Feedback:</span>
//                     <p className="mt-1 p-2.5 rounded-lg bg-white border border-rose-100 text-slate-800 leading-relaxed font-medium">
//                       {viewItem.comment || "No written remarks provided."}
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* SECTION 4: REFUND AUDIT STATUS */}
//               <div className="p-3.5 bg-slate-50 border rounded-xl space-y-2">
//                 <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px] flex items-center gap-1.5 border-b pb-1.5">
//                   <RotateCcw className="h-3.5 w-3.5 text-emerald-600" /> Refund Status & History
//                 </h4>
//                 <div className="grid grid-cols-2 gap-3 pt-1">
//                   <div>
//                     <span className="text-muted-foreground block text-[10px] uppercase font-semibold">Current Status</span>
//                     {viewItem.refundStatus === "approved" ? (
//                       <span className="font-bold text-emerald-600 flex items-center gap-1 text-sm mt-0.5">
//                         <CheckCircle2 className="h-4 w-4" /> Approved & Refunded
//                       </span>
//                     ) : viewItem.refundStatus === "pending" ? (
//                       <span className="font-bold text-amber-600 flex items-center gap-1 text-sm mt-0.5">
//                         <AlertTriangle className="h-4 w-4" /> Pending Verification
//                       </span>
//                     ) : viewItem.refundStatus === "rejected" ? (
//                       <span className="font-bold text-rose-600 flex items-center gap-1 text-sm mt-0.5">
//                         <XCircle className="h-4 w-4" /> Claim Rejected
//                       </span>
//                     ) : (
//                       <span className="font-medium text-slate-600">Standard Review (Not Requested)</span>
//                     )}
//                   </div>

//                   {viewItem.refundStatus === "approved" && (
//                     <div>
//                       <span className="text-muted-foreground block text-[10px] uppercase font-semibold">Refunded Amount</span>
//                       <span className="font-bold text-emerald-700 text-sm">₹{viewItem.refundAmount || viewItem.leadPrice || viewItem.price || 0}</span>
//                     </div>
//                   )}

//                   {viewItem.adminRemark && (
//                     <div className="col-span-2 bg-white p-2 rounded-lg border">
//                       <span className="text-muted-foreground block text-[10px] uppercase font-semibold">Admin Remark / Decision Note:</span>
//                       <span className="font-medium text-slate-800">{viewItem.adminRemark}</span>
//                     </div>
//                   )}
//                 </div>
//               </div>

//             </div>
//           )}

//           <DialogFooter className="mt-2">
//             <Button variant="outline" onClick={() => setViewItem(null)}>Close</Button>
            
//             {/* If still not approved, allow refund directly from this modal too! */}
//             {viewItem && viewItem.refundStatus !== "approved" && (
//               <Button
//                 className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
//                 onClick={() => {
//                   const item = viewItem;
//                   setViewItem(null);
//                   handleOpenRefundModal(item, "approve");
//                 }}
//               >
//                 Refund This Lead (₹{viewItem.refundAmount || viewItem.leadPrice || viewItem.price || 0})
//               </Button>
//             )}
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {/* 🔥 HYBRID ACTION MODAL (Auto-filled + Editable) */}
//       <Dialog open={!!actionItem} onOpenChange={(o) => !o && setActionItem(null)}>
//         <DialogContent className="max-w-md">
//           <DialogHeader>
//             <DialogTitle className="flex items-center gap-2 text-xl font-bold">
//               {actionType === "approve" ? (
//                 <span className="text-emerald-600 flex items-center gap-1.5">
//                   <CheckCircle2 className="h-5 w-5" /> Approve Wallet Refund
//                 </span>
//               ) : (
//                 <span className="text-rose-600 flex items-center gap-1.5">
//                   <XCircle className="h-5 w-5" /> Reject Refund Claim
//                 </span>
//               )}
//             </DialogTitle>
//             <DialogDescription>
//               {actionType === "approve"
//                 ? "This amount will be directly credited to the dealer's wallet balance."
//                 : "Provide a reason for rejecting this dispute claim."}
//             </DialogDescription>
//           </DialogHeader>

//           {actionItem && (
//             <div className="space-y-4 py-2">
//               <div className="p-3 bg-muted/40 rounded-xl space-y-1.5 text-xs">
//                 <div className="flex justify-between">
//                   <span className="text-muted-foreground">Dealer:</span>
//                   <span className="font-bold">{actionItem.dealerName}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-muted-foreground">Customer:</span>
//                   <span className="font-bold">{actionItem.customerName} ({actionItem.customerPhone})</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-muted-foreground">Claim / Reason:</span>
//                   <span className="font-bold text-rose-600">{actionItem.refundReason || "Fraud/Invalid lead complaint"}</span>
//                 </div>
//                 <div className="flex justify-between border-t pt-1">
//                   <span className="text-muted-foreground">Original Lead Price:</span>
//                   <span className="font-bold text-slate-800">₹{actionItem.leadPrice || actionItem.price || 0}</span>
//                 </div>
//               </div>

//               {actionType === "approve" && (
//                 <div className="space-y-1.5">
//                   <label className="text-xs font-bold text-slate-800 flex items-center justify-between">
//                     <span>Refund Amount to Credit (₹)</span>
//                     <span className="text-[10px] text-muted-foreground font-normal">Pre-filled with purchase price</span>
//                   </label>
//                   <div className="relative">
//                     <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//                     <Input
//                       type="number"
//                       value={refundAmount}
//                       onChange={(e) => setRefundAmount(Number(e.target.value))}
//                       className="pl-9 h-11 font-bold text-base"
//                     />
//                   </div>
//                 </div>
//               )}

//               <div className="space-y-1.5">
//                 <label className="text-xs font-bold text-slate-800">
//                   {actionType === "approve" ? "Admin Remark (Optional)" : "Rejection Reason (Required)"}
//                 </label>
//                 <Input
//                   placeholder={actionType === "approve" ? "e.g. Verified invalid number" : "e.g. Customer is valid, call again"}
//                   value={adminRemark}
//                   onChange={(e) => setAdminRemark(e.target.value)}
//                   className="h-10 text-xs"
//                 />
//               </div>
//             </div>
//           )}

//           <DialogFooter className="mt-2">
//             <Button variant="ghost" onClick={() => setActionItem(null)}>Cancel</Button>
//             <Button
//               disabled={processing}
//               className={`font-semibold ${
//                 actionType === "approve"
//                   ? "bg-emerald-600 hover:bg-emerald-700 text-white"
//                   : "bg-rose-600 hover:bg-rose-700 text-white"
//               }`}
//               onClick={handleProcessRefund}
//             >
//               {processing ? (
//                 <Loader2 className="h-4 w-4 animate-spin mr-2" />
//               ) : actionType === "approve" ? (
//                 `Credit ₹${refundAmount} to Wallet`
//               ) : (
//                 "Confirm Rejection"
//               )}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// }




// import React, { useState, useEffect, useMemo } from "react";
// import { getLeadFeedbacksAdmin, processLeadRefundAdmin } from "../../services/adminService";
// import { Card } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogFooter,
//   DialogDescription,
// } from "@/components/ui/dialog";
// import {
//   Star,
//   Search,
//   MessageSquare,
//   RefreshCw,
//   Loader2,
//   User,
//   X,
//   ArrowUpDown,
//   TrendingUp,
//   AlertTriangle,
//   CheckCircle2,
//   XCircle,
//   IndianRupee,
//   Eye,
//   FileText
// } from "lucide-react";
// import { toast } from "sonner";

// export default function LeadFeedback() {
//   const [feedbacks, setFeedbacks] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const [ratingFilter, setRatingFilter] = useState("all");
//   const [refundFilter, setRefundFilter] = useState("all");
//   const [leadTypeFilter, setLeadTypeFilter] = useState("all");
//   const [cityFilter, setCityFilter] = useState("all");
//   const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");

//   // Dialog States
//   const [actionItem, setActionItem] = useState<any>(null); // For Approve/Reject Modal
//   const [viewItem, setViewItem] = useState<any>(null);     // 👁️ For Eye Details Modal
//   const [actionType, setActionType] = useState<"approve" | "reject">("approve");
//   const [refundAmount, setRefundAmount] = useState<number>(0);
//   const [adminRemark, setAdminRemark] = useState<string>("");
//   const [processing, setProcessing] = useState(false);

//   useEffect(() => {
//     fetchFeedbacks();
//   }, []);

//   const fetchFeedbacks = async () => {
//     setLoading(true);
//     try {
//       const res = await getLeadFeedbacksAdmin();
//       setFeedbacks(res.data || []);
//     } catch (err: any) {
//       toast.error(err.response?.data?.message || "Failed to load feedbacks");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const leadTypeOptions = useMemo(() => {
//     const set = new Set(feedbacks.map((f) => f.leadType).filter(Boolean));
//     return Array.from(set);
//   }, [feedbacks]);

//   const cityOptions = useMemo(() => {
//     const set = new Set(feedbacks.map((f) => f.city).filter(Boolean));
//     return Array.from(set);
//   }, [feedbacks]);

//   const filtered = useMemo(() => {
//     let result = feedbacks.filter((item) => {
//       const q = search.toLowerCase();
//       const matchesSearch =
//         !q ||
//         item.customerName?.toLowerCase().includes(q) ||
//         item.dealerName?.toLowerCase().includes(q) ||
//         item.comment?.toLowerCase().includes(q) ||
//         item.city?.toLowerCase().includes(q);

//       const matchesRating =
//         ratingFilter === "all" ||
//         (ratingFilter === "low" && item.rating <= 2) ||
//         (ratingFilter === "high" && item.rating >= 4) ||
//         String(item.rating) === ratingFilter;

//       const matchesRefund =
//         refundFilter === "all" ||
//         (refundFilter === "pending" && item.refundStatus === "pending") ||
//         (refundFilter === "approved" && item.refundStatus === "approved") ||
//         (refundFilter === "rejected" && item.refundStatus === "rejected");

//       const matchesLeadType =
//         leadTypeFilter === "all" || item.leadType === leadTypeFilter;

//       const matchesCity =
//         cityFilter === "all" || item.city === cityFilter;

//       return matchesSearch && matchesRating && matchesRefund && matchesLeadType && matchesCity;
//     });

//     result = [...result].sort((a, b) => {
//       const dateA = new Date(a.ratedAt).getTime();
//       const dateB = new Date(b.ratedAt).getTime();
//       return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
//     });

//     return result;
//   }, [feedbacks, search, ratingFilter, refundFilter, leadTypeFilter, cityFilter, sortOrder]);

//   const stats = useMemo(() => {
//     const total = feedbacks.length;
//     const avg =
//       total > 0
//         ? (feedbacks.reduce((sum, f) => sum + (f.rating || 0), 0) / total).toFixed(1)
//         : "0.0";
//     const lowCount = feedbacks.filter((f) => f.rating <= 2).length;
//     const pendingRefunds = feedbacks.filter((f) => f.refundStatus === "pending").length;
//     return { total, avg, lowCount, pendingRefunds };
//   }, [feedbacks]);

//   const clearAllFilters = () => {
//     setSearch("");
//     setRatingFilter("all");
//     setRefundFilter("all");
//     setLeadTypeFilter("all");
//     setCityFilter("all");
//   };

//   // Open Modal for Approve OR Reject
//   const handleOpenActionModal = (fb: any, type: "approve" | "reject") => {
//     if (fb.refundStatus === "approved") {
//       toast.info("This lead is already refunded!");
//       return;
//     }
//     setActionItem(fb);
//     setActionType(type);
//     setRefundAmount(fb.refundAmount || fb.leadPrice || fb.price || 0);
//     setAdminRemark(type === "approve" ? "Verified issue. Refund approved to dealer wallet." : "");
//   };

//   // 🔥 SUBMIT ADMIN REFUND OR REJECTION DECISION
//   const handleProcessRefund = async () => {
//     if (!actionItem) return;
//     if (actionType === "approve" && refundAmount <= 0) {
//       toast.error("Refund amount must be greater than 0");
//       return;
//     }
//     if (actionType === "reject" && !adminRemark.trim()) {
//       toast.error("Please enter a rejection reason (Dealer will see this response)");
//       return;
//     }

//     setProcessing(true);
//     try {
//       const res = await processLeadRefundAdmin({
//         leadId: actionItem.leadId || actionItem._id,
//         ratingId: actionItem.ratingId || actionItem._id,
//         dealerId: actionItem.dealerId,
//         action: actionType,
//         refundAmount: Number(refundAmount),
//         adminRemark: adminRemark,
//       });

//       toast.success(res.message || "Decision processed successfully!");

//       // Instant optimistic UI update
//       setFeedbacks((prev) =>
//         prev.map((item) => {
//           const isMatch =
//             (actionItem.ratingId && item.ratingId === actionItem.ratingId) ||
//             (item.leadId === actionItem.leadId && item.dealerId === actionItem.dealerId);

//           if (isMatch) {
//             return {
//               ...item,
//               refundStatus: actionType === "approve" ? "approved" : "rejected",
//               refundAmount: Number(refundAmount),
//               adminRemark: adminRemark,
//               refundedAt: new Date(),
//             };
//           }
//           return item;
//         })
//       );

//       setActionItem(null);
//       fetchFeedbacks();
//     } catch (err: any) {
//       toast.error(err.response?.data?.message || err.message || "Failed to process action");
//     } finally {
//       setProcessing(false);
//     }
//   };

//   return (
//     <div className="space-y-6 p-6 max-w-7xl mx-auto animate-fade-in">
//       {/* Header */}
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl md:text-3xl font-bold tracking-tight flex items-center gap-2">
//             <MessageSquare className="h-7 w-7 text-primary" /> Dealer Reviews & Dispute Resolution Center
//           </h1>
//           <p className="text-xs text-muted-foreground mt-1">
//             Resolve dealer complaints, reject invalid claims with remarks, or approve wallet refunds.
//           </p>
//         </div>
//         <Button variant="outline" size="sm" onClick={fetchFeedbacks} disabled={loading}>
//           <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} /> Refresh
//         </Button>
//       </div>

//       {/* Quick Stats Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
//         <Card
//           onClick={() => { setRatingFilter("all"); setRefundFilter("all"); }}
//           className={`p-4 flex items-center gap-3 shadow-sm cursor-pointer select-none transition-all hover:shadow-md ${
//             ratingFilter === "all" && refundFilter === "all" ? "ring-2 ring-primary border-primary" : ""
//           }`}
//         >
//           <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center">
//             <MessageSquare className="h-4 w-4 text-primary" />
//           </div>
//           <div>
//             <div className="text-lg font-bold leading-none">{stats.total}</div>
//             <div className="text-[11px] text-muted-foreground mt-1">Total Feedbacks</div>
//           </div>
//         </Card>

//         <Card
//           onClick={() => { setRefundFilter("pending"); setRatingFilter("all"); }}
//           className={`p-4 flex items-center gap-3 shadow-sm cursor-pointer select-none transition-all hover:shadow-md ${
//             refundFilter === "pending" ? "ring-2 ring-rose-500 border-rose-500 bg-rose-50/20" : ""
//           }`}
//         >
//           <div className="h-9 w-9 rounded-lg bg-rose-100 flex items-center justify-center">
//             <AlertTriangle className="h-4 w-4 text-rose-600" />
//           </div>
//           <div>
//             <div className="text-lg font-bold leading-none text-rose-600">{stats.pendingRefunds}</div>
//             <div className="text-[11px] text-muted-foreground mt-1">Pending Disputes</div>
//           </div>
//         </Card>

//         <Card
//           onClick={() => { setRatingFilter("high"); setRefundFilter("all"); }}
//           className={`p-4 flex items-center gap-3 shadow-sm cursor-pointer select-none transition-all hover:shadow-md ${
//             ratingFilter === "high" ? "ring-2 ring-amber-400 border-amber-400" : ""
//           }`}
//         >
//           <div className="h-9 w-9 rounded-lg bg-amber-100 flex items-center justify-center">
//             <TrendingUp className="h-4 w-4 text-amber-600" />
//           </div>
//           <div>
//             <div className="text-lg font-bold leading-none">{stats.avg} / 5</div>
//             <div className="text-[11px] text-muted-foreground mt-1">Average Rating</div>
//           </div>
//         </Card>

//         <Card
//           onClick={() => { setRatingFilter("low"); setRefundFilter("all"); }}
//           className={`p-4 flex items-center gap-3 shadow-sm cursor-pointer select-none transition-all hover:shadow-md ${
//             ratingFilter === "low" ? "ring-2 ring-slate-400 border-slate-400" : ""
//           }`}
//         >
//           <div className="h-9 w-9 rounded-lg bg-slate-100 flex items-center justify-center">
//             <Star className="h-4 w-4 text-slate-600" />
//           </div>
//           <div>
//             <div className="text-lg font-bold leading-none">{stats.lowCount}</div>
//             <div className="text-[11px] text-muted-foreground mt-1">Low Ratings (1-2★)</div>
//           </div>
//         </Card>
//       </div>

//       {/* Filter Bar */}
//       <Card className="p-4 space-y-3 shadow-sm">
//         <div className="flex flex-wrap items-center gap-3">
//           <div className="relative flex-1 min-w-[240px]">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//             <Input
//               placeholder="Search customer, dealer, or comment..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="pl-9"
//             />
//             {search && (
//               <button
//                 onClick={() => setSearch("")}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
//               >
//                 <X className="h-3.5 w-3.5" />
//               </button>
//             )}
//           </div>

//           <select
//             value={refundFilter}
//             onChange={(e) => setRefundFilter(e.target.value)}
//             className="px-3 py-2 rounded-xl border text-xs font-semibold outline-none bg-background cursor-pointer"
//           >
//             <option value="all">All Dispute Statuses</option>
//             <option value="pending">⏳ Pending Claims Only</option>
//             <option value="approved">✅ Approved Refunds</option>
//             <option value="rejected">❌ Rejected Claims</option>
//           </select>

//           <select
//             value={ratingFilter}
//             onChange={(e) => setRatingFilter(e.target.value)}
//             className="px-3 py-2 rounded-xl border text-xs font-semibold outline-none bg-background cursor-pointer"
//           >
//             <option value="all">All Ratings</option>
//             <option value="high">4 & 5 Stars</option>
//             <option value="low">1 & 2 Stars</option>
//           </select>

//           <select
//             value={leadTypeFilter}
//             onChange={(e) => setLeadTypeFilter(e.target.value)}
//             className="px-3 py-2 rounded-xl border text-xs font-semibold outline-none bg-background cursor-pointer"
//           >
//             <option value="all">All Lead Types</option>
//             {leadTypeOptions.map((type) => (
//               <option key={type} value={type}>{type}</option>
//             ))}
//           </select>

//           <button
//             onClick={() => setSortOrder(sortOrder === "newest" ? "oldest" : "newest")}
//             className="px-3 py-2 rounded-xl border text-xs font-semibold outline-none bg-background cursor-pointer flex items-center gap-1.5"
//           >
//             <ArrowUpDown className="h-3.5 w-3.5" />
//             {sortOrder === "newest" ? "Newest First" : "Oldest First"}
//           </button>
//         </div>
//       </Card>

//       {/* Main Feedback Table */}
//       <Card className="overflow-hidden border shadow-sm">
//         <Table>
//           <TableHeader>
//             <TableRow className="bg-muted/40 text-xs uppercase font-bold">
//               <TableHead>Lead Info</TableHead>
//               <TableHead>Reviewed By</TableHead>
//               <TableHead>Rating</TableHead>
//               <TableHead>Dealer Complaint / Comment</TableHead>
//               <TableHead>Date</TableHead>
//               <TableHead className="text-right">Admin Actions</TableHead>
//             </TableRow>
//           </TableHeader>
//           <TableBody>
//             {loading ? (
//               <TableRow>
//                 <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
//                   <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" /> Loading feedbacks...
//                 </TableCell>
//               </TableRow>
//             ) : filtered.length === 0 ? (
//               <TableRow>
//                 <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
//                   No dealer feedback or disputes found.
//                 </TableCell>
//               </TableRow>
//             ) : (
//               filtered.map((fb, idx) => {
//                 const isApproved = fb.refundStatus === "approved";
//                 const isRejected = fb.refundStatus === "rejected";
//                 const currentCost = fb.refundAmount || fb.leadPrice || fb.price || 0;

//                 return (
//                   <TableRow key={idx} className="hover:bg-muted/30 transition-colors">
//                     <TableCell>
//                       <div className="font-bold text-sm">{fb.customerName}</div>
//                       <div className="text-xs text-muted-foreground">{fb.customerPhone} · {fb.city}</div>
//                       <div className="flex items-center gap-2 mt-1">
//                         <Badge variant="outline" className="text-[9px] uppercase">{fb.leadType} Lead</Badge>
//                         <span className="text-[11px] font-bold text-slate-700">Cost: ₹{fb.leadPrice || fb.price || 0}</span>
//                       </div>
//                     </TableCell>

//                     <TableCell>
//                       <div className="font-semibold text-sm flex items-center gap-1.5">
//                         <User className="h-3.5 w-3.5 text-muted-foreground" />
//                         {fb.dealerName}
//                       </div>
//                       <div className="text-xs text-muted-foreground">{fb.dealerEmail}</div>
//                     </TableCell>

//                     <TableCell>
//                       <div className="flex items-center gap-1">
//                         {[1, 2, 3, 4, 5].map((star) => (
//                           <Star
//                             key={star}
//                             size={14}
//                             className={star <= fb.rating ? "fill-amber-400 text-amber-400" : "text-slate-200"}
//                           />
//                         ))}
//                         <span className="font-bold text-xs ml-1">({fb.rating}/5)</span>
//                       </div>
//                     </TableCell>

//                     <TableCell className="max-w-md">
//                       {fb.isRefundRequested && (
//                         <div className="mb-1 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-rose-100 text-rose-700 border border-rose-200">
//                           <AlertTriangle className="h-3 w-3" /> Dispute: {fb.refundReason}
//                         </div>
//                       )}
//                       <p className="text-xs font-medium text-slate-700 truncate max-w-xs" title={fb.comment}>
//                         {fb.comment || "No comment provided."}
//                       </p>
//                       {fb.adminRemark && (
//                         <p className="text-[10px] text-blue-700 font-semibold mt-0.5 truncate max-w-xs">
//                           ↳ Admin Reply: "{fb.adminRemark}"
//                         </p>
//                       )}
//                     </TableCell>

//                     <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
//                       {new Date(fb.ratedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
//                     </TableCell>

//                     {/* 🔥 BOTH ACTIONS (APPROVE & REJECT) ALWAYS VISIBLE UNLESS APPROVED */}
//                     <TableCell className="text-right">
//                       <div className="flex items-center justify-end gap-1.5">
                        
//                         {/* 👁️ VIEW FULL DETAILS BUTTON */}
//                         <Button
//                           size="sm"
//                           variant="ghost"
//                           className="h-8 w-8 p-0 text-slate-600 hover:text-primary hover:bg-slate-100 rounded-lg"
//                           onClick={() => setViewItem(fb)}
//                           title="View Full Lead & Feedback Details"
//                         >
//                           <Eye className="h-4 w-4" />
//                         </Button>

//                         {/* 🔒 IF APPROVED: PERMANENTLY LOCKED GREEN BADGE */}
//                         {isApproved ? (
//                           <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-300 font-bold text-xs shadow-xs select-none">
//                             <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
//                             Refunded ₹{currentCost}
//                           </span>
//                         ) : (
//                           /* 👉 BOTH APPROVE AND REJECT BUTTONS ALWAYS PRESENT FOR ADMIN */
//                           <div className="flex items-center gap-1.5">
//                             {isRejected && (
//                               <Badge variant="outline" className="text-rose-700 border-rose-200 bg-rose-50 text-[10px]">
//                                 Rejected
//                               </Badge>
//                             )}

//                             {/* APPROVE BUTTON */}
//                             <Button
//                               size="sm"
//                               className="h-8 text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-xs"
//                               onClick={() => handleOpenActionModal(fb, "approve")}
//                             >
//                               Approve (₹{currentCost})
//                             </Button>

//                             {/* REJECT BUTTON (ALWAYS VISIBLE!) */}
//                             <Button
//                               size="sm"
//                               variant="outline"
//                               className="h-8 text-xs text-rose-600 border-rose-200 hover:bg-rose-50 font-semibold"
//                               onClick={() => handleOpenActionModal(fb, "reject")}
//                             >
//                               Reject
//                             </Button>
//                           </div>
//                         )}

//                       </div>
//                     </TableCell>
//                   </TableRow>
//                 );
//               })
//             )}
//           </TableBody>
//         </Table>
//       </Card>

//       {/* 👁️ VIEW COMPLETE DETAILS MODAL */}
//       <Dialog open={!!viewItem} onOpenChange={(o) => !o && setViewItem(null)}>
//         <DialogContent className="max-w-xl max-h-[85vh] overflow-y-auto">
//           <DialogHeader>
//             <div className="flex items-center justify-between">
//               <DialogTitle className="text-lg font-bold flex items-center gap-2">
//                 <FileText className="h-5 w-5 text-primary" /> Lead & Dispute Complete Audit
//               </DialogTitle>
//               <Badge variant="outline" className="text-xs uppercase font-bold">{viewItem?.leadType || "Buy"} Lead</Badge>
//             </div>
//             <DialogDescription>Full audit information of the lead and dealer complaint.</DialogDescription>
//           </DialogHeader>

//           {viewItem && (
//             <div className="space-y-3.5 text-xs py-2">
              
//               {/* Box 1: Lead & Car Specs */}
//               <div className="p-3 bg-slate-50 border rounded-xl space-y-2">
//                 <span className="font-bold text-slate-800 text-[11px] block border-b pb-1">🚗 LEAD & CAR SPECIFICATIONS</span>
//                 <div className="grid grid-cols-2 gap-3 pt-1">
//                   <div>
//                     <span className="text-muted-foreground block text-[10px] uppercase font-semibold">Car / Lead Title</span>
//                     <b className="text-sm text-slate-900">{viewItem.carName || viewItem.leadTitle || "N/A"}</b>
//                   </div>
//                   <div>
//                     <span className="text-muted-foreground block text-[10px] uppercase font-semibold">Lead Purchase Price</span>
//                     <b className="text-sm text-emerald-700 font-extrabold">₹{viewItem.leadPrice || viewItem.price || 0}</b>
//                   </div>
//                   <div>
//                     <span className="text-muted-foreground block text-[10px] uppercase font-semibold">City</span>
//                     <span className="font-semibold text-slate-800">{viewItem.city || "N/A"}</span>
//                   </div>
//                   <div>
//                     <span className="text-muted-foreground block text-[10px] uppercase font-semibold">Fuel & Budget</span>
//                     <span className="font-semibold text-slate-800">
//                       {viewItem.fuelType} · {viewItem.budgetMin ? `₹${viewItem.budgetMin}L - ₹${viewItem.budgetMax}L` : "N/A"}
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               {/* Box 2: Customer Contact */}
//               <div className="p-3 bg-emerald-50/40 border border-emerald-100 rounded-xl space-y-1.5">
//                 <span className="font-bold text-emerald-900 text-[11px] block border-b border-emerald-100 pb-1">👤 CUSTOMER CONTACT DETAILS</span>
//                 <div className="grid grid-cols-2 gap-2 pt-1">
//                   <div><span className="text-muted-foreground block text-[10px]">Customer Name:</span><b className="text-sm">{viewItem.customerName}</b></div>
//                   <div><span className="text-muted-foreground block text-[10px]">Phone Number:</span><b className="text-sm">{viewItem.customerPhone || "N/A"}</b></div>
//                 </div>
//               </div>

//               {/* Box 3: Dealer Info */}
//               <div className="p-3 bg-blue-50/40 border border-blue-100 rounded-xl space-y-1.5">
//                 <span className="font-bold text-blue-900 text-[11px] block border-b border-blue-100 pb-1">🏢 DEALER INFORMATION</span>
//                 <div className="grid grid-cols-2 gap-2 pt-1">
//                   <div><span className="text-muted-foreground block text-[10px]">Dealer Name:</span><b>{viewItem.dealerName}</b></div>
//                   <div><span className="text-muted-foreground block text-[10px]">Firm Name:</span><span>{viewItem.dealerFirm || "N/A"}</span></div>
//                   <div><span className="text-muted-foreground block text-[10px]">Email:</span><span>{viewItem.dealerEmail}</span></div>
//                   <div><span className="text-muted-foreground block text-[10px]">Phone:</span><span>{viewItem.dealerPhone || "N/A"}</span></div>
//                 </div>
//               </div>

//               {/* Box 4: Dealer Complaint */}
//               <div className="p-3 bg-rose-50/40 border border-rose-100 rounded-xl space-y-2">
//                 <div className="flex items-center justify-between border-b border-rose-100 pb-1">
//                   <span className="font-bold text-rose-900 text-[11px]">⚠️ DEALER COMPLAINT & RATING</span>
//                   <div className="flex items-center gap-1 font-bold text-amber-500">★ {viewItem.rating}/5</div>
//                 </div>
//                 {viewItem.isRefundRequested && (
//                   <div>
//                     <span className="text-muted-foreground text-[10px] block">Dispute Reason:</span>
//                     <Badge variant="destructive" className="mt-0.5 text-[10px]">{viewItem.refundReason || "Fraud/Invalid Lead"}</Badge>
//                   </div>
//                 )}
//                 <div>
//                   <span className="text-muted-foreground text-[10px] block">Dealer's Written Message:</span>
//                   <p className="mt-1 p-2 bg-white rounded border border-rose-100 font-medium text-slate-800">
//                     {viewItem.comment || "No comment provided."}
//                   </p>
//                 </div>
//               </div>

//               {/* Box 5: Refund Audit History & Admin Reply */}
//               <div className="p-3 bg-slate-50 border rounded-xl space-y-2">
//                 <div className="flex items-center justify-between">
//                   <span className="text-muted-foreground font-semibold block text-[10px]">REFUND STATUS:</span>
//                   {viewItem.refundStatus === "approved" ? (
//                     <span className="font-bold text-emerald-600 flex items-center gap-1 text-sm">
//                       <CheckCircle2 className="h-4 w-4" /> Refunded: ₹{viewItem.refundAmount || viewItem.leadPrice || viewItem.price || 0}
//                     </span>
//                   ) : viewItem.refundStatus === "pending" ? (
//                     <span className="font-bold text-amber-600 flex items-center gap-1 text-sm">
//                       <AlertTriangle className="h-4 w-4" /> Pending Admin Review
//                     </span>
//                   ) : viewItem.refundStatus === "rejected" ? (
//                     <span className="font-bold text-rose-600 flex items-center gap-1 text-sm">
//                       <XCircle className="h-4 w-4" /> Dispute Claim Rejected
//                     </span>
//                   ) : (
//                     <span className="text-slate-600 font-medium text-xs">Standard Feedback (No refund requested)</span>
//                   )}
//                 </div>

//                 {viewItem.adminRemark && (
//                   <div className="bg-slate-900 text-white p-2.5 rounded-lg text-xs mt-1">
//                     <span className="text-slate-400 font-bold text-[10px] block uppercase">Official Admin Reply to Dealer:</span>
//                     <p className="font-medium text-slate-100 mt-0.5">"{viewItem.adminRemark}"</p>
//                   </div>
//                 )}
//               </div>

//             </div>
//           )}

//           <DialogFooter className="mt-1">
//             <Button variant="outline" onClick={() => setViewItem(null)}>Close</Button>
//             {viewItem && viewItem.refundStatus !== "approved" && (
//               <div className="flex gap-2">
//                 <Button
//                   variant="outline"
//                   className="text-rose-600 border-rose-200 hover:bg-rose-50"
//                   onClick={() => {
//                     const it = viewItem;
//                     setViewItem(null);
//                     handleOpenActionModal(it, "reject");
//                   }}
//                 >
//                   Reject Claim
//                 </Button>
//                 <Button
//                   className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
//                   onClick={() => {
//                     const it = viewItem;
//                     setViewItem(null);
//                     handleOpenActionModal(it, "approve");
//                   }}
//                 >
//                   Approve Refund (₹{viewItem.leadPrice || viewItem.price || 0})
//                 </Button>
//               </div>
//             )}
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {/* 💰 ACTION MODAL: APPROVE (WITH AMOUNT) OR REJECT (WITH MANDATORY REASON) */}
//       <Dialog open={!!actionItem} onOpenChange={(o) => !o && setActionItem(null)}>
//         <DialogContent className="max-w-md">
//           <DialogHeader>
//             <DialogTitle className="flex items-center gap-2 text-xl font-bold">
//               {actionType === "approve" ? (
//                 <span className="text-emerald-600 flex items-center gap-1.5">
//                   <CheckCircle2 className="h-5 w-5" /> Approve Wallet Refund
//                 </span>
//               ) : (
//                 <span className="text-rose-600 flex items-center gap-1.5">
//                   <XCircle className="h-5 w-5" /> Reject Refund & Send Reply
//                 </span>
//               )}
//             </DialogTitle>
//             <DialogDescription>
//               {actionType === "approve"
//                 ? "This amount will be directly credited to the dealer's wallet balance."
//                 : "Enter an explanation for rejection. This reply will be directly visible on the dealer's panel."}
//             </DialogDescription>
//           </DialogHeader>

//           {actionItem && (
//             <div className="space-y-4 py-2">
//               <div className="p-3 bg-muted/40 rounded-xl space-y-1.5 text-xs">
//                 <div className="flex justify-between">
//                   <span className="text-muted-foreground">Dealer:</span>
//                   <span className="font-bold">{actionItem.dealerName}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-muted-foreground">Customer:</span>
//                   <span className="font-bold">{actionItem.customerName} ({actionItem.customerPhone})</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-muted-foreground">Dealer Reason:</span>
//                   <span className="font-bold text-rose-600">{actionItem.refundReason || "Fraud/Invalid Lead"}</span>
//                 </div>
//                 <div className="flex justify-between border-t pt-1">
//                   <span className="text-muted-foreground">Lead Purchase Price:</span>
//                   <span className="font-bold text-slate-800 text-sm">₹{actionItem.leadPrice || actionItem.price || 0}</span>
//                 </div>
//               </div>

//               {actionType === "approve" && (
//                 <div className="space-y-1.5">
//                   <label className="text-xs font-bold text-slate-800 flex items-center justify-between">
//                     <span>Refund Amount to Credit (₹)</span>
//                     <span className="text-[10px] text-muted-foreground font-normal">Pre-filled with purchase price</span>
//                   </label>
//                   <div className="relative">
//                     <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//                     <Input
//                       type="number"
//                       value={refundAmount}
//                       onChange={(e) => setRefundAmount(Number(e.target.value))}
//                       className="pl-9 h-11 font-bold text-base"
//                     />
//                   </div>
//                 </div>
//               )}

//               {/* ADMIN REMARK / REJECTION REASON */}
//               <div className="space-y-1.5">
//                 <label className="text-xs font-bold text-slate-800 flex items-center justify-between">
//                   <span>{actionType === "approve" ? "Admin Note (Optional)" : "Rejection Reason / Reply (Required)"}</span>
//                   {actionType === "reject" && <span className="text-[10px] text-rose-600 font-bold">*Mandatory</span>}
//                 </label>
//                 <Input
//                   placeholder={actionType === "approve" ? "e.g. Verified invalid number" : "e.g. We contacted customer, number is active. Please call after 6 PM."}
//                   value={adminRemark}
//                   onChange={(e) => setAdminRemark(e.target.value)}
//                   className="h-10 text-xs"
//                 />
//               </div>
//             </div>
//           )}

//           <DialogFooter className="mt-2">
//             <Button variant="ghost" onClick={() => setActionItem(null)}>Cancel</Button>
//             <Button
//               disabled={processing}
//               className={`font-semibold ${
//                 actionType === "approve"
//                   ? "bg-emerald-600 hover:bg-emerald-700 text-white"
//                   : "bg-rose-600 hover:bg-rose-700 text-white"
//               }`}
//               onClick={handleProcessRefund}
//             >
//               {processing ? (
//                 <Loader2 className="h-4 w-4 animate-spin mr-2" />
//               ) : actionType === "approve" ? (
//                 `Credit ₹${refundAmount} to Wallet`
//               ) : (
//                 "Send Rejection Reply"
//               )}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// }






import React, { useState, useEffect, useMemo } from "react";
import { getLeadFeedbacksAdmin, processLeadRefundAdmin } from "../../services/adminService";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Dialog,
  DialogContent, 
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Star,
  Search,
  MessageSquare,
  RefreshCw,
  Loader2,
  User,
  X,
  ArrowUpDown,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  IndianRupee,
  Eye,
  FileText
} from "lucide-react";
import { toast } from "sonner";

export default function LeadFeedback() {
  const [feedbacks, setFeedbacks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("all");
  const [refundFilter, setRefundFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");

  // Dialog States
  const [actionItem, setActionItem] = useState<any>(null); // Approve/Reject Modal
  const [viewItem, setViewItem] = useState<any>(null);     // 👁️ View Full Details Modal
  const [actionType, setActionType] = useState<"approve" | "reject">("approve");
  const [refundAmount, setRefundAmount] = useState<number>(0);
  const [adminRemark, setAdminRemark] = useState<string>("");
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    setLoading(true);
    try {
      const res = await getLeadFeedbacksAdmin();
      setFeedbacks(res.data || []);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to load feedbacks");
    } finally {
      setLoading(false);
    }
  };

  const filtered = useMemo(() => {
    let result = feedbacks.filter((item) => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        item.customerName?.toLowerCase().includes(q) ||
        item.dealerName?.toLowerCase().includes(q) ||
        item.comment?.toLowerCase().includes(q) ||
        item.city?.toLowerCase().includes(q);

      const matchesRating =
        ratingFilter === "all" ||
        (ratingFilter === "low" && item.rating <= 2) ||
        (ratingFilter === "high" && item.rating >= 4) ||
        String(item.rating) === ratingFilter;

      const matchesRefund =
        refundFilter === "all" ||
        (refundFilter === "pending" && item.refundStatus === "pending") ||
        (refundFilter === "approved" && item.refundStatus === "approved") ||
        (refundFilter === "rejected" && item.refundStatus === "rejected");

      return matchesSearch && matchesRating && matchesRefund;
    });

    result = [...result].sort((a, b) => {
      const dateA = new Date(a.ratedAt).getTime();
      const dateB = new Date(b.ratedAt).getTime();
      return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [feedbacks, search, ratingFilter, refundFilter, sortOrder]);

  const stats = useMemo(() => {
    const total = feedbacks.length;
    const avg =
      total > 0
        ? (feedbacks.reduce((sum, f) => sum + (f.rating || 0), 0) / total).toFixed(1)
        : "0.0";
    const lowCount = feedbacks.filter((f) => f.rating <= 2).length;
    const pendingRefunds = feedbacks.filter((f) => f.refundStatus === "pending").length;
    return { total, avg, lowCount, pendingRefunds };
  }, [feedbacks]);

  // Open Modal for Approve OR Reject
  const handleOpenActionModal = (fb: any, type: "approve" | "reject") => {
    if (fb.refundStatus === "approved") {
      toast.info("This lead is already refunded!");
      return;
    }
    setActionItem(fb);
    setActionType(type);
    setRefundAmount(fb.refundAmount || fb.leadPrice || 0);
    setAdminRemark(type === "approve" ? "Verified invalid lead. Refund approved." : "");
  };

  // Submit Admin Decision (Approve or Reject with Mandatory Reply)
  const handleProcessRefund = async () => {
    if (!actionItem) return;
    if (actionType === "approve" && refundAmount <= 0) {
      toast.error("Refund amount must be greater than 0");
      return;
    }
    if (actionType === "reject" && !adminRemark.trim()) {
      toast.error("Rejection reason is mandatory! Dealer will read this explanation.");
      return;
    }

    setProcessing(true);
    try {
      const res = await processLeadRefundAdmin({
        leadId: actionItem.leadId,
        dealerId: actionItem.dealerId,
        action: actionType,
        refundAmount: Number(refundAmount),
        adminRemark: adminRemark.trim(),
      });

      toast.success(res.message || "Processed successfully!");

      // Optimistic instant UI update
      setFeedbacks((prev) =>
        prev.map((item) => {
          if (item.leadId === actionItem.leadId) {
            return {
              ...item,
              refundStatus: actionType === "approve" ? "approved" : "rejected",
              refundAmount: Number(refundAmount),
              adminRemark: adminRemark.trim(),
            };
          }
          return item;
        })
      );

      setActionItem(null);
      fetchFeedbacks();
    } catch (err: any) {
      toast.error(err.response?.data?.message || err.message || "Failed to process decision");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-6 p-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight flex items-center gap-2">
            <MessageSquare className="h-7 w-7 text-primary" /> Dealer Reviews & Dispute Resolution Center
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Resolve dealer complaints, reply with rejection reasons, or approve wallet refunds.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={fetchFeedbacks} disabled={loading}>
          <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} /> Refresh
        </Button>
      </div>

      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Card
          onClick={() => { setRatingFilter("all"); setRefundFilter("all"); }}
          className={`p-4 flex items-center gap-3 shadow-sm cursor-pointer hover:shadow-md ${
            ratingFilter === "all" && refundFilter === "all" ? "ring-2 ring-primary border-primary" : ""
          }`}
        >
          <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center">
            <MessageSquare className="h-4 w-4 text-primary" />
          </div>
          <div>
            <div className="text-lg font-bold leading-none">{stats.total}</div>
            <div className="text-[11px] text-muted-foreground mt-1">Total Feedbacks</div>
          </div>
        </Card>

        <Card
          onClick={() => { setRefundFilter("pending"); setRatingFilter("all"); }}
          className={`p-4 flex items-center gap-3 shadow-sm cursor-pointer hover:shadow-md ${
            refundFilter === "pending" ? "ring-2 ring-rose-500 border-rose-500 bg-rose-50/20" : ""
          }`}
        >
          <div className="h-9 w-9 rounded-lg bg-rose-100 flex items-center justify-center">
            <AlertTriangle className="h-4 w-4 text-rose-600" />
          </div>
          <div>
            <div className="text-lg font-bold leading-none text-rose-600">{stats.pendingRefunds}</div>
            <div className="text-[11px] text-muted-foreground mt-1">Pending Disputes</div>
          </div>
        </Card>

        <Card
          onClick={() => { setRatingFilter("high"); setRefundFilter("all"); }}
          className={`p-4 flex items-center gap-3 shadow-sm cursor-pointer hover:shadow-md ${
            ratingFilter === "high" ? "ring-2 ring-amber-400 border-amber-400" : ""
          }`}
        >
          <div className="h-9 w-9 rounded-lg bg-amber-100 flex items-center justify-center">
            <TrendingUp className="h-4 w-4 text-amber-600" />
          </div>
          <div>
            <div className="text-lg font-bold leading-none">{stats.avg} / 5</div>
            <div className="text-[11px] text-muted-foreground mt-1">Average Rating</div>
          </div>
        </Card>

        <Card
          onClick={() => { setRatingFilter("low"); setRefundFilter("all"); }}
          className={`p-4 flex items-center gap-3 shadow-sm cursor-pointer hover:shadow-md ${
            ratingFilter === "low" ? "ring-2 ring-slate-400 border-slate-400" : ""
          }`}
        >
          <div className="h-9 w-9 rounded-lg bg-slate-100 flex items-center justify-center">
            <Star className="h-4 w-4 text-slate-600" />
          </div>
          <div>
            <div className="text-lg font-bold leading-none">{stats.lowCount}</div>
            <div className="text-[11px] text-muted-foreground mt-1">Low Ratings (1-2★)</div>
          </div>
        </Card>
      </div>

      {/* Filter Bar */}
      <Card className="p-4 space-y-3 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search customer, dealer, or dispute..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>

          <select
            value={refundFilter}
            onChange={(e) => setRefundFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border text-xs font-semibold outline-none bg-background cursor-pointer"
          >
            <option value="all">All Disputes</option>
            <option value="pending">⏳ Pending Claims Only</option>
            <option value="approved">✅ Approved Refunds</option>
            <option value="rejected">❌ Rejected Claims</option>
          </select>

          <select
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border text-xs font-semibold outline-none bg-background cursor-pointer"
          >
            <option value="all">All Ratings</option>
            <option value="high">4 & 5 Stars</option>
            <option value="low">1 & 2 Stars</option>
          </select>

          <button
            onClick={() => setSortOrder(sortOrder === "newest" ? "oldest" : "newest")}
            className="px-3 py-2 rounded-xl border text-xs font-semibold outline-none bg-background cursor-pointer flex items-center gap-1.5"
          >
            <ArrowUpDown className="h-3.5 w-3.5" />
            {sortOrder === "newest" ? "Newest First" : "Oldest First"}
          </button>
        </div>
      </Card>

      {/* Main Table */}
      <Card className="overflow-hidden border shadow-sm">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40 text-xs uppercase font-bold">
              <TableHead>Lead Info</TableHead>
              <TableHead>Reviewed By Dealer</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead>Dispute & Complaint</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Admin Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
                  <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" /> Loading feedbacks...
                </TableCell>
              </TableRow>
            ) : filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
                  No dealer feedback or disputes found.
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((fb, idx) => {
                const isApproved = fb.refundStatus === "approved";
                const isRejected = fb.refundStatus === "rejected";
                const currentCost = fb.refundAmount || fb.leadPrice || 0;

                return (
                  <TableRow key={idx} className="hover:bg-muted/30 transition-colors">
                    <TableCell>
                      <div className="font-bold text-sm">{fb.customerName}</div>
                      <div className="text-xs text-muted-foreground">{fb.customerPhone} · {fb.city}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-[9px] uppercase">{fb.leadType} Lead</Badge>
                        <span className="text-[11px] font-bold text-slate-700">Cost: ₹{currentCost}</span>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="font-semibold text-sm flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5 text-muted-foreground" />
                        {fb.dealerName}
                      </div>
                      <div className="text-xs text-muted-foreground">{fb.dealerEmail}</div>
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={14}
                            className={star <= fb.rating ? "fill-amber-400 text-amber-400" : "text-slate-200"}
                          />
                        ))}
                        <span className="font-bold text-xs ml-1">({fb.rating}/5)</span>
                      </div>
                    </TableCell>

                    <TableCell className="max-w-md">
                      {fb.isRefundRequested && (
                        <div className="mb-1 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-rose-100 text-rose-700 border border-rose-200">
                          <AlertTriangle className="h-3 w-3" /> Dispute: {fb.refundReason}
                        </div>
                      )}
                      <p className="text-xs font-medium text-slate-700 truncate max-w-xs" title={fb.comment}>
                        {fb.comment || "No comment provided."}
                      </p>
                      {fb.adminRemark && (
                        <p className="text-[11px] text-blue-700 font-semibold mt-1 bg-blue-50 p-1.5 rounded border border-blue-100">
                          ↳ <b>Admin Reply:</b> "{fb.adminRemark}"
                        </p>
                      )}
                    </TableCell>

                    <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                      {new Date(fb.ratedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                    </TableCell>

                    {/* 🔥 BOTH ACTIONS ALWAYS AVAILABLE UNLESS APPROVED */}
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        
                        {/* Eye Button */}
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-8 w-8 p-0 text-slate-600 hover:text-primary hover:bg-slate-100 rounded-lg"
                          onClick={() => setViewItem(fb)}
                          title="View Full Lead & Feedback Audit"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>

                        {/* If Approved: Button is gone permanently */}
                        {isApproved ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-300 font-bold text-xs shadow-xs select-none">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                            Refunded ₹{currentCost}
                          </span>
                        ) : (
                          /* 👉 BOTH APPROVE AND REJECT BUTTONS ALWAYS PRESENT */
                          <div className="flex items-center gap-1.5">
                            {isRejected && (
                              <Badge variant="outline" className="text-rose-700 border-rose-200 bg-rose-50 text-[10px]">
                                Rejected
                              </Badge>
                            )}

                            {/* Approve */}
                            <Button
                              size="sm"
                              className="h-8 text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
                              onClick={() => handleOpenActionModal(fb, "approve")}
                            >
                              Approve (₹{currentCost})
                            </Button>

                            {/* Reject (Opens mandatory reply modal) */}
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-8 text-xs text-rose-600 border-rose-200 hover:bg-rose-50 font-semibold"
                              onClick={() => handleOpenActionModal(fb, "reject")}
                            >
                              Reject
                            </Button>
                          </div>
                        )}

                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </Card>

      {/* 👁️ VIEW AUDIT MODAL */}
      <Dialog open={!!viewItem} onOpenChange={(o) => !o && setViewItem(null)}>
        <DialogContent className="max-w-xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle className="text-lg font-bold flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" /> Dispute Resolution Complete Audit
              </DialogTitle>
              <Badge variant="outline" className="text-xs uppercase font-bold">{viewItem?.leadType || "Buy"} Lead</Badge>
            </div>
            <DialogDescription>Full verification details of customer inquiry and dealer complaint.</DialogDescription>
          </DialogHeader>

          {viewItem && (
            <div className="space-y-3.5 text-xs py-2">
              <div className="p-3 bg-slate-50 border rounded-xl space-y-2">
                <span className="font-bold text-slate-800 text-[11px] block border-b pb-1">🚗 LEAD SPECIFICATIONS</span>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <span className="text-muted-foreground block text-[10px] uppercase font-semibold">Customer Name</span>
                    <b className="text-sm text-slate-900">{viewItem.customerName}</b>
                  </div>
                  <div>
                    <span className="text-muted-foreground block text-[10px] uppercase font-semibold">Customer Phone</span>
                    <b className="text-sm text-slate-900">{viewItem.customerPhone || "N/A"}</b>
                  </div>
                  <div>
                    <span className="text-muted-foreground block text-[10px] uppercase font-semibold">City</span>
                    <span className="font-semibold">{viewItem.city}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block text-[10px] uppercase font-semibold">Original Purchase Price</span>
                    <b className="text-sm text-emerald-700">₹{viewItem.leadPrice || 0}</b>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-blue-50/40 border border-blue-100 rounded-xl space-y-1.5">
                <span className="font-bold text-blue-900 text-[11px] block border-b border-blue-100 pb-1">🏢 DEALER INFORMATION</span>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div><span className="text-muted-foreground block text-[10px]">Dealer:</span><b>{viewItem.dealerName}</b></div>
                  <div><span className="text-muted-foreground block text-[10px]">Firm Name:</span><span>{viewItem.dealerFirm || "N/A"}</span></div>
                  <div><span className="text-muted-foreground block text-[10px]">Email:</span><span>{viewItem.dealerEmail}</span></div>
                  <div><span className="text-muted-foreground block text-[10px]">Phone:</span><span>{viewItem.dealerPhone || "N/A"}</span></div>
                </div>
              </div>

              <div className="p-3 bg-rose-50/40 border border-rose-100 rounded-xl space-y-2">
                <div className="flex items-center justify-between border-b border-rose-100 pb-1">
                  <span className="font-bold text-rose-900 text-[11px]">⚠️ DEALER COMPLAINT</span>
                  <div className="flex items-center gap-1 font-bold text-amber-500">★ {viewItem.rating}/5</div>
                </div>
                <div>
                  <span className="text-muted-foreground text-[10px] block">Dispute Reason:</span>
                  <Badge variant="destructive" className="mt-0.5 text-[10px]">{viewItem.refundReason || "Fraud Lead"}</Badge>
                </div>
                <div>
                  <span className="text-muted-foreground text-[10px] block">Dealer's Written Message:</span>
                  <p className="mt-1 p-2 bg-white rounded border border-rose-100 font-medium text-slate-800">
                    {viewItem.comment || "No comment provided."}
                  </p>
                </div>
              </div>

              {viewItem.adminRemark && (
                <div className="p-3 bg-slate-900 text-white rounded-xl space-y-1">
                  <span className="text-slate-400 font-bold text-[10px] block uppercase">Official Admin Reply to Dealer:</span>
                  <p className="font-medium text-slate-100 pl-3 border-l-2 border-blue-500 mt-1">"{viewItem.adminRemark}"</p>
                </div>
              )}
            </div>
          )}

          <DialogFooter className="mt-1">
            <Button variant="outline" onClick={() => setViewItem(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 💰 ACTION MODAL: APPROVE (WITH AMOUNT) OR REJECT (WITH MANDATORY REASON) */}
      <Dialog open={!!actionItem} onOpenChange={(o) => !o && setActionItem(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl font-bold">
              {actionType === "approve" ? (
                <span className="text-emerald-600 flex items-center gap-1.5">
                  <CheckCircle2 className="h-5 w-5" /> Approve Wallet Refund
                </span>
              ) : (
                <span className="text-rose-600 flex items-center gap-1.5">
                  <XCircle className="h-5 w-5" /> Reject Claim & Send Reply to Dealer
                </span>
              )}
            </DialogTitle>
            <DialogDescription>
              {actionType === "approve"
                ? "This amount will be directly credited to the dealer's wallet balance."
                : "Enter an explanation for rejection. This reply will be directly visible on the dealer's panel."}
            </DialogDescription>
          </DialogHeader>

          {actionItem && (
            <div className="space-y-4 py-2">
              <div className="p-3 bg-muted/40 rounded-xl space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Dealer:</span>
                  <span className="font-bold">{actionItem.dealerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Customer:</span>
                  <span className="font-bold">{actionItem.customerName} ({actionItem.customerPhone})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Dealer Reason:</span>
                  <span className="font-bold text-rose-600">{actionItem.refundReason || "Fraud/Invalid Lead"}</span>
                </div>
                <div className="flex justify-between border-t pt-1">
                  <span className="text-muted-foreground">Lead Purchase Price:</span>
                  <span className="font-bold text-slate-800 text-sm">₹{actionItem.leadPrice || 0}</span>
                </div>
              </div>

              {actionType === "approve" && (
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-800 flex items-center justify-between">
                    <span>Refund Amount to Credit (₹)</span>
                    <span className="text-[10px] text-muted-foreground font-normal">Pre-filled with purchase price</span>
                  </label>
                  <div className="relative">
                    <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="number"
                      value={refundAmount}
                      onChange={(e) => setRefundAmount(Number(e.target.value))}
                      className="pl-9 h-11 font-bold text-base"
                    />
                  </div>
                </div>
              )}

              {/* ADMIN REMARK / REJECTION REASON */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-800 flex items-center justify-between">
                  <span>{actionType === "approve" ? "Admin Note (Optional)" : "Rejection Reason / Reply (Required)"}</span>
                  {actionType === "reject" && <span className="text-[10px] text-rose-600 font-bold">*Mandatory</span>}
                </label>
                <Input
                  placeholder={actionType === "approve" ? "e.g. Verified invalid number" : "e.g. We contacted customer, number is active. Please call after 6 PM."}
                  value={adminRemark}
                  onChange={(e) => setAdminRemark(e.target.value)}
                  className="h-10 text-xs"
                />
              </div>
            </div>
          )}

          <DialogFooter className="mt-2">
            <Button variant="ghost" onClick={() => setActionItem(null)}>Cancel</Button>
            <Button
              disabled={processing}
              className={`font-semibold ${
                actionType === "approve"
                  ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                  : "bg-rose-600 hover:bg-rose-700 text-white"
              }`}
              onClick={handleProcessRefund}
            >
              {processing ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : actionType === "approve" ? (
                `Credit ₹${refundAmount} to Wallet`
              ) : (
                "Send Rejection Reply"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
} 