
// import { useState, useEffect, useMemo } from "react";
// import {
//   UserCheck,
//   Search,
//   RefreshCw,
//   MoreHorizontal,
//   Eye,
//   Edit,
//   Shield,
//   ShieldOff,
//   CheckCircle,
//   XCircle,
//   Wallet,
//   MapPin,
//   Phone,
//   Mail,
//   Calendar,
//   Building,
//   CreditCard,
//   ArrowUpCircle,
//   ArrowDownCircle,
//   Plus,
//   Minus,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { Badge } from "@/components/ui/badge";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Label } from "@/components/ui/label";
// import { Skeleton } from "@/components/ui/skeleton";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Textarea } from "@/components/ui/textarea";
// import { Separator } from "@/components/ui/separator";
// import { ScrollArea } from "@/components/ui/scroll-area";
// import { useToast } from "@/hooks/use-toast";

// // --- API Service Functions Import ---
// import {
//   getAllDealers,
//   approveRejectDealer,
//   blockUnblockDealer,
//   updateDealerProfile,
//   updateDealerWallet,
//   getDealerWalletTransactions,
// } from "../../services/adminService.js"; 

// // Types
// interface Dealer {
//   _id: string;
//   fullName: string;
//   email: string;
//   phone: string;
//   dealerStatus: "approved" | "rejected" | "pending";
//   isActive: boolean;
//   franchiseId?: { _id: string; franchiseName: string; name?: string } | any;
//   franchiseName?: string; 
//   country: string;
//   state: string;
//   city: string;
//   pincode: string;
//   profileImage?: string;
//   createdAt: string;
//   walletBalance: number;
// }

// interface WalletTransaction {
//   _id: string;
//   type: "credit" | "debit";
//   amount: number;
//   description: string;
//   createdAt: string;
//   balanceAfter: number;
// }

// interface Franchise {
//     _id: string;
//     franchiseName: string;
// }

// // Component
// const DealerManagement = () => {
//   const { toast } = useToast();

//   // State
//   const [dealers, setDealers] = useState<Dealer[]>([]);
//   const [franchises, setFranchises] = useState<Franchise[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [statusFilter, setStatusFilter] = useState<string>("all");
//   const [dealerStatusFilter, setDealerStatusFilter] = useState<string>("all");
//   const [selectedDealer, setSelectedDealer] = useState<Dealer | null>(null);

//   // Modal States
//   const [viewModalOpen, setViewModalOpen] = useState(false);
//   const [editModalOpen, setEditModalOpen] = useState(false);
//   const [walletModalOpen, setWalletModalOpen] = useState(false);
//   const [blockConfirmOpen, setBlockConfirmOpen] = useState(false);
//   const [approveConfirmOpen, setApproveConfirmOpen] = useState(false);
//   const [rejectConfirmOpen, setRejectConfirmOpen] = useState(false);

//   // Form States
//   const [editFormData, setEditFormData] = useState({
//     fullName: "",
//     phone: "",
//     country: "",
//     state: "",
//     city: "",
//     pincode: "",
//     franchiseId: "",
//     profileImage: ""
//   });

//   // Wallet States
//   const [transactions, setTransactions] = useState<WalletTransaction[]>([]);
//   const [walletLoading, setWalletLoading] = useState(false);
//   const [walletFormData, setWalletFormData] = useState({
//     type: "credit" as "credit" | "debit",
//     amount: "",
//     description: "",
//   });

//   // Action Loading States
//   const [actionLoading, setActionLoading] = useState(false);

//   // Fetch Dealers
//   const fetchDealers = async () => {
//     setLoading(true);
//     try {
//       const response = await getAllDealers();
//       if (response.success) {
        
//         // 🔥 FIX: Extractor function to handle nested objects
//         const getSafeText = (val: any) => {
//           if (!val) return "";
//           if (typeof val === "object") return val.name || "";
//           return String(val);
//         };

//         const updatedData = response.data.map((dealer: any) => ({
//           ...dealer,
//           // Convert objects to strings right away
//           country: getSafeText(dealer.country),
//           state: getSafeText(dealer.state),
//           city: getSafeText(dealer.city),
//           dealerStatus: dealer.dealerStatus || (dealer.isActive ? "approved" : "rejected")
//         }));

//         setDealers(updatedData);
//       }
//     } catch (error) {
//       toast({
//         title: "Error",
//         description: "Failed to fetch dealers. Please try again.",
//         variant: "destructive",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };
  
//   const fetchFranchises = async () => {
//     try {
//       setFranchises([
//         { _id: "f1", franchiseName: "Delhi Franchise" },
//         { _id: "f2", franchiseName: "Mumbai Franchise" },
//         { _id: "f3", franchiseName: "Bangalore Franchise" },
//       ]);
//     } catch (error) {
//        toast({
//         title: "Error",
//         description: "Failed to fetch franchises.",
//         variant: "destructive",
//       });
//     }
//   }

//   useEffect(() => {
//     fetchDealers();
//     fetchFranchises();
//   }, []);

//   // Filtered Dealers
//   const filteredDealers = useMemo(() => {
//     return dealers.filter((dealer) => {
//       const searchLower = searchQuery.toLowerCase();
//       const matchesSearch =
//         dealer.fullName.toLowerCase().includes(searchLower) ||
//         dealer.email.toLowerCase().includes(searchLower) ||
//         dealer.phone.includes(searchQuery);

//       const matchesStatus =
//         statusFilter === "all" ||
//         (statusFilter === "active" && dealer.isActive) ||
//         (statusFilter === "blocked" && !dealer.isActive);

//       const matchesDealerStatus =
//         dealerStatusFilter === "all" || dealer.dealerStatus === dealerStatusFilter;

//       return matchesSearch && matchesStatus && matchesDealerStatus;
//     });
//   }, [dealers, searchQuery, statusFilter, dealerStatusFilter]);

//   // Handlers
//   const handleViewDealer = (dealer: Dealer) => {
//     setSelectedDealer(dealer);
//     setViewModalOpen(true);
//   };

//   const handleEditOpen = (dealer: Dealer) => {
//     setSelectedDealer(dealer);
//     setEditFormData({
//       fullName: dealer.fullName,
//       phone: dealer.phone,
//       country: dealer.country, // Now safe string
//       state: dealer.state,     // Now safe string
//       city: dealer.city,       // Now safe string
//       pincode: dealer.pincode,
//       franchiseId: dealer.franchiseId?._id || dealer.franchiseId || "",
//       profileImage: dealer.profileImage || "",
//     });
//     setEditModalOpen(true);
//   };

