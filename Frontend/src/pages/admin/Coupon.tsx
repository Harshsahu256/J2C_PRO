// import { useState, useEffect } from "react";
// import { getAllDealers, createAndAssignCoupon, getAllCouponsAdmin, deleteCouponAdmin } from "../../services/adminService";
// import { Card } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Badge } from "@/components/ui/badge";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// import { toast } from "sonner";
// import { Trash2, Ticket, Percent, User, PlusCircle, Calendar } from "lucide-react";

// export default function AdminCoupons() {
//   const [dealers, setDealers] = useState([]);
//   const [coupons, setCoupons] = useState([]);
//   const [code, setCode] = useState("");
//   const [discountPercent, setDiscountPercent] = useState("");
//   const [selectedDealer, setSelectedDealer] = useState("");
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     fetchDealers();
//     fetchCoupons();
//   }, []);

//   const fetchDealers = async () => {
//     try {
//       const res = await getAllDealers();
//       setDealers(res.dealers || res.users || res.data || []);
//     } catch (err) {
//       console.error("Failed to fetch dealers", err);
//     }
//   };

//   const fetchCoupons = async () => {
//     try {
//       const res = await getAllCouponsAdmin();
//       setCoupons(res.data || []);
//     } catch (err) {
//       console.error("Failed to fetch coupons", err);
//     }
//   };

//   const handleCreateCoupon = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!code || !discountPercent || !selectedDealer) {
//       toast.error("Please fill in all required fields");
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await createAndAssignCoupon({
//         code,
//         discountPercent: Number(discountPercent),
//         dealerId: selectedDealer,
//       });

//       if (res.success) {
//         toast.success(res.message);
//         setCode("");
//         setDiscountPercent("");
//         setSelectedDealer("");
//         fetchCoupons();
//       }
//     } catch (err: any) {
//       toast.error(err.message || err.response?.data?.message || "Failed to create coupon");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id: string) => {
//     try {
//       const res = await deleteCouponAdmin(id);
//       if (res.success) {
//         toast.success("Coupon deleted successfully");
//         fetchCoupons();
//       }
//     } catch (err: any) {
//       toast.error(err.message || "Failed to delete coupon");
//     }
//   };

//   return (
//     <div className="space-y-8 p-6 max-w-7xl mx-auto animate-fade-in">
//       {/* Header */}
//       <div className="flex flex-col gap-1">
//         <h1 className="text-2xl font-extrabold tracking-tight flex items-center gap-2.5">
//           <Ticket className="h-8 w-8 text-primary" />
//           Dealer Coupons Management
//         </h1>
//         <p className="text-muted-foreground text-sm">
//           Create custom discount coupons and assign them exclusively to specific dealers for their wallet recharges.
//         </p>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//         {/* Create & Assign Coupon Card */}
//         <Card className="p-6 lg:col-span-1 shadow-elegant border-border/60 h-fit">
//           <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
//             <PlusCircle className="h-5 w-5 text-primary" />
//             Create & Assign Coupon
//           </h3>
//           <form onSubmit={handleCreateCoupon} className="space-y-4">
//             <div className="space-y-1.5">
//               <Label className="text-xs uppercase font-bold text-muted-foreground">Coupon Code</Label>
//               <Input 
//                 placeholder="e.g. SPECIAL30" 
//                 value={code} 
//                 onChange={(e) => setCode(e.target.value.toUpperCase())} 
//                 className="font-mono uppercase font-semibold"
//               />
//             </div>
//             <div className="space-y-1.5">
//               <Label className="text-xs uppercase font-bold text-muted-foreground">Discount Percentage (%)</Label>
//               <div className="relative">
//                 <Input 
//                   type="number" 
//                   placeholder="e.g. 25" 
//                   value={discountPercent} 
//                   onChange={(e) => setDiscountPercent(e.target.value)} 
//                   className="pr-8"
//                 />
//                 <Percent className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//               </div>
//             </div>
//             <div className="space-y-1.5">
//               <Label className="text-xs uppercase font-bold text-muted-foreground">Assign to Specific Dealer</Label>
//               <Select value={selectedDealer} onValueChange={setSelectedDealer}>
//                 <SelectTrigger>
//                   <SelectValue placeholder="Select a dealer..." />
//                 </SelectTrigger>
//                 <SelectContent>
//                   {dealers.map((d: any) => (
//                     <SelectItem key={d._id} value={d._id}>
//                       {d.fullName} <span className="text-muted-foreground text-xs">({d.email})</span>
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>
//             <Button type="submit" disabled={loading} className="w-full bg-gradient-primary shadow-lg-primary mt-2">
//               {loading ? "Creating Coupon..." : "Create & Assign Coupon"}
//             </Button>
//           </form>
//         </Card>

//         {/* Assigned Coupons History Table */}
//         <Card className="p-6 lg:col-span-2 shadow-elegant border-border/60">
//           <div className="flex items-center justify-between mb-4">
//             <h3 className="font-bold text-lg">Assigned Coupons History</h3>
//             <Badge variant="outline" className="px-3 py-1 font-mono text-xs">
//               Total: {coupons.length}
//             </Badge>
//           </div>
//           <div className="overflow-x-auto">
//             <Table>
//               <TableHeader>
//                 <TableRow className="bg-muted/40">
//                   <TableHead className="font-bold">Code</TableHead>
//                   <TableHead className="font-bold">Discount</TableHead>
//                   <TableHead className="font-bold">Assigned To</TableHead>
//                   <TableHead className="font-bold">Status</TableHead>
//                   <TableHead className="font-bold">Used Date</TableHead>
//                   <TableHead className="text-right font-bold">Action</TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {coupons.map((c: any) => (
//                   <TableRow key={c._id} className="hover:bg-muted/30 transition-smooth">
//                     <TableCell className="font-mono font-bold text-primary text-base">
//                       {c.code}
//                     </TableCell>
//                     <TableCell className="font-bold text-success">
//                       +{c.discountPercent}%
//                     </TableCell>
//                     <TableCell>
//                       <div className="font-semibold flex items-center gap-1.5">
//                         <User className="h-3.5 w-3.5 text-muted-foreground" />
//                         {c.assignedTo?.fullName || "N/A"}
//                       </div>
//                       <div className="text-xs text-muted-foreground">{c.assignedTo?.email}</div>
//                     </TableCell>
//                     <TableCell>
//                       <Badge 
//                         variant={c.status === "active" ? "default" : "secondary"}
//                         className={c.status === "active" ? "bg-success text-success-foreground hover:bg-success" : ""}
//                       >
//                         {c.status.toUpperCase()}
//                       </Badge>
//                     </TableCell>
//                     <TableCell className="text-xs text-muted-foreground">
//                       {c.usedDate ? (
//                         <span className="flex items-center gap-1">
//                           <Calendar className="h-3 w-3" />
//                           {new Date(c.usedDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
//                         </span>
//                       ) : "—"}
//                     </TableCell>
//                     <TableCell className="text-right">
//                       <Button 
//                         variant="ghost" 
//                         size="sm" 
//                         onClick={() => handleDelete(c._id)} 
//                         className="text-destructive hover:bg-destructive/10 h-8 w-8 p-0 rounded-full"
//                       >
//                         <Trash2 className="h-4 w-4" />
//                       </Button>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//                 {coupons.length === 0 && (
//                   <TableRow>
//                     <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
//                       <Ticket className="h-10 w-10 mx-auto mb-2 opacity-30" />
//                       <p className="font-medium">No custom coupons created yet.</p>
//                       <p className="text-xs opacity-70">Create a coupon from the left form to get started.</p>
//                     </TableCell>
//                   </TableRow>
//                 )}
//               </TableBody>
//             </Table>
//           </div>
//         </Card>
//       </div>
//     </div>
//   );
// }


// import { useState, useEffect, useMemo } from "react";
// import { getAllDealers, createAndAssignCoupon, getAllCouponsAdmin, deleteCouponAdmin } from "../../services/adminService";
// import { Card } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Badge } from "@/components/ui/badge";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// import { toast } from "sonner";
// import { Trash2, Ticket, Percent, User, PlusCircle, Calendar, Search, X, CheckCircle2, Clock, SlidersHorizontal } from "lucide-react";

// export default function AdminCoupons() {
//   const [dealers, setDealers] = useState([]);
//   const [coupons, setCoupons] = useState([]);
//   const [code, setCode] = useState("");
//   const [discountPercent, setDiscountPercent] = useState("");
//   const [selectedDealer, setSelectedDealer] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [pageLoading, setPageLoading] = useState(true);

//   // Filters
//   const [search, setSearch] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [dealerFilter, setDealerFilter] = useState("all");

//   useEffect(() => {
//     Promise.all([fetchDealers(), fetchCoupons()]).finally(() => setPageLoading(false));
//   }, []);

//   const fetchDealers = async () => {
//     try {
//       const res = await getAllDealers();
//       setDealers(res.dealers || res.users || res.data || []);
//     } catch (err) {
//       console.error("Failed to fetch dealers", err);
//     }
//   };

//   const fetchCoupons = async () => {
//     try {
//       const res = await getAllCouponsAdmin();
//       setCoupons(res.data || []);
//     } catch (err) {
//       console.error("Failed to fetch coupons", err);
//     }
//   };

//   const handleCreateCoupon = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!code || !discountPercent || !selectedDealer) {
//       toast.error("Please fill in all required fields");
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await createAndAssignCoupon({
//         code,
//         discountPercent: Number(discountPercent),
//         dealerId: selectedDealer,
//       });

//       if (res.success) {
//         toast.success(res.message);
//         setCode("");
//         setDiscountPercent("");
//         setSelectedDealer("");
//         fetchCoupons();
//       }
//     } catch (err: any) {
//       toast.error(err.message || err.response?.data?.message || "Failed to create coupon");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id: string) => {
//     try {
//       const res = await deleteCouponAdmin(id);
//       if (res.success) {
//         toast.success("Coupon deleted successfully");
//         fetchCoupons();
//       }
//     } catch (err: any) {
//       toast.error(err.message || "Failed to delete coupon");
//     }
//   };

//   // Derived stats
//   const stats = useMemo(() => {
//     const total = coupons.length;
//     const active = coupons.filter((c: any) => c.status === "active").length;
//     const used = coupons.filter((c: any) => c.status !== "active").length;
//     return { total, active, used };
//   }, [coupons]);

//   // Filtered rows
//   const filteredCoupons = useMemo(() => {
//     return coupons.filter((c: any) => {
//       const matchesSearch =
//         search.trim() === "" ||
//         c.code?.toLowerCase().includes(search.trim().toLowerCase()) ||
//         c.assignedTo?.fullName?.toLowerCase().includes(search.trim().toLowerCase()) ||
//         c.assignedTo?.email?.toLowerCase().includes(search.trim().toLowerCase());
//       const matchesStatus = statusFilter === "all" || c.status === statusFilter;
//       const matchesDealer = dealerFilter === "all" || c.assignedTo?._id === dealerFilter;
//       return matchesSearch && matchesStatus && matchesDealer;
//     });
//   }, [coupons, search, statusFilter, dealerFilter]);

//   const hasActiveFilters = search.trim() !== "" || statusFilter !== "all" || dealerFilter !== "all";

//   const clearFilters = () => {
//     setSearch("");
//     setStatusFilter("all");
//     setDealerFilter("all");
//   };

//   return (
//     <div className="space-y-8 p-6 max-w-7xl mx-auto animate-fade-in">
//       {/* Header */}
//       <div className="flex flex-col gap-1">
//         <h1 className="text-2xl font-extrabold tracking-tight flex items-center gap-2.5">
//           <Ticket className="h-8 w-8 text-primary" />
//           Dealer Coupons Management
//         </h1>
//         <p className="text-muted-foreground text-sm">
//           Create custom discount coupons and assign them exclusively to specific dealers for their wallet recharges.
//         </p>
//       </div>

//       {/* Summary stats */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//         <Card className="p-4 border-border/60 flex items-center gap-3">
//           <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
//             <Ticket className="h-5 w-5 text-primary" />
//           </div>
//           <div>
//             <p className="text-2xl font-bold leading-none">{stats.total}</p>
//             <p className="text-xs text-muted-foreground mt-1">Total coupons</p>
//           </div>
//         </Card>
//         <Card className="p-4 border-border/60 flex items-center gap-3">
//           <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center shrink-0">
//             <CheckCircle2 className="h-5 w-5 text-success" />
//           </div>
//           <div>
//             <p className="text-2xl font-bold leading-none">{stats.active}</p>
//             <p className="text-xs text-muted-foreground mt-1">Active</p>
//           </div>
//         </Card>
//         <Card className="p-4 border-border/60 flex items-center gap-3">
//           <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
//             <Clock className="h-5 w-5 text-muted-foreground" />
//           </div>
//           <div>
//             <p className="text-2xl font-bold leading-none">{stats.used}</p>
//             <p className="text-xs text-muted-foreground mt-1">Used / inactive</p>
//           </div>
//         </Card>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//         {/* Create & Assign Coupon Card */}
//         <Card className="p-6 lg:col-span-1 shadow-elegant border-border/60 h-fit lg:sticky lg:top-6">
//           <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
//             <PlusCircle className="h-5 w-5 text-primary" />
//             Create & Assign Coupon
//           </h3>
//           <form onSubmit={handleCreateCoupon} className="space-y-4">
//             <div className="space-y-1.5">
//               <Label className="text-xs uppercase font-bold text-muted-foreground">Coupon Code</Label>
//               <Input
//                 placeholder="e.g. SPECIAL30"
//                 value={code}
//                 onChange={(e) => setCode(e.target.value.toUpperCase())}
//                 className="font-mono uppercase font-semibold"
//               />
//             </div>
//             <div className="space-y-1.5">
//               <Label className="text-xs uppercase font-bold text-muted-foreground">Discount Percentage (%)</Label>
//               <div className="relative">
//                 <Input
//                   type="number"
//                   placeholder="e.g. 25"
//                   value={discountPercent}
//                   onChange={(e) => setDiscountPercent(e.target.value)}
//                   className="pr-8"
//                   min={0}
//                   max={100}
//                 />
//                 <Percent className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//               </div>
//             </div>
//             <div className="space-y-1.5">
//               <Label className="text-xs uppercase font-bold text-muted-foreground">Assign to Specific Dealer</Label>
//               <Select value={selectedDealer} onValueChange={setSelectedDealer}>
//                 <SelectTrigger>
//                   <SelectValue placeholder="Select a dealer..." />
//                 </SelectTrigger>
//                 <SelectContent>
//                   {dealers.map((d: any) => (
//                     <SelectItem key={d._id} value={d._id}>
//                       {d.fullName} <span className="text-muted-foreground text-xs">({d.email})</span>
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>
//             <Button type="submit" disabled={loading} className="w-full bg-gradient-primary shadow-lg-primary mt-2">
//               {loading ? "Creating Coupon..." : "Create & Assign Coupon"}
//             </Button>
//           </form>
//         </Card>

//         {/* Assigned Coupons History Table */}
//         <Card className="p-6 lg:col-span-2 shadow-elegant border-border/60">
//           <div className="flex flex-col gap-4 mb-4">
//             <div className="flex items-center justify-between">
//               <h3 className="font-bold text-lg">Assigned Coupons History</h3>
//               <Badge variant="outline" className="px-3 py-1 font-mono text-xs">
//                 {filteredCoupons.length} of {coupons.length}
//               </Badge>
//             </div>

//             {/* Filters */}
//             <div className="flex flex-col sm:flex-row gap-3">
//               <div className="relative flex-1">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//                 <Input
//                   placeholder="Search by code, dealer name or email..."
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   className="pl-9"
//                 />
//               </div>
//               <Select value={statusFilter} onValueChange={setStatusFilter}>
//                 <SelectTrigger className="sm:w-[150px]">
//                   <SelectValue placeholder="Status" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="all">All statuses</SelectItem>
//                   <SelectItem value="active">Active</SelectItem>
//                   <SelectItem value="used">Used</SelectItem>
//                   <SelectItem value="expired">Expired</SelectItem>
//                 </SelectContent>
//               </Select>
//               <Select value={dealerFilter} onValueChange={setDealerFilter}>
//                 <SelectTrigger className="sm:w-[190px]">
//                   <SelectValue placeholder="Dealer" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="all">All dealers</SelectItem>
//                   {dealers.map((d: any) => (
//                     <SelectItem key={d._id} value={d._id}>
//                       {d.fullName}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//               {hasActiveFilters && (
//                 <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground shrink-0">
//                   <X className="h-3.5 w-3.5 mr-1" />
//                   Clear
//                 </Button>
//               )}
//             </div>
//           </div>

//           <div className="overflow-x-auto rounded-lg border border-border/60">
//             <Table>
//               <TableHeader>
//                 <TableRow className="bg-muted/40">
//                   <TableHead className="font-bold">Code</TableHead>
//                   <TableHead className="font-bold">Discount</TableHead>
//                   <TableHead className="font-bold">Assigned To</TableHead>
//                   <TableHead className="font-bold">Status</TableHead>
//                   <TableHead className="font-bold">Used Date</TableHead>
//                   <TableHead className="text-right font-bold">Action</TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {pageLoading && (
//                   <TableRow>
//                     <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
//                       Loading coupons...
//                     </TableCell>
//                   </TableRow>
//                 )}

//                 {!pageLoading &&
//                   filteredCoupons.map((c: any) => (
//                     <TableRow key={c._id} className="hover:bg-muted/30 transition-smooth">
//                       <TableCell className="font-mono font-bold text-primary text-base">{c.code}</TableCell>
//                       <TableCell className="font-bold text-success">+{c.discountPercent}%</TableCell>
//                       <TableCell>
//                         <div className="font-semibold flex items-center gap-1.5">
//                           <User className="h-3.5 w-3.5 text-muted-foreground" />
//                           {c.assignedTo?.fullName || "N/A"}
//                         </div>
//                         <div className="text-xs text-muted-foreground">{c.assignedTo?.email}</div>
//                       </TableCell>
//                       <TableCell>
//                         <Badge
//                           variant={c.status === "active" ? "default" : "secondary"}
//                           className={c.status === "active" ? "bg-success text-success-foreground hover:bg-success" : ""}
//                         >
//                           {c.status.toUpperCase()}
//                         </Badge>
//                       </TableCell>
//                       <TableCell className="text-xs text-muted-foreground">
//                         {c.usedDate ? (
//                           <span className="flex items-center gap-1">
//                             <Calendar className="h-3 w-3" />
//                             {new Date(c.usedDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
//                           </span>
//                         ) : (
//                           "—"
//                         )}
//                       </TableCell>
//                       <TableCell className="text-right">
//                         <Button
//                           variant="ghost"
//                           size="sm"
//                           onClick={() => handleDelete(c._id)}
//                           className="text-destructive hover:bg-destructive/10 h-8 w-8 p-0 rounded-full"
//                         >
//                           <Trash2 className="h-4 w-4" />
//                         </Button>
//                       </TableCell>
//                     </TableRow>
//                   ))}

//                 {!pageLoading && filteredCoupons.length === 0 && coupons.length > 0 && (
//                   <TableRow>
//                     <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
//                       <SlidersHorizontal className="h-10 w-10 mx-auto mb-2 opacity-30" />
//                       <p className="font-medium">No coupons match your filters.</p>
//                       <Button variant="link" size="sm" onClick={clearFilters} className="mt-1">
//                         Clear filters
//                       </Button>
//                     </TableCell>
//                   </TableRow>
//                 )}

//                 {!pageLoading && coupons.length === 0 && (
//                   <TableRow>
//                     <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
//                       <Ticket className="h-10 w-10 mx-auto mb-2 opacity-30" />
//                       <p className="font-medium">No custom coupons created yet.</p>
//                       <p className="text-xs opacity-70">Create a coupon from the left form to get started.</p>
//                     </TableCell>
//                   </TableRow>
//                 )}
//               </TableBody>
//             </Table>
//           </div>
//         </Card>
//       </div>
//     </div>
//   );
// }


import { useState, useEffect, useMemo } from "react";
import { getAllDealers, createAndAssignCoupon, getAllCouponsAdmin, deleteCouponAdmin } from "../../services/adminService";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import { Trash2, Ticket, Percent, User, PlusCircle, Calendar, Search, X, CheckCircle2, Clock, SlidersHorizontal } from "lucide-react";

export default function AdminCoupons() {
  const [dealers, setDealers] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [code, setCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState("");
  const [selectedDealer, setSelectedDealer] = useState("");
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dealerFilter, setDealerFilter] = useState("all");

  useEffect(() => {
    Promise.all([fetchDealers(), fetchCoupons()]).finally(() => setPageLoading(false));
  }, []);

  const fetchDealers = async () => {
    try {
      const res = await getAllDealers();
      setDealers(res.dealers || res.users || res.data || []);
    } catch (err) {
      console.error("Failed to fetch dealers", err);
    }
  };

  const fetchCoupons = async () => {
    try {
      const res = await getAllCouponsAdmin();
      setCoupons(res.data || []);
    } catch (err) {
      console.error("Failed to fetch coupons", err);
    }
  };

  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code || !discountPercent || !selectedDealer) {
      toast.error("Please fill in all required fields");
      return;
    }

    setLoading(true);
    try {
      const res = await createAndAssignCoupon({
        code,
        discountPercent: Number(discountPercent),
        dealerId: selectedDealer,
      });

      if (res.success) {
        toast.success(res.message);
        setCode("");
        setDiscountPercent("");
        setSelectedDealer("");
        fetchCoupons();
      }
    } catch (err: any) {
      toast.error(err.message || err.response?.data?.message || "Failed to create coupon");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await deleteCouponAdmin(id);
      if (res.success) {
        toast.success("Coupon deleted successfully");
        fetchCoupons();
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to delete coupon");
    }
  };

  // Derived stats
  const stats = useMemo(() => {
    const total = coupons.length;
    const active = coupons.filter((c: any) => c.status === "active").length;
    const used = coupons.filter((c: any) => c.status !== "active").length;
    return { total, active, used };
  }, [coupons]);

  // Filtered rows
  const filteredCoupons = useMemo(() => {
    return coupons.filter((c: any) => {
      const matchesSearch =
        search.trim() === "" ||
        c.code?.toLowerCase().includes(search.trim().toLowerCase()) ||
        c.assignedTo?.fullName?.toLowerCase().includes(search.trim().toLowerCase()) ||
        c.assignedTo?.email?.toLowerCase().includes(search.trim().toLowerCase());
      const matchesStatus = statusFilter === "all" || c.status === statusFilter;
      const matchesDealer = dealerFilter === "all" || c.assignedTo?._id === dealerFilter;
      return matchesSearch && matchesStatus && matchesDealer;
    });
  }, [coupons, search, statusFilter, dealerFilter]);

  const hasActiveFilters = search.trim() !== "" || statusFilter !== "all" || dealerFilter !== "all";

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("all");
    setDealerFilter("all");
  };

  // 🔥 KPI card click → applies status filter
  const handleStatCardClick = (value: string) => {
    setStatusFilter((prev) => (prev === value ? "all" : value));
  };

  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header — matches Banner Management style */}
      <div className="flex flex-col gap-1.5 border-b border-border/60 pb-5">
     <h1 className="text-2xl font-bold tracking-tight text-foreground">
  Dealer Coupons Management
</h1>
        <p className="text-muted-foreground text-[14px]">
          Create, assign and manage custom discount coupons for dealer wallet recharges.
        </p>
      </div>

      {/* Summary stats — now clickable, act as status filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => setStatusFilter("all")}
          className={`text-left p-4 rounded-xl border transition-all flex items-center gap-3 ${
            statusFilter === "all"
              ? "border-primary bg-primary/5 shadow-sm ring-1 ring-primary/30"
              : "border-border/60 bg-card hover:bg-muted/40 hover:border-border"
          }`}
        >
          <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <Ticket className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-2xl font-bold leading-none">{stats.total}</p>
            <p className="text-xs text-muted-foreground mt-1">Total coupons</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleStatCardClick("active")}
          className={`text-left p-4 rounded-xl border transition-all flex items-center gap-3 ${
            statusFilter === "active"
              ? "border-success bg-success/5 shadow-sm ring-1 ring-success/30"
              : "border-border/60 bg-card hover:bg-muted/40 hover:border-border"
          }`}
        >
          <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center shrink-0">
            <CheckCircle2 className="h-5 w-5 text-success" />
          </div>
          <div>
            <p className="text-2xl font-bold leading-none">{stats.active}</p>
            <p className="text-xs text-muted-foreground mt-1">Active</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleStatCardClick("used")}
          className={`text-left p-4 rounded-xl border transition-all flex items-center gap-3 ${
            statusFilter === "used"
              ? "border-slate-400 bg-muted shadow-sm ring-1 ring-slate-300"
              : "border-border/60 bg-card hover:bg-muted/40 hover:border-border"
          }`}
        >
          <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
            <Clock className="h-5 w-5 text-muted-foreground" />
          </div>
          <div>
            <p className="text-2xl font-bold leading-none">{stats.used}</p>
            <p className="text-xs text-muted-foreground mt-1">Used / inactive</p>
          </div>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Create & Assign Coupon Card */}
        <Card className="p-6 lg:col-span-1 shadow-elegant border-border/60 h-fit lg:sticky lg:top-6">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
            <PlusCircle className="h-5 w-5 text-primary" />
            Create & Assign Coupon
          </h3>
          <form onSubmit={handleCreateCoupon} className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs uppercase font-bold text-muted-foreground">Coupon Code</Label>
              <Input
                placeholder="e.g. SPECIAL30"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                className="font-mono uppercase font-semibold"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs uppercase font-bold text-muted-foreground">Discount Percentage (%)</Label>
              <div className="relative">
                <Input
                  type="number"
                  placeholder="e.g. 25"
                  value={discountPercent}
                  onChange={(e) => setDiscountPercent(e.target.value)}
                  className="pr-8"
                  min={0}
                  max={100}
                />
                <Percent className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs uppercase font-bold text-muted-foreground">Assign to Specific Dealer</Label>
              <Select value={selectedDealer} onValueChange={setSelectedDealer}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a dealer..." />
                </SelectTrigger>
                <SelectContent>
                  {dealers.map((d: any) => (
                    <SelectItem key={d._id} value={d._id}>
                      {d.fullName} <span className="text-muted-foreground text-xs">({d.email})</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" disabled={loading} className="w-full bg-gradient-primary shadow-lg-primary mt-2">
              {loading ? "Creating Coupon..." : "Create & Assign Coupon"}
            </Button>
          </form>
        </Card>

        {/* Assigned Coupons History Table */}
        <Card className="p-6 lg:col-span-2 shadow-elegant border-border/60">
          <div className="flex flex-col gap-4 mb-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg">Assigned Coupons History</h3>
              <Badge variant="outline" className="px-3 py-1 font-mono text-xs">
                {filteredCoupons.length} of {coupons.length}
              </Badge>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by code, dealer name or email..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="sm:w-[150px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All statuses</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="used">Used</SelectItem>
                  <SelectItem value="expired">Expired</SelectItem>
                </SelectContent>
              </Select>
              <Select value={dealerFilter} onValueChange={setDealerFilter}>
                <SelectTrigger className="sm:w-[190px]">
                  <SelectValue placeholder="Dealer" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All dealers</SelectItem>
                  {dealers.map((d: any) => (
                    <SelectItem key={d._id} value={d._id}>
                      {d.fullName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {hasActiveFilters && (
                <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground shrink-0">
                  <X className="h-3.5 w-3.5 mr-1" />
                  Clear
                </Button>
              )}
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-border/60">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40">
                  <TableHead className="font-bold">Code</TableHead>
                  <TableHead className="font-bold">Discount</TableHead>
                  <TableHead className="font-bold">Assigned To</TableHead>
                  <TableHead className="font-bold">Status</TableHead>
                  <TableHead className="font-bold">Used Date</TableHead>
                  <TableHead className="text-right font-bold">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pageLoading && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
                      Loading coupons...
                    </TableCell>
                  </TableRow>
                )}

                {!pageLoading &&
                  filteredCoupons.map((c: any) => (
                    <TableRow key={c._id} className="hover:bg-muted/30 transition-smooth">
                      <TableCell className="font-mono font-bold text-primary text-base">{c.code}</TableCell>
                      <TableCell className="font-bold text-success">+{c.discountPercent}%</TableCell>
                      <TableCell>
                        <div className="font-semibold flex items-center gap-1.5">
                          <User className="h-3.5 w-3.5 text-muted-foreground" />
                          {c.assignedTo?.fullName || "N/A"}
                        </div>
                        <div className="text-xs text-muted-foreground">{c.assignedTo?.email}</div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={c.status === "active" ? "default" : "secondary"}
                          className={c.status === "active" ? "bg-success text-success-foreground hover:bg-success" : ""}
                        >
                          {c.status.toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {c.usedDate ? (
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(c.usedDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                          </span>
                        ) : (
                          "—"
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(c._id)}
                          className="text-destructive hover:bg-destructive/10 h-8 w-8 p-0 rounded-full"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}

                {!pageLoading && filteredCoupons.length === 0 && coupons.length > 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
                      <SlidersHorizontal className="h-10 w-10 mx-auto mb-2 opacity-30" />
                      <p className="font-medium">No coupons match your filters.</p>
                      <Button variant="link" size="sm" onClick={clearFilters} className="mt-1">
                        Clear filters
                      </Button>
                    </TableCell>
                  </TableRow>
                )}

                {!pageLoading && coupons.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
                      <Ticket className="h-10 w-10 mx-auto mb-2 opacity-30" />
                      <p className="font-medium">No custom coupons created yet.</p>
                      <p className="text-xs opacity-70">Create a coupon from the left form to get started.</p>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>
    </div>
  );
}