//   const handleEditSave = async () => {
//     if (!selectedDealer) return;
//     setActionLoading(true);
//     try {
//       const payload = {
//         ...editFormData,
//         franchiseId: editFormData.franchiseId === "none" ? null : editFormData.franchiseId,
//       }
//       await updateDealerProfile(selectedDealer._id, payload);
//       toast({
//         title: "Success",
//         description: "Dealer updated successfully.",
//       });
//       setEditModalOpen(false);
//       fetchDealers();
//     } catch (error) {
//       toast({
//         title: "Error",
//         description: "Failed to update dealer.",
//         variant: "destructive",
//       });
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   const handleBlockUnblock = async () => {
//     if (!selectedDealer) return;
//     setActionLoading(true);
//     try {
//       await blockUnblockDealer(selectedDealer._id, !selectedDealer.isActive);
//       toast({
//         title: "Success",
//         description: `Dealer ${selectedDealer.isActive ? "blocked" : "unblocked"} successfully.`,
//       });
//       setBlockConfirmOpen(false);
//       fetchDealers();
//     } catch (error) {
//       toast({
//         title: "Error",
//         description: "Failed to update dealer status.",
//         variant: "destructive",
//       });
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   const handleApprove = async () => {
//     if (!selectedDealer) return;
//     setActionLoading(true);
//     try {
//       await approveRejectDealer(selectedDealer._id, "approved");
//       toast({
//         title: "Success",
//         description: "Dealer approved successfully.",
//       });
//       setApproveConfirmOpen(false);
//       fetchDealers();
//     } catch (error) {
//       toast({
//         title: "Error",
//         description: "Failed to approve dealer.",
//         variant: "destructive",
//       });
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   const handleReject = async () => {
//     if (!selectedDealer) return;
//     setActionLoading(true);
//     try {
//       await approveRejectDealer(selectedDealer._id, "rejected");
//       toast({
//         title: "Success",
//         description: "Dealer rejected successfully.",
//       });
//       setRejectConfirmOpen(false);
//       fetchDealers();
//     } catch (error) {
//       toast({
//         title: "Error",
//         description: "Failed to reject dealer.",
//         variant: "destructive",
//       });
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   const handleWalletOpen = async (dealer: Dealer) => {
//     setSelectedDealer(dealer);
//     setWalletModalOpen(true);
//     setWalletLoading(true);
//     setWalletFormData({ type: "credit", amount: "", description: "" });
//     try {
//       const response = await getDealerWalletTransactions(dealer._id);
//       if (response.success) {
//         setTransactions(response.data);
//       }
//     } catch (error) {
//       toast({
//         title: "Error",
//         description: "Failed to fetch transactions.",
//         variant: "destructive",
//       });
//     } finally {
//       setWalletLoading(false);
//     }
//   };

//   const handleWalletUpdate = async () => {
//     if (!selectedDealer || !walletFormData.amount || !walletFormData.description) return;
//     setActionLoading(true);
//     const payload = {
//       type: walletFormData.type,
//       amount: parseFloat(walletFormData.amount),
//       description: walletFormData.description,
//     };
//     try {
//       const response = await updateDealerWallet(selectedDealer._id, payload);
//       toast({
//         title: "Success",
//         description: `Wallet ${payload.type === "credit" ? "credited" : "debited"} successfully.`,
//       });
//       setSelectedDealer((prev) => prev ? { ...prev, walletBalance: response.data.walletBalance } : prev);
//       setWalletModalOpen(false);
//       setWalletFormData({ type: "credit", amount: "", description: "" });
//       fetchDealers(); 
//     } catch (error) {
//       toast({
//         title: "Error",
//         description: "Failed to update wallet.",
//         variant: "destructive",
//       });
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   const getDealerStatusBadge = (status: string) => {
//     switch (status) {
//       case "approved":
//         return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">Approved</Badge>;
//       case "rejected":
//         return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Rejected</Badge>;
//       case "pending":
//         return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">Pending</Badge>;
//       default:
//         return <Badge variant="secondary">{status}</Badge>;
//     }
//   };

//   const getStatusBadge = (isActive: boolean) => {
//     return isActive ? (
//       <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Active</Badge>
//     ) : (
//       <Badge className="bg-gray-100 text-gray-700 hover:bg-gray-100">Blocked</Badge>
//     );
//   };

//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString("en-IN", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   const formatCurrency = (amount: number) => {
//     return new Intl.NumberFormat("en-IN", {
//       style: "currency",
//       currency: "INR",
//       maximumFractionDigits: 0,
//     }).format(amount);
//   };

//   const getInitials = (name: string) => {
//     return name
//       .split(" ")
//       .map((n) => n[0])
//       .join("")
//       .toUpperCase()
//       .slice(0, 2);
//   };

//   return (
//     <div className="min-h-screen bg-background p-6">
//       <div className="max-w-7xl mx-auto space-y-6">
//         <div className="flex items-center gap-3">
//           <div className="p-3 bg-primary/10 rounded-xl">
//             <UserCheck className="h-8 w-8 text-primary" />
//           </div>
//           <div>
//             <h1 className="text-3xl font-bold text-foreground">Dealer Management</h1>
//             <p className="text-muted-foreground">Manage dealers, approval, wallet & status</p>
//           </div>
//         </div>

//         <Card>
//           <CardContent className="p-4">
//             <div className="flex flex-col md:flex-row gap-4">
//               <div className="relative flex-1">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//                 <Input
//                   placeholder="Search by name, email or phone..."
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   className="pl-10"
//                 />
//               </div>
//               <Select value={statusFilter} onValueChange={setStatusFilter}>
//                 <SelectTrigger className="w-full md:w-[160px]">
//                   <SelectValue placeholder="Account Status" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="all">All Status</SelectItem>
//                   <SelectItem value="active">Active</SelectItem>
//                   <SelectItem value="blocked">Blocked</SelectItem>
//                 </SelectContent>
//               </Select>
//               <Select value={dealerStatusFilter} onValueChange={setDealerStatusFilter}>
//                 <SelectTrigger className="w-full md:w-[160px]">
//                   <SelectValue placeholder="Dealer Status" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="all">All Dealers</SelectItem>
//                   <SelectItem value="approved">Approved</SelectItem>
//                   <SelectItem value="pending">Pending</SelectItem>
//                   <SelectItem value="rejected">Rejected</SelectItem>
//                 </SelectContent>
//               </Select>
//               <Button variant="outline" onClick={fetchDealers} disabled={loading}>
//                 <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
//                 Refresh
//               </Button>
//             </div>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader>
//             <CardTitle>Dealers ({filteredDealers.length})</CardTitle>
//             <CardDescription>View and manage all registered dealers</CardDescription>
//           </CardHeader>
//           <CardContent>
//             {loading ? (
//               <div className="space-y-4">
//                 {[...Array(5)].map((_, i) => (
//                   <div key={i} className="flex items-center gap-4">
//                     <Skeleton className="h-10 w-10 rounded-full" />
//                     <div className="space-y-2 flex-1">
//                       <Skeleton className="h-4 w-[200px]" />
//                       <Skeleton className="h-3 w-[150px]" />
//                     </div>
//                     <Skeleton className="h-6 w-20" />
//                     <Skeleton className="h-6 w-20" />
//                   </div>
//                 ))}
//               </div>
//             ) : filteredDealers.length === 0 ? (
//               <div className="text-center py-12">
//                 <UserCheck className="h-12 w-12 mx-auto text-muted-foreground/50" />
//                 <h3 className="mt-4 text-lg font-medium text-foreground">No dealers found</h3>
//                 <p className="text-muted-foreground">Try adjusting your search or filters</p>
//               </div>
//             ) : (
//               <div className="overflow-x-auto">
//                 <Table>
//                   <TableHeader>
//                     <TableRow>
//                       <TableHead>Dealer</TableHead>
//                       <TableHead>Contact</TableHead>
//                       <TableHead>Location</TableHead>
//                       <TableHead>Dealer Status</TableHead>
//                       <TableHead>Account Status</TableHead>
//                       <TableHead>Wallet</TableHead>
//                       <TableHead>Joined</TableHead>
//                       <TableHead className="text-right">Actions</TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {filteredDealers.map((dealer) => (
//                       <TableRow key={dealer._id} className="hover:bg-muted/50 transition-colors">
//                         <TableCell>
//                           <div className="flex items-center gap-3">
//                             <Avatar className="h-10 w-10">
//                               <AvatarImage src={dealer.profileImage} />
//                               <AvatarFallback className="bg-primary/10 text-primary font-medium">
//                                 {getInitials(dealer.fullName)}
//                               </AvatarFallback>
//                             </Avatar>
//                             <div>
//                                 <p className="font-medium text-foreground">{dealer.fullName}</p>
//                                 {(dealer.franchiseId?.franchiseName || dealer.franchiseId?.name) && (
//                                   <p className="text-xs text-muted-foreground flex items-center gap-1">
//                                     <Building className="h-3 w-3" />
//                                     {dealer.franchiseId?.franchiseName || dealer.franchiseId?.name}
//                                   </p>
//                                 )}
//                             </div>
//                           </div>
//                         </TableCell>
//                         <TableCell>
//                           <div className="space-y-1">
//                             <p className="text-sm flex items-center gap-1">
//                               <Mail className="h-3 w-3 text-muted-foreground" />
//                               {dealer.email}
//                             </p>
//                             <p className="text-sm flex items-center gap-1">
//                               <Phone className="h-3 w-3 text-muted-foreground" />
//                               {dealer.phone}
//                             </p>
//                           </div>
//                         </TableCell>
//                         <TableCell>
//                           <p className="text-sm flex items-center gap-1">
//                             <MapPin className="h-3 w-3 text-muted-foreground" />
//                             {/* 🔥 Safe display */}
//                             {dealer.city || "N/A"}, {dealer.state || "N/A"}
//                           </p>
//                         </TableCell>
//                         <TableCell>{getDealerStatusBadge(dealer.dealerStatus)}</TableCell>
//                         <TableCell>{getStatusBadge(dealer.isActive)}</TableCell>
//                         <TableCell>
//                           <span className="font-medium text-primary">
//                             {formatCurrency(dealer.walletBalance)}
//                           </span>
//                         </TableCell>
//                         <TableCell>
//                           <span className="text-sm text-muted-foreground">
//                             {formatDate(dealer.createdAt)}
//                           </span>
//                         </TableCell>
//                         <TableCell className="text-right">
//                           <DropdownMenu>
//                             <DropdownMenuTrigger asChild>
//                               <Button variant="ghost" size="icon" className="h-8 w-8">
//                                 <MoreHorizontal className="h-4 w-4" />
//                               </Button>
//                             </DropdownMenuTrigger>
//                             <DropdownMenuContent align="end" className="w-48">
//                               <DropdownMenuItem onClick={() => handleViewDealer(dealer)}>
//                                 <Eye className="h-4 w-4 mr-2" />
//                                 View Details
//                               </DropdownMenuItem>
//                               <DropdownMenuItem onClick={() => handleEditOpen(dealer)}>
//                                 <Edit className="h-4 w-4 mr-2" />
//                                 Edit Dealer
//                               </DropdownMenuItem>
//                               <DropdownMenuSeparator />
//                               {/* {(dealer.dealerStatus === "pending" || dealer.dealerStatus === "rejected") && (
//                                 <DropdownMenuItem
//                                   onClick={() => {
//                                     setSelectedDealer(dealer);
//                                     setApproveConfirmOpen(true);
//                                   }}
//                                   className="text-emerald-600"
//                                 >
//                                   <CheckCircle className="h-4 w-4 mr-2" />
//                                   Approve Dealer
//                                 </DropdownMenuItem>
//                               )} */}
//                               {/* {(dealer.dealerStatus === "pending" || dealer.dealerStatus === "approved") && (
//                                 <DropdownMenuItem
//                                   onClick={() => {
//                                     setSelectedDealer(dealer);
//                                     setRejectConfirmOpen(true);
//                                   }}
//                                   className="text-red-600"
//                                 >
//                                   <XCircle className="h-4 w-4 mr-2" />
//                                   Reject Dealer
//                                 </DropdownMenuItem>
//                               )} */}
//                               <DropdownMenuSeparator />
//                               <DropdownMenuItem
//                                 onClick={() => {
//                                   setSelectedDealer(dealer);
//                                   setBlockConfirmOpen(true);
//                                 }}
//                               >
//                                 {dealer.isActive ? (
//                                   <>
//                                     <ShieldOff className="h-4 w-4 mr-2" />
//                                     Block Dealer
//                                   </>
//                                 ) : (
//                                   <>
//                                     <Shield className="h-4 w-4 mr-2" />
//                                     Unblock Dealer
//                                   </>
//                                 )}
//                               </DropdownMenuItem>
//                               <DropdownMenuSeparator />
//                               {/* <DropdownMenuItem onClick={() => handleWalletOpen(dealer)}>
//                                 <Wallet className="h-4 w-4 mr-2" />
//                                 Manage Wallet
//                               </DropdownMenuItem> */}
//                             </DropdownMenuContent>
//                           </DropdownMenu>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </div>
//             )}
//           </CardContent>
//         </Card>
//       </div>

//       {/* View Dealer Modal */}
//       <Dialog open={viewModalOpen} onOpenChange={setViewModalOpen}>
//         <DialogContent className="max-w-lg">
//           <DialogHeader>
//             <DialogTitle>Dealer Details</DialogTitle>
//             <DialogDescription>Complete information about the dealer</DialogDescription>
//           </DialogHeader>
//           {selectedDealer && (
//             <div className="space-y-6">
//               <div className="flex items-center gap-4">
//                 <Avatar className="h-16 w-16">
//                   <AvatarImage src={selectedDealer.profileImage} />
//                   <AvatarFallback className="bg-primary/10 text-primary text-xl font-medium">
//                     {getInitials(selectedDealer.fullName)}
//                   </AvatarFallback>
//                 </Avatar>
//                 <div>
//                   <h3 className="text-lg font-semibold">{selectedDealer.fullName}</h3>
//                   <div className="flex items-center gap-2 mt-1">
//                     {getDealerStatusBadge(selectedDealer.dealerStatus)}
//                     {getStatusBadge(selectedDealer.isActive)}
//                   </div>
//                 </div>
//               </div>

//               <Separator />

//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-1">
//                   <p className="text-sm text-muted-foreground flex items-center gap-1">
//                     <Mail className="h-4 w-4" /> Email
//                   </p>
//                   <p className="font-medium">{selectedDealer.email}</p>
//                 </div>
//                 <div className="space-y-1">
//                   <p className="text-sm text-muted-foreground flex items-center gap-1">
//                     <Phone className="h-4 w-4" /> Phone
//                   </p>
//                   <p className="font-medium">{selectedDealer.phone}</p>
//                 </div>
//               </div>

//               <div className="space-y-1">
//                 <p className="text-sm text-muted-foreground flex items-center gap-1">
//                   <MapPin className="h-4 w-4" /> Location
//                 </p>
//                 <p className="font-medium">
//                 {/* 🔥 Safe string rendering */}
//                 {selectedDealer.city || "N/A"}, {selectedDealer.state || "N/A"}, {selectedDealer.country || "N/A"} -{" "}
//                   {selectedDealer.pincode || "N/A"}
//                 </p>
//               </div>

//               {selectedDealer.franchiseId?.franchiseName && (
//                 <div className="space-y-1">
//                   <p className="text-sm text-muted-foreground flex items-center gap-1">
//                     <Building className="h-4 w-4" /> Franchise
//                   </p>
//                   <p className="font-medium">{selectedDealer.franchiseId.franchiseName}</p>
//                 </div>
//               )}

//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-1">
//                   <p className="text-sm text-muted-foreground flex items-center gap-1">
//                     <Wallet className="h-4 w-4" /> Wallet Balance
//                   </p>
//                   <p className="font-semibold text-primary text-lg">
//                     {formatCurrency(selectedDealer.walletBalance)}
//                   </p>
//                 </div>
//                 <div className="space-y-1">
//                   <p className="text-sm text-muted-foreground flex items-center gap-1">
//                     <Calendar className="h-4 w-4" /> Joined On
//                   </p>
//                   <p className="font-medium">{formatDate(selectedDealer.createdAt)}</p>
//                 </div>
//               </div>
//             </div>
//           )}
//         </DialogContent>
//       </Dialog>

//       {/* Edit Dealer Modal */}
//       <Dialog open={editModalOpen} onOpenChange={setEditModalOpen}>
//         <DialogContent className="max-w-lg">
//           <DialogHeader>
//             <DialogTitle className="flex items-center gap-2">
//               <Edit className="h-5 w-5" />
//               Edit Dealer
//             </DialogTitle>
//             <DialogDescription>
//               Update information for {selectedDealer?.fullName}
//             </DialogDescription>
//           </DialogHeader>
//           {selectedDealer && (
//             <ScrollArea className="max-h-[60vh]">
//               <div className="space-y-4 pr-4 py-2">
//                 <div className="flex items-center gap-4">
//                   <Avatar className="h-16 w-16">
//                     <AvatarImage src={editFormData.profileImage || selectedDealer.profileImage} />
//                     <AvatarFallback className="bg-primary/10 text-primary text-xl font-medium">
//                       {getInitials(selectedDealer.fullName)}
//                     </AvatarFallback>
//                   </Avatar>
//                   <div className="flex-1">
//                     <Label htmlFor="profileImage" className="text-sm">Profile Image URL</Label>
//                     <Input
//                       id="profileImage"
//                       placeholder="Enter image URL"
//                       className="mt-1"
//                       value={editFormData.profileImage}
//                       onChange={(e) => setEditFormData({ ...editFormData, profileImage: e.target.value })}
//                     />
//                   </div>
//                 </div>

//                 <Separator />

//                 <div className="space-y-2">
//                   <Label htmlFor="fullName">Full Name</Label>
//                   <Input
//                     id="fullName"
//                     value={editFormData.fullName}
//                     onChange={(e) => setEditFormData({ ...editFormData, fullName: e.target.value })}
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="phone">Phone</Label>
//                   <Input
//                     id="phone"
//                     value={editFormData.phone}
//                     onChange={(e) => setEditFormData({ ...editFormData, phone: e.target.value })}
//                   />
//                 </div>
//                 <div className="grid grid-cols-2 gap-4">
//                   {/* <div className="space-y-2">
//                     <Label htmlFor="country">Country</Label>
//                     <Input
//                       id="country"
//                       value={editFormData.country}
//                       onChange={(e) => setEditFormData({ ...editFormData, country: e.target.value })}
//                     />
//                   </div> */}
//                   <div className="space-y-2">
//                     <Label htmlFor="state">State</Label>
//                     <Input
//                       id="state"
//                       value={editFormData.state}
//                       onChange={(e) => setEditFormData({ ...editFormData, state: e.target.value })}
//                     />
//                   </div>
//                 </div>
//                 <div className="grid grid-cols-2 gap-4">
//                   <div className="space-y-2">
//                     <Label htmlFor="city">City</Label>
//                     <Input
//                       id="city"
//                       value={editFormData.city}
//                       onChange={(e) => setEditFormData({ ...editFormData, city: e.target.value })}
//                     />
//                   </div>
//                   {/* <div className="space-y-2">
//                     <Label htmlFor="pincode">Pincode</Label>
//                     <Input
//                       id="pincode"
//                       value={editFormData.pincode}
//                       onChange={(e) => setEditFormData({ ...editFormData, pincode: e.target.value })}
//                     />
//                   </div> */}
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="franchise">Franchise</Label>
//                   <Select
//                     value={editFormData.franchiseId}
//                     onValueChange={(value) => setEditFormData({ ...editFormData, franchiseId: value })}
//                   >
//                     <SelectTrigger>
//                       <SelectValue placeholder="Select franchise" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="none">No Franchise</SelectItem>
//                       {franchises.map((franchise) => (
//                         <SelectItem key={franchise._id} value={franchise._id}>
//                           {franchise.franchiseName}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>
//               </div>
//             </ScrollArea>
//           )}
//           <DialogFooter className="mt-4">
//             <Button variant="outline" onClick={() => setEditModalOpen(false)}>
//               Cancel
//             </Button>
//             <Button onClick={handleEditSave} disabled={actionLoading}>
//               {actionLoading ? "Saving..." : "Save Changes"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
      
//       {/* Wallet Modal */}
//       <Dialog open={walletModalOpen} onOpenChange={setWalletModalOpen}>
//         <DialogContent className="max-w-md">
//           <DialogHeader className="pb-2">
//             <DialogTitle className="flex items-center gap-2">
//               <Wallet className="h-5 w-5" />
//               Wallet Management
//             </DialogTitle>
//             <DialogDescription>
//               {selectedDealer?.fullName}
//             </DialogDescription>
//           </DialogHeader>
//           {selectedDealer && (
//             <div className="space-y-4 pt-2">
//               <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
//                 <div>
//                   <p className="text-xs text-muted-foreground">Current Balance</p>
//                   <p className="text-2xl font-bold text-primary">
//                     {formatCurrency(selectedDealer.walletBalance)}
//                   </p>
//                 </div>
//                 <CreditCard className="h-8 w-8 text-primary/30" />
//               </div>

//               <div className="space-y-3 p-4 rounded-lg border bg-card">
//                 <h4 className="text-sm font-semibold">Manual Update</h4>
//                 <div className="grid grid-cols-2 gap-3">
//                   <div className="space-y-1">
//                     <Label className="text-xs">Type</Label>
//                     <Select
//                       value={walletFormData.type}
//                       onValueChange={(value: "credit" | "debit") =>
//                         setWalletFormData({ ...walletFormData, type: value })
//                       }
//                     >
//                       <SelectTrigger className="h-9">
//                         <SelectValue />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectItem value="credit">
//                           <span className="flex items-center gap-2">
//                             <Plus className="h-3 w-3 text-green-600" />
//                             Credit
//                           </span>
//                         </SelectItem>
//                         <SelectItem value="debit">
//                           <span className="flex items-center gap-2">
//                             <Minus className="h-3 w-3 text-red-600" />
//                             Debit
//                           </span>
//                         </SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>
//                   <div className="space-y-1">
//                     <Label className="text-xs">Amount (₹)</Label>
//                     <Input
//                       type="number"
//                       placeholder="Amount"
//                       className="h-9"
//                       value={walletFormData.amount}
//                       onChange={(e) =>
//                         setWalletFormData({ ...walletFormData, amount: e.target.value })
//                       }
//                     />
//                   </div>
//                 </div>
//                 <div className="space-y-1">
//                   <Label className="text-xs">Description</Label>
//                   <Textarea
//                     placeholder="Reason for transaction"
//                     className="min-h-[60px] resize-none"
//                     value={walletFormData.description}
//                     onChange={(e) =>
//                       setWalletFormData({ ...walletFormData, description: e.target.value })
//                     }
//                   />
//                 </div>
//                 <Button
//                   onClick={handleWalletUpdate}
//                   disabled={actionLoading || !walletFormData.amount || !walletFormData.description}
//                   className="w-full h-9"
//                   size="sm"
//                 >
//                   {actionLoading ? "Processing..." : "Update Wallet"}
//                 </Button>
//               </div>

//               {transactions.map((txn) => (
//                 <div
//                   key={txn._id}
//                   className="flex items-center justify-between p-3 rounded-lg border bg-muted/30"
//                 >
//                   <div className="flex items-start gap-3">
//                     {txn.type === "credit" ? (
//                       <ArrowUpCircle className="h-5 w-5 text-green-600 mt-0.5" />
//                     ) : (
//                       <ArrowDownCircle className="h-5 w-5 text-red-600 mt-0.5" />
//                     )}
//                     <div>
//                       <p className="text-sm font-medium">
//                         {txn.type === "credit" ? "Wallet Credited" : "Wallet Debited"}
//                       </p>
//                       <p className="text-xs text-muted-foreground">
//                         {txn.description || "Admin adjustment"}
//                       </p>
//                       <p className="text-[11px] text-muted-foreground mt-0.5">
//                         {new Date(txn.createdAt).toLocaleString("en-IN", {
//                           day: "2-digit",
//                           month: "short",
//                           year: "numeric",
//                           hour: "2-digit",
//                           minute: "2-digit",
//                         })}
//                       </p>
//                     </div>
//                   </div>
//                   <div className="text-right">
//                     <p
//                       className={`text-sm font-semibold ${
//                         txn.type === "credit" ? "text-green-600" : "text-red-600"
//                       }`}
//                     >
//                       {txn.type === "credit" ? "+" : "-"}₹{txn.amount}
//                     </p>
//                     {txn.balanceAfter !== undefined && (
//                       <p className="text-[11px] text-muted-foreground">
//                         Bal: ₹{txn.balanceAfter}
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </DialogContent>
//       </Dialog>
      
//       {/* Confirmation Modals */}
//       <Dialog open={blockConfirmOpen} onOpenChange={setBlockConfirmOpen}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle>
//               {selectedDealer?.isActive ? "Block Dealer" : "Unblock Dealer"}
//             </DialogTitle>
//             <DialogDescription>
//               Are you sure you want to {selectedDealer?.isActive ? "block" : "unblock"}{" "}
//               <strong>{selectedDealer?.fullName}</strong>?
//               {selectedDealer?.isActive &&
//                 " They will not be able to access their account."}
//             </DialogDescription>
//           </DialogHeader>
//           <DialogFooter>
//             <Button variant="outline" onClick={() => setBlockConfirmOpen(false)}>
//               Cancel
//             </Button>
//             <Button
//               variant={selectedDealer?.isActive ? "destructive" : "default"}
//               onClick={handleBlockUnblock}
//               disabled={actionLoading}
//             >
//               {actionLoading
//                 ? "Processing..."
//                 : selectedDealer?.isActive
//                 ? "Block Dealer"
//                 : "Unblock Dealer"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
      
//       <Dialog open={approveConfirmOpen} onOpenChange={setApproveConfirmOpen}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle className="flex items-center gap-2 text-emerald-600">
//               <CheckCircle className="h-5 w-5" />
//               Approve Dealer
//             </DialogTitle>
//             <DialogDescription>
//               Are you sure you want to approve <strong>{selectedDealer?.fullName}</strong>?
//               They will be able to list and sell cars on the platform.
//             </DialogDescription>
//           </DialogHeader>
//           <DialogFooter>
//             <Button variant="outline" onClick={() => setApproveConfirmOpen(false)}>
//               Cancel
//             </Button>
//             <Button
//               className="bg-emerald-600 hover:bg-emerald-700"
//               onClick={handleApprove}
//               disabled={actionLoading}
//             >
//               {actionLoading ? "Approving..." : "Approve Dealer"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
      
//       <Dialog open={rejectConfirmOpen} onOpenChange={setRejectConfirmOpen}>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle className="flex items-center gap-2 text-red-600">
//               <XCircle className="h-5 w-5" />
//               Reject Dealer
//             </DialogTitle>
//             <DialogDescription>
//               Are you sure you want to reject <strong>{selectedDealer?.fullName}</strong>?
//               This action can be reversed later.
//             </DialogDescription>
//           </DialogHeader>
//           <DialogFooter>
//             <Button variant="outline" onClick={() => setRejectConfirmOpen(false)}>
//               Cancel
//             </Button>
//             <Button
//               variant="destructive"
//               onClick={handleReject}
//               disabled={actionLoading}
//             >
//               {actionLoading ? "Rejecting..." : "Reject Dealer"}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// };

// export default DealerManagement;

import { useState, useEffect, useMemo, ReactNode } from "react";
import {
  UserCheck,
  Search,
  RefreshCw,
  MoreHorizontal,
  Eye,
  Edit,
  Shield,
  ShieldOff,
  CheckCircle,
  XCircle,
  Wallet,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Building,
  CreditCard,
  ArrowUpCircle,
  ArrowDownCircle,
  Plus,
  Minus,
  Briefcase,
  Hash,
  Landmark,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

// --- API Service Functions Import ---
import {
  getAllDealers,
  approveRejectDealer,
  blockUnblockDealer,
  updateDealerProfile,
  updateDealerWallet,
  getDealerWalletTransactions,
} from "../../services/adminService.js";

// ---------- Types ----------
interface Dealer {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  role?: string;
  dealerStatus: "approved" | "rejected" | "pending";
  isActive: boolean;
  franchiseId?: any; // API se string id aati hai (ya populated object)
  country: string;
  state: string;
  city: string;
  pincode?: string;
  profileImage?: string | null;
  walletBalance: number;
  permissions?: string[];
  experience?: number;
  businessType?: string;
  serviceAreas?: string[];
  accountType?: string;
  referralCode?: string;
  createdAt: string;
  updatedAt?: string;
}

interface WalletTransaction {
  _id: string;
  type: "credit" | "debit";
  amount: number;
  description: string;
  createdAt: string;
  balanceAfter: number;
}

interface Franchise {
  _id: string;
  franchiseName: string;
}

// ---------- Small helpers ----------
const EMPTY = "—";

const getSafeText = (val: any) => {
  if (!val) return "";
  if (typeof val === "object") return val.name || "";
  return String(val);
};

// Read-only field used in the View modal
const InfoField = ({
  icon,
  label,
  children,
}: {
  icon?: ReactNode;
  label: string;
  children: ReactNode;
}) => (
  <div className="space-y-0.5 min-w-0">
    <p className="text-xs text-muted-foreground flex items-center gap-1.5">
      {icon}
      {label}
    </p>
    <div className="text-sm font-medium text-foreground break-words">{children}</div>
  </div>
);

// ---------- Component ----------
const DealerManagement = () => {
  const { toast } = useToast();

  // State
  const [dealers, setDealers] = useState<Dealer[]>([]);
  const [franchises, setFranchises] = useState<Franchise[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [dealerStatusFilter, setDealerStatusFilter] = useState<string>("all");
  const [selectedDealer, setSelectedDealer] = useState<Dealer | null>(null);

  // Modal States
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [walletModalOpen, setWalletModalOpen] = useState(false);
  const [blockConfirmOpen, setBlockConfirmOpen] = useState(false);
  const [approveConfirmOpen, setApproveConfirmOpen] = useState(false);
  const [rejectConfirmOpen, setRejectConfirmOpen] = useState(false);

  // Edit form
  const [editFormData, setEditFormData] = useState({
    fullName: "",
    phone: "",
    state: "",
    city: "",
    franchiseId: "",
    profileImage: "",
    businessType: "",
    experience: "",
    accountType: "",
    serviceAreas: "", // comma separated
  });

  // Wallet States
  const [transactions, setTransactions] = useState<WalletTransaction[]>([]);
  const [walletLoading, setWalletLoading] = useState(false);
  const [walletFormData, setWalletFormData] = useState({
    type: "credit" as "credit" | "debit",
    amount: "",
    description: "",
  });

  const [actionLoading, setActionLoading] = useState(false);

  // ---------- Fetch ----------
  const fetchDealers = async () => {
    setLoading(true);
    try {
      const response = await getAllDealers();
      if (response.success) {
        const updatedData = response.data.map((dealer: any) => ({
          ...dealer,
          country: getSafeText(dealer.country),
          state: getSafeText(dealer.state),
          city: getSafeText(dealer.city),
          dealerStatus:
            dealer.dealerStatus || (dealer.isActive ? "approved" : "rejected"),
        }));
        setDealers(updatedData);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch dealers. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchFranchises = async () => {
    try {
      setFranchises([
        { _id: "f1", franchiseName: "Delhi Franchise" },
        { _id: "f2", franchiseName: "Mumbai Franchise" },
        { _id: "f3", franchiseName: "Bangalore Franchise" },
      ]);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch franchises.",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    fetchDealers();
    fetchFranchises();
  }, []);

  // ---------- Derived ----------
  const filteredDealers = useMemo(() => {
    return dealers.filter((dealer) => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        dealer.fullName.toLowerCase().includes(searchLower) ||
        dealer.email.toLowerCase().includes(searchLower) ||
        dealer.phone.includes(searchQuery);

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && dealer.isActive) ||
        (statusFilter === "blocked" && !dealer.isActive);

      const matchesDealerStatus =
        dealerStatusFilter === "all" || dealer.dealerStatus === dealerStatusFilter;

      return matchesSearch && matchesStatus && matchesDealerStatus;
    });
  }, [dealers, searchQuery, statusFilter, dealerStatusFilter]);

  // franchiseId string ho ya object, dono se name nikalta hai
  const getFranchiseName = (dealer: Dealer) => {
    const f = dealer.franchiseId;
    if (!f) return "";
    if (typeof f === "object") return f.franchiseName || f.name || "";
    return franchises.find((x) => x._id === f)?.franchiseName || "";
  };

  // ---------- Handlers ----------
  const handleViewDealer = (dealer: Dealer) => {
    setSelectedDealer(dealer);
    setViewModalOpen(true);
  };

  const handleEditOpen = (dealer: Dealer) => {
    setSelectedDealer(dealer);
    setEditFormData({
      fullName: dealer.fullName || "",
      phone: dealer.phone || "",
      state: dealer.state || "",
      city: dealer.city || "",
      franchiseId: dealer.franchiseId?._id || dealer.franchiseId || "none",
      profileImage: dealer.profileImage || "",
      businessType: dealer.businessType || "",
      experience:
        dealer.experience !== undefined && dealer.experience !== null
          ? String(dealer.experience)
          : "",
      accountType: dealer.accountType || "",
      serviceAreas: (dealer.serviceAreas || []).join(", "),
    });
    setEditModalOpen(true);
  };

  const handleEditSave = async () => {
    if (!selectedDealer) return;
    setActionLoading(true);
    try {
      const payload = {
        fullName: editFormData.fullName.trim(),
        phone: editFormData.phone.trim(),
        state: editFormData.state,
        city: editFormData.city,
        profileImage: editFormData.profileImage || null,
        businessType: editFormData.businessType,
        accountType: editFormData.accountType,
        experience: Number(editFormData.experience) || 0,
        serviceAreas: editFormData.serviceAreas
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        franchiseId:
          editFormData.franchiseId === "none" || !editFormData.franchiseId
            ? null
            : editFormData.franchiseId,
      };
      await updateDealerProfile(selectedDealer._id, payload);
      toast({ title: "Success", description: "Dealer updated successfully." });
      setEditModalOpen(false);
      fetchDealers();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update dealer.",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleBlockUnblock = async () => {
    if (!selectedDealer) return;
    setActionLoading(true);
    try {
      await blockUnblockDealer(selectedDealer._id, !selectedDealer.isActive);
      toast({
        title: "Success",
        description: `Dealer ${selectedDealer.isActive ? "blocked" : "unblocked"} successfully.`,
      });
      setBlockConfirmOpen(false);
      fetchDealers();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update dealer status.",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleApprove = async () => {
    if (!selectedDealer) return;
    setActionLoading(true);
    try {
      await approveRejectDealer(selectedDealer._id, "approved");
      toast({ title: "Success", description: "Dealer approved successfully." });
      setApproveConfirmOpen(false);
      fetchDealers();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to approve dealer.",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async () => {
    if (!selectedDealer) return;
    setActionLoading(true);
    try {
      await approveRejectDealer(selectedDealer._id, "rejected");
      toast({ title: "Success", description: "Dealer rejected successfully." });
      setRejectConfirmOpen(false);
      fetchDealers();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to reject dealer.",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleWalletOpen = async (dealer: Dealer) => {
    setSelectedDealer(dealer);
    setWalletModalOpen(true);
    setWalletLoading(true);
    setWalletFormData({ type: "credit", amount: "", description: "" });
    try {
      const response = await getDealerWalletTransactions(dealer._id);
      if (response.success) {
        setTransactions(response.data);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch transactions.",
        variant: "destructive",
      });
    } finally {
      setWalletLoading(false);
    }
  };

  const handleWalletUpdate = async () => {
    if (!selectedDealer || !walletFormData.amount || !walletFormData.description) return;
    setActionLoading(true);
    const payload = {
      type: walletFormData.type,
      amount: parseFloat(walletFormData.amount),
      description: walletFormData.description,
    };
    try {
      const response = await updateDealerWallet(selectedDealer._id, payload);
      toast({
        title: "Success",
        description: `Wallet ${payload.type === "credit" ? "credited" : "debited"} successfully.`,
      });
      setSelectedDealer((prev) =>
        prev ? { ...prev, walletBalance: response.data.walletBalance } : prev
      );
      setWalletModalOpen(false);
      setWalletFormData({ type: "credit", amount: "", description: "" });
      fetchDealers();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update wallet.",
        variant: "destructive",
      });
    } finally {
      setActionLoading(false);
    }
  };

  // ---------- Formatters ----------
  const getStatusBadge = (isActive: boolean) =>
    isActive ? (
      <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Active</Badge>
    ) : (
      <Badge className="bg-gray-100 text-gray-700 hover:bg-gray-100">Blocked</Badge>
    );

  const formatDate = (dateString?: string) => {
    if (!dateString) return EMPTY;
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatDateTime = (dateString?: string) => {
    if (!dateString) return EMPTY;
    return new Date(dateString).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount || 0);

  const getInitials = (name: string) =>
    (name || "")
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

  // ---------- Render ----------
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-primary/10 rounded-xl">
            <UserCheck className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dealer Management</h1>
            <p className="text-muted-foreground">Manage dealers, approval, wallet & status</p>
          </div>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, email or phone..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-[160px]">
                  <SelectValue placeholder="Account Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="blocked">Blocked</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" onClick={fetchDealers} disabled={loading}>
                <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
                Refresh
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Table */}
        <Card>
          <CardHeader>
            <CardTitle>Dealers ({filteredDealers.length})</CardTitle>
            <CardDescription>View and manage all registered dealers</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <div className="space-y-2 flex-1">
                      <Skeleton className="h-4 w-[200px]" />
                      <Skeleton className="h-3 w-[150px]" />
                    </div>
                    <Skeleton className="h-6 w-20" />
                  </div>
                ))}
              </div>
            ) : filteredDealers.length === 0 ? (
              <div className="text-center py-12">
                <UserCheck className="h-12 w-12 mx-auto text-muted-foreground/50" />
                <h3 className="mt-4 text-lg font-medium text-foreground">No dealers found</h3>
                <p className="text-muted-foreground">Try adjusting your search or filters</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Dealer</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Account Status</TableHead>
                      <TableHead>Wallet</TableHead>
                      <TableHead>Joined</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredDealers.map((dealer) => (
                      <TableRow key={dealer._id} className="hover:bg-muted/50 transition-colors">
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={dealer.profileImage || undefined} />
                              <AvatarFallback className="bg-primary/10 text-primary font-medium">
                                {getInitials(dealer.fullName)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-foreground">{dealer.fullName}</p>
                              {getFranchiseName(dealer) && (
                                <p className="text-xs text-muted-foreground flex items-center gap-1">
                                  <Building className="h-3 w-3" />
                                  {getFranchiseName(dealer)}
                                </p>
                              )}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <p className="text-sm flex items-center gap-1">
                              <Mail className="h-3 w-3 text-muted-foreground" />
                              {dealer.email}
                            </p>
                            <p className="text-sm flex items-center gap-1">
                              <Phone className="h-3 w-3 text-muted-foreground" />
                              {dealer.phone}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <p className="text-sm flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-muted-foreground" />
                            {dealer.city || "N/A"}, {dealer.state || "N/A"}
                          </p>
                        </TableCell>
                        <TableCell>{getStatusBadge(dealer.isActive)}</TableCell>
                        <TableCell>
                          <span className="font-medium text-primary">
                            {formatCurrency(dealer.walletBalance)}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm text-muted-foreground">
                            {formatDate(dealer.createdAt)}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48">
                              <DropdownMenuItem onClick={() => handleViewDealer(dealer)}>
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleEditOpen(dealer)}>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit Dealer
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                onClick={() => {
                                  setSelectedDealer(dealer);
                                  setBlockConfirmOpen(true);
                                }}
                              >
                                {dealer.isActive ? (
                                  <>
                                    <ShieldOff className="h-4 w-4 mr-2" />
                                    Block Dealer
                                  </>
                                ) : (
                                  <>
                                    <Shield className="h-4 w-4 mr-2" />
                                    Unblock Dealer
                                  </>
                                )}
                              </DropdownMenuItem>
                              {/* <DropdownMenuSeparator />
                              <DropdownMenuItem onClick={() => handleWalletOpen(dealer)}>
                                <Wallet className="h-4 w-4 mr-2" />
                                Manage Wallet
                              </DropdownMenuItem> */}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* ================= View Dealer Modal (READ ONLY, single screen) ================= */}
      <Dialog open={viewModalOpen} onOpenChange={setViewModalOpen}>
        <DialogContent className="max-w-4xl max-h-[95vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Dealer Details</DialogTitle>
            <DialogDescription>Read-only overview of this dealer</DialogDescription>
          </DialogHeader>

          {selectedDealer && (
            <div className="space-y-4">
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border bg-muted/30 p-4">
                <div className="flex items-center gap-4 min-w-0">
                  <Avatar className="h-14 w-14">
                    <AvatarImage src={selectedDealer.profileImage || undefined} />
                    <AvatarFallback className="bg-primary/10 text-primary text-lg font-medium">
                      {getInitials(selectedDealer.fullName)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold truncate">{selectedDealer.fullName}</h3>
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      {getStatusBadge(selectedDealer.isActive)}
                      <Badge variant="outline" className="capitalize">
                        {selectedDealer.role || "dealer"}
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground flex items-center justify-end gap-1.5">
                    <Wallet className="h-3.5 w-3.5" /> Wallet balance
                  </p>
                  <p className="text-xl font-semibold text-primary">
                    {formatCurrency(selectedDealer.walletBalance)}
                  </p>
                </div>
              </div>

              {/* All details in one grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                <InfoField icon={<Mail className="h-3.5 w-3.5" />} label="Email">
                  {selectedDealer.email || EMPTY}
                </InfoField>
                <InfoField icon={<Phone className="h-3.5 w-3.5" />} label="Phone">
                  {selectedDealer.phone || EMPTY}
                </InfoField>
                <InfoField icon={<Building className="h-3.5 w-3.5" />} label="Franchise">
                  {getFranchiseName(selectedDealer) || EMPTY}
                </InfoField>

                <InfoField icon={<MapPin className="h-3.5 w-3.5" />} label="City">
                  {selectedDealer.city || EMPTY}
                </InfoField>
                <InfoField icon={<MapPin className="h-3.5 w-3.5" />} label="State">
                  {selectedDealer.state || EMPTY}
                </InfoField>
                <InfoField icon={<MapPin className="h-3.5 w-3.5" />} label="Country">
                  {selectedDealer.country || EMPTY}
                </InfoField>

                <InfoField icon={<Briefcase className="h-3.5 w-3.5" />} label="Business type">
                  {selectedDealer.businessType || EMPTY}
                </InfoField>
                <InfoField icon={<Clock className="h-3.5 w-3.5" />} label="Experience">
                  {selectedDealer.experience !== undefined && selectedDealer.experience !== null
                    ? `${selectedDealer.experience} ${selectedDealer.experience === 1 ? "year" : "years"}`
                    : EMPTY}
                </InfoField>
                <InfoField icon={<Landmark className="h-3.5 w-3.5" />} label="Account type">
                  {selectedDealer.accountType || EMPTY}
                </InfoField>

                <InfoField icon={<Hash className="h-3.5 w-3.5" />} label="Referral code">
                  {selectedDealer.referralCode || EMPTY}
                </InfoField>
                <InfoField icon={<Calendar className="h-3.5 w-3.5" />} label="Joined on">
                  {formatDateTime(selectedDealer.createdAt)}
                </InfoField>
                <InfoField icon={<Calendar className="h-3.5 w-3.5" />} label="Last updated">
                  {formatDateTime(selectedDealer.updatedAt)}
                </InfoField>

                <div className="sm:col-span-2 lg:col-span-2">
                  <InfoField icon={<MapPin className="h-3.5 w-3.5" />} label="Service areas">
                    {selectedDealer.serviceAreas && selectedDealer.serviceAreas.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {selectedDealer.serviceAreas.map((area) => (
                          <Badge key={area} variant="secondary" className="font-normal">
                            {area}
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      EMPTY
                    )}
                  </InfoField>
                </div>
                <InfoField icon={<Shield className="h-3.5 w-3.5" />} label="Permissions">
                  {selectedDealer.permissions && selectedDealer.permissions.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {selectedDealer.permissions.map((p) => (
                        <Badge key={p} variant="secondary" className="font-normal">
                          {p}
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <span className="text-muted-foreground font-normal">None</span>
                  )}
                </InfoField>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setViewModalOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ================= Edit Dealer Modal (EDITABLE, single screen) ================= */}
      <Dialog open={editModalOpen} onOpenChange={setEditModalOpen}>
        <DialogContent className="max-w-4xl max-h-[95vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Edit className="h-5 w-5" />
              Edit Dealer
            </DialogTitle>
            <DialogDescription>
              Update information for {selectedDealer?.fullName}
            </DialogDescription>
          </DialogHeader>

          {selectedDealer && (
            <div className="space-y-4">
              {/* Photo row */}
              <div className="flex items-center gap-4 rounded-lg border bg-muted/30 p-4">
                <Avatar className="h-14 w-14">
                  <AvatarImage src={editFormData.profileImage || undefined} />
                  <AvatarFallback className="bg-primary/10 text-primary text-lg font-medium">
                    {getInitials(editFormData.fullName || selectedDealer.fullName)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-1">
                  <Label htmlFor="profileImage" className="text-xs">Profile image URL</Label>
                  <Input
                    id="profileImage"
                    placeholder="https://..."
                    className="h-9"
                    value={editFormData.profileImage}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, profileImage: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* All fields in one grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-3">
                <div className="space-y-1">
                  <Label htmlFor="fullName" className="text-xs">Full name</Label>
                  <Input
                    id="fullName"
                    className="h-9"
                    value={editFormData.fullName}
                    onChange={(e) => setEditFormData({ ...editFormData, fullName: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="phone" className="text-xs">Phone</Label>
                  <Input
                    id="phone"
                    className="h-9"
                    value={editFormData.phone}
                    onChange={(e) => setEditFormData({ ...editFormData, phone: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="email" className="text-xs">Email (cannot be changed)</Label>
                  <Input id="email" className="h-9" value={selectedDealer.email} disabled />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="state" className="text-xs">State</Label>
                  <Input
                    id="state"
                    className="h-9"
                    value={editFormData.state}
                    onChange={(e) => setEditFormData({ ...editFormData, state: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="city" className="text-xs">City</Label>
                  <Input
                    id="city"
                    className="h-9"
                    value={editFormData.city}
                    onChange={(e) => setEditFormData({ ...editFormData, city: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="referral" className="text-xs">Referral code (cannot be changed)</Label>
                  <Input id="referral" className="h-9" value={selectedDealer.referralCode || ""} disabled />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="businessType" className="text-xs">Business type</Label>
                  <Input
                    id="businessType"
                    className="h-9"
                    value={editFormData.businessType}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, businessType: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="experience" className="text-xs">Experience (years)</Label>
                  <Input
                    id="experience"
                    type="number"
                    min={0}
                    className="h-9"
                    value={editFormData.experience}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, experience: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Account type</Label>
                  <Select
                    value={editFormData.accountType}
                    onValueChange={(value) =>
                      setEditFormData({ ...editFormData, accountType: value })
                    }
                  >
                    <SelectTrigger className="h-9">
                      <SelectValue placeholder="Select account type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Savings">Savings</SelectItem>
                      <SelectItem value="Current">Current</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1">
                  <Label className="text-xs">Franchise</Label>
                  <Select
                    value={editFormData.franchiseId}
                    onValueChange={(value) =>
                      setEditFormData({ ...editFormData, franchiseId: value })
                    }
                  >
                    <SelectTrigger className="h-9">
                      <SelectValue placeholder="Select franchise" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">No Franchise</SelectItem>
                      {franchises.map((franchise) => (
                        <SelectItem key={franchise._id} value={franchise._id}>
                          {franchise.franchiseName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1 sm:col-span-1 lg:col-span-2">
                  <Label htmlFor="serviceAreas" className="text-xs">
                    Service areas (separate with commas)
                  </Label>
                  <Input
                    id="serviceAreas"
                    className="h-9"
                    placeholder="e.g. Vijay Nagar, Palasia"
                    value={editFormData.serviceAreas}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, serviceAreas: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setEditModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditSave} disabled={actionLoading}>
              {actionLoading ? "Saving..." : "Save changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ================= Wallet Modal ================= */}
      <Dialog open={walletModalOpen} onOpenChange={setWalletModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader className="pb-2">
            <DialogTitle className="flex items-center gap-2">
              <Wallet className="h-5 w-5" />
              Wallet Management
            </DialogTitle>
            <DialogDescription>{selectedDealer?.fullName}</DialogDescription>
          </DialogHeader>
          {selectedDealer && (
            <div className="space-y-4 pt-2">
              <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
                <div>
                  <p className="text-xs text-muted-foreground">Current Balance</p>
                  <p className="text-2xl font-bold text-primary">
                    {formatCurrency(selectedDealer.walletBalance)}
                  </p>
                </div>
                <CreditCard className="h-8 w-8 text-primary/30" />
              </div>

              <div className="space-y-3 p-4 rounded-lg border bg-card">
                <h4 className="text-sm font-semibold">Manual Update</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label className="text-xs">Type</Label>
                    <Select
                      value={walletFormData.type}
                      onValueChange={(value: "credit" | "debit") =>
                        setWalletFormData({ ...walletFormData, type: value })
                      }
                    >
                      <SelectTrigger className="h-9">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="credit">
                          <span className="flex items-center gap-2">
                            <Plus className="h-3 w-3 text-green-600" />
                            Credit
                          </span>
                        </SelectItem>
                        <SelectItem value="debit">
                          <span className="flex items-center gap-2">
                            <Minus className="h-3 w-3 text-red-600" />
                            Debit
                          </span>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Amount (₹)</Label>
                    <Input
                      type="number"
                      placeholder="Amount"
                      className="h-9"
                      value={walletFormData.amount}
                      onChange={(e) =>
                        setWalletFormData({ ...walletFormData, amount: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Description</Label>
                  <Textarea
                    placeholder="Reason for transaction"
                    className="min-h-[60px] resize-none"
                    value={walletFormData.description}
                    onChange={(e) =>
                      setWalletFormData({ ...walletFormData, description: e.target.value })
                    }
                  />
                </div>
                <Button
                  onClick={handleWalletUpdate}
                  disabled={actionLoading || !walletFormData.amount || !walletFormData.description}
                  className="w-full h-9"
                  size="sm"
                >
                  {actionLoading ? "Processing..." : "Update Wallet"}
                </Button>
              </div>

              {transactions.map((txn) => (
                <div
                  key={txn._id}
                  className="flex items-center justify-between p-3 rounded-lg border bg-muted/30"
                >
                  <div className="flex items-start gap-3">
                    {txn.type === "credit" ? (
                      <ArrowUpCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    ) : (
                      <ArrowDownCircle className="h-5 w-5 text-red-600 mt-0.5" />
                    )}
                    <div>
                      <p className="text-sm font-medium">
                        {txn.type === "credit" ? "Wallet Credited" : "Wallet Debited"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {txn.description || "Admin adjustment"}
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        {formatDateTime(txn.createdAt)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={`text-sm font-semibold ${
                        txn.type === "credit" ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {txn.type === "credit" ? "+" : "-"}₹{txn.amount}
                    </p>
                    {txn.balanceAfter !== undefined && (
                      <p className="text-[11px] text-muted-foreground">Bal: ₹{txn.balanceAfter}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* ================= Confirmation Modals ================= */}
      <Dialog open={blockConfirmOpen} onOpenChange={setBlockConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {selectedDealer?.isActive ? "Block Dealer" : "Unblock Dealer"}
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to {selectedDealer?.isActive ? "block" : "unblock"}{" "}
              <strong>{selectedDealer?.fullName}</strong>?
              {selectedDealer?.isActive && " They will not be able to access their account."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setBlockConfirmOpen(false)}>
              Cancel
            </Button>
            <Button
              variant={selectedDealer?.isActive ? "destructive" : "default"}
              onClick={handleBlockUnblock}
              disabled={actionLoading}
            >
              {actionLoading
                ? "Processing..."
                : selectedDealer?.isActive
                ? "Block Dealer"
                : "Unblock Dealer"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={approveConfirmOpen} onOpenChange={setApproveConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-emerald-600">
              <CheckCircle className="h-5 w-5" />
              Approve Dealer
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to approve <strong>{selectedDealer?.fullName}</strong>? They
              will be able to list and sell cars on the platform.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setApproveConfirmOpen(false)}>
              Cancel
            </Button>
            <Button
              className="bg-emerald-600 hover:bg-emerald-700"
              onClick={handleApprove}
              disabled={actionLoading}
            >
              {actionLoading ? "Approving..." : "Approve Dealer"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={rejectConfirmOpen} onOpenChange={setRejectConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600">
              <XCircle className="h-5 w-5" />
              Reject Dealer
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to reject <strong>{selectedDealer?.fullName}</strong>? This
              action can be reversed later.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectConfirmOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleReject} disabled={actionLoading}>
              {actionLoading ? "Rejecting..." : "Reject Dealer"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DealerManagement;