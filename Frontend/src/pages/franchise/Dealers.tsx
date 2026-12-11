
// import { useState, useEffect, useMemo } from "react";
// import { useToast } from "@/hooks/use-toast";
// import { 
//   Loader2, Plus, Users, UserCheck, UserMinus, Search, 
//   Mail, Phone, MapPin, MoreVertical, Edit2, Trash2, ShieldCheck, Eye, Info, X
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Badge } from "@/components/ui/badge";
// import { Card, CardContent } from "@/components/ui/card";
// import { 
//   DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger 
// } from "@/components/ui/dropdown-menu";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { DealerForm } from "../franchise/pages/DealerForm"; 
// import { getMyDealers, createDealer, updateDealer, deleteDealer } from "@/services/franchiseService";

// const Dealers = () => {
//   const { toast } = useToast();
//   const [dealers, setDealers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [dialogOpen, setDialogOpen] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);
//   const [currentId, setCurrentId] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");
  
//   // Naye States for Filter and View
//   const [filterStatus, setFilterStatus] = useState("all"); // 'all', 'active', 'inactive'
//   const [viewDialogOpen, setViewDialogOpen] = useState(false);
//   const [selectedDealer, setSelectedDealer] = useState(null);

//   const [imagePreview, setImagePreview] = useState(null);
//   const [imageFile, setImageFile] = useState(null);
//   const [formData, setFormData] = useState({ 
//     fullName: "", email: "", phone: "", pincode: "", password: "", isActive: true 
//   });

//   useEffect(() => { fetchDealers(); }, []);

//   const fetchDealers = async () => {
//     try {
//       setLoading(true);
//       const res = await getMyDealers();
//       setDealers(res.dealers || []);
//     } catch (err) {
//       toast({ title: "Error", description: "Failed to fetch dealers", variant: "destructive" });
//     } finally { setLoading(false); }
//   };

//   // Stats Calculation
//   const stats = useMemo(() => {
//     return {
//       total: dealers.length,
//       active: dealers.filter(d => d.isActive).length,
//       inactive: dealers.filter(d => !d.isActive).length
//     };
//   }, [dealers]);

//   // Updated Filtered Dealers Logic (Search + Stats Filter)
//   const filteredDealers = dealers.filter(d => {
//     const matchesSearch = d.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
//                           d.email.toLowerCase().includes(searchQuery.toLowerCase());
    
//     const matchesFilter = filterStatus === "all" ? true :
//                           filterStatus === "active" ? d.isActive === true :
//                           filterStatus === "inactive" ? d.isActive === false : true;

//     return matchesSearch && matchesFilter;
//   });

//   const handleOpenCreate = () => {
//     setFormData({ fullName: "", email: "", phone: "", pincode: "", password: "", isActive: true });
//     setImagePreview(null); setImageFile(null); setIsEditing(false); setDialogOpen(true);
//   };

//   const handleOpenEdit = (dlr) => {
//     setIsEditing(true); setCurrentId(dlr._id);
//     setFormData({ 
//       fullName: dlr.fullName, email: dlr.email, phone: dlr.phone, 
//       pincode: dlr.pincode || "", password: "", isActive: dlr.isActive 
//     });
//     setImagePreview(dlr.profileImage); setDialogOpen(true);
//   };

//   const handleOpenView = (dlr) => {
//     setSelectedDealer(dlr);
//     setViewDialogOpen(true);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSubmitting(true);
//     try {
//       const payload = new FormData();
//       Object.keys(formData).forEach(key => payload.append(key, formData[key]));
//       if (imageFile) payload.append("profileImage", imageFile);

//       if (isEditing) await updateDealer(currentId, payload);
//       else await createDealer(payload);

//       setDialogOpen(false); fetchDealers();
//       toast({ title: "Success", description: `Dealer ${isEditing ? 'updated' : 'registered'} successfully!` });
//     } catch (err) {
//       toast({ title: "Error", description: err.response?.data?.message || "Action failed", variant: "destructive" });
//     } finally { setSubmitting(false); }
//   };

//   const handleDelete = async (id) => {
//     if(!confirm("Are you sure you want to remove this dealer?")) return;
//     try {
//       await deleteDealer(id);
//       fetchDealers();
//       toast({ title: "Deleted", description: "Dealer removed successfully" });
//     } catch (err) {
//       toast({ title: "Error", description: "Delete failed", variant: "destructive" });
//     }
//   };

//   if (loading) return (
//     <div className="h-[70vh] flex flex-col items-center justify-center gap-4">
//       <Loader2 className="animate-spin text-primary h-10 w-10" />
//       <p className="text-slate-500 font-medium animate-pulse">Syncing Dealer Network...</p>
//     </div>
//   );

//   return (
//     <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 bg-slate-50/50 min-h-screen">
      
//       {/* Header Section */}
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dealers Network</h1>
//           <p className="text-slate-500 font-medium mt-1">Manage and monitor your authorized franchise partners.</p>
//         </div>
//         <Button onClick={handleOpenCreate} className="gap-2 h-11 px-6 rounded-xl shadow-lg shadow-primary/20 transition-all hover:scale-105">
//           <Plus className="h-5 w-5" /> Add New Dealer
//         </Button>
//       </div>

//       {/* Quick Stats (Clickable Filters) */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
//         <StatsCard 
//           label="Total Dealers" value={stats.total} 
//           icon={<Users className="h-5 w-5" />} color="bg-blue-500" 
//           isActive={filterStatus === "all"}
//           onClick={() => setFilterStatus("all")}
//         />
//         <StatsCard 
//           label="Active Partners" value={stats.active} 
//           icon={<UserCheck className="h-5 w-5" />} color="bg-green-500" 
//           isActive={filterStatus === "active"}
//           onClick={() => setFilterStatus("active")}
//         />
//         <StatsCard 
//           label="Pending/Inactive" value={stats.inactive} 
//           icon={<UserMinus className="h-5 w-5" />} color="bg-orange-500" 
//           isActive={filterStatus === "inactive"}
//           onClick={() => setFilterStatus("inactive")}
//         />
//       </div>

//       {/* Search & Action Bar */}
//       <div className="flex items-center gap-4">
//         <div className="relative group flex-1">
//           <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-primary transition-colors" />
//           <Input 
//             placeholder={`Search ${filterStatus !== 'all' ? filterStatus : ''} dealers...`} 
//             className="pl-12 h-12 bg-white border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-primary/20 transition-all"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//           />
//         </div>
//         {filterStatus !== "all" && (
//           <Button variant="ghost" onClick={() => setFilterStatus("all")} className="text-xs text-slate-500 hover:text-primary">
//             Clear Filter
//           </Button>
//         )}
//       </div>

//       {/* Grid List */}
//       {filteredDealers.length === 0 ? (
//         <div className="text-center py-24 border-2 border-dashed border-slate-200 rounded-3xl bg-white space-y-4">
//           <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
//             <Users className="h-10 w-10 text-slate-300" />
//           </div>
//           <h3 className="text-xl font-bold text-slate-800">No Dealers Found</h3>
//           <p className="text-slate-500 max-w-xs mx-auto">Try adjusting your search or filter to find what you're looking for.</p>
//           <Button variant="outline" onClick={() => {setFilterStatus("all"); setSearchQuery("");}} className="rounded-xl">Reset All</Button>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//           {filteredDealers.map((dlr) => (
//             <ModernDealerCard 
//               key={dlr._id} 
//               dealer={dlr} 
//               onEdit={handleOpenEdit} 
//               onDelete={handleDelete} 
//               onView={handleOpenView}
//             />
//           ))}
//         </div>
//       )}

//       {/* View Dealer Detail Dialog */}
//       <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
//         <DialogContent className="sm:max-w-[450px] p-0 overflow-hidden border-none rounded-3xl">
//           {selectedDealer && (
//             <div className="bg-white">
//               {/* Profile Header Background */}
//               <div className={`h-32 w-full ${selectedDealer.isActive ? 'bg-slate-900' : 'bg-slate-500'} relative`}>
//                  <Button 
//                   variant="ghost" 
//                   size="icon" 
//                   className="absolute top-4 right-4 text-white/70 hover:text-white hover:bg-white/10 rounded-full"
//                   onClick={() => setViewDialogOpen(false)}
//                  >
//                    <X className="h-5 w-5" />
//                  </Button>
//               </div>

//               {/* Profile Body */}
//               <div className="px-6 pb-8 relative">
//                 {/* Image Overlap */}
//                 <div className="absolute -top-12 left-6">
//                   <div className="h-24 w-24 rounded-3xl border-4 border-white overflow-hidden shadow-xl bg-white">
//                     <img 
//                       src={selectedDealer.profileImage || "https://cdn-icons-png.flaticon.com/512/149/149071.png"} 
//                       className="h-full w-full object-cover" 
//                       alt={selectedDealer.fullName} 
//                     />
//                   </div>
//                 </div>

//                 <div className="pt-14 space-y-6">
//                   <div>
//                     <div className="flex items-center gap-2">
//                       <h2 className="text-2xl font-bold text-slate-900">{selectedDealer.fullName}</h2>
//                       {selectedDealer.isActive && <ShieldCheck className="h-5 w-5 text-blue-500" />}
//                     </div>
//                     <p className="text-slate-500 font-medium">{selectedDealer.email}</p>
//                     <Badge className={`mt-2 rounded-full px-3 py-0.5 font-bold ${selectedDealer.isActive ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
//                        {selectedDealer.isActive ? 'Active Partner' : 'Inactive'}
//                     </Badge>
//                   </div>

//                   <div className="grid grid-cols-1 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
//                     <div className="flex items-center gap-4">
//                       <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center shadow-sm text-slate-400">
//                         <Phone className="h-5 w-5" />
//                       </div>
//                       <div>
//                         <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Phone Number</p>
//                         <p className="text-sm font-bold text-slate-700">{selectedDealer.phone}</p>
//                       </div>
//                     </div>
//                     <div className="flex items-center gap-4">
//                       <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center shadow-sm text-slate-400">
//                         <MapPin className="h-5 w-5" />
//                       </div>
//                       <div>
//                         <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Service Area (Pincode)</p>
//                         <p className="text-sm font-bold text-slate-700">{selectedDealer.pincode || "Not Assigned"}</p>
//                       </div>
//                     </div>
//                     <div className="flex items-center gap-4">
//                       <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center shadow-sm text-slate-400">
//                         <Info className="h-5 w-5" />
//                       </div>
//                       <div>
//                         <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Dealer ID</p>
//                         <p className="text-sm font-mono text-slate-500">{selectedDealer._id}</p>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="flex gap-3">
//                     <Button onClick={() => {setViewDialogOpen(false); handleOpenEdit(selectedDealer);}} className="flex-1 rounded-xl gap-2">
//                       <Edit2 className="h-4 w-4" /> Edit Profile
//                     </Button>
//                     <Button variant="outline" onClick={() => setViewDialogOpen(false)} className="flex-1 rounded-xl">
//                       Close
//                     </Button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}
//         </DialogContent>
//       </Dialog>

//       <DealerForm
//         open={dialogOpen} setOpen={setDialogOpen}
//         isEditing={isEditing} formData={formData}
//         setFormData={setFormData} imagePreview={imagePreview}
//         setImageFile={setImageFile} setImagePreview={setImagePreview}
//         handleSubmit={handleSubmit} submitting={submitting}
//       />
//     </div>
//   );
// };

// // --- Updated Sub-component: Quick Stats Card ---
// const StatsCard = ({ label, value, icon, color, isActive, onClick }) => (
//   <Card 
//     onClick={onClick}
//     className={`cursor-pointer transition-all duration-300 border-2 rounded-2xl overflow-hidden hover:shadow-lg ${isActive ? 'border-primary shadow-md ring-2 ring-primary/10 scale-[1.02]' : 'border-transparent shadow-sm hover:border-slate-200'}`}
//   >
//     <CardContent className="p-6 flex items-center gap-4">
//       <div className={`${color} p-3 rounded-xl text-white shadow-inner`}>
//         {icon}
//       </div>
//       <div>
//         <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">{label}</p>
//         <p className="text-3xl font-black text-slate-900">{value}</p>
//       </div>
//     </CardContent>
//   </Card>
// );

// // --- Updated Sub-component: Redesigned Modern Dealer Card ---
// const ModernDealerCard = ({ dealer, onEdit, onDelete, onView }) => (
//   <Card className="group border-none shadow-sm hover:shadow-xl transition-all duration-300 rounded-3xl overflow-hidden bg-white">
//     <CardContent className="p-0">
//       {/* Top Background / Header */}
//       <div className={`h-16 w-full ${dealer.isActive ? 'bg-slate-900' : 'bg-slate-400'} p-3 flex justify-end relative transition-colors`}>
//         <div className="absolute top-6 left-5">
//            <div className="h-16 w-16 rounded-2xl border-4 border-white overflow-hidden shadow-lg bg-white">
//               <img 
//                 src={dealer.profileImage || "https://cdn-icons-png.flaticon.com/512/149/149071.png"} 
//                 className="h-full w-full object-cover" 
//                 alt={dealer.fullName} 
//               />
//            </div>
//         </div>
        
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <Button variant="ghost" className="h-8 w-8 p-0 text-white/70 hover:text-white hover:bg-white/10 rounded-full">
//               <MoreVertical className="h-5 w-5" />
//             </Button>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent align="end" className="rounded-xl p-2 border-slate-100 shadow-xl">
//             <DropdownMenuItem onClick={() => onView(dealer)} className="rounded-lg gap-2 cursor-pointer font-medium">
//               <Eye className="h-4 w-4 text-slate-500" /> View Profile
//             </DropdownMenuItem>
//             <DropdownMenuItem onClick={() => onEdit(dealer)} className="rounded-lg gap-2 cursor-pointer font-medium text-blue-600">
//               <Edit2 className="h-4 w-4" /> Edit Details
//             </DropdownMenuItem>
//             <DropdownMenuItem onClick={() => onDelete(dealer._id)} className="rounded-lg gap-2 cursor-pointer font-medium text-red-600 focus:bg-red-50 focus:text-red-600">
//               <Trash2 className="h-4 w-4" /> Remove Dealer
//             </DropdownMenuItem>
//           </DropdownMenuContent>
//         </DropdownMenu>
//       </div>

//       {/* Content */}
//       <div className="pt-8 px-5 pb-5 space-y-4">
//         <div>
//           <div className="flex items-center gap-2">
//             <h3 className="font-bold text-base text-slate-900 leading-tight truncate">{dealer.fullName}</h3>
//             {dealer.isActive && <ShieldCheck className="h-4 w-4 text-blue-500 flex-shrink-0" />}
//           </div>
//           <p className="text-xs text-slate-500 truncate">{dealer.email}</p>
//         </div>

//         <div className="flex justify-between items-center py-1">
//            <Badge className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-tight ${dealer.isActive ? 'bg-green-100 text-green-700 hover:bg-green-100' : 'bg-slate-100 text-slate-600 hover:bg-slate-100'}`}>
//               {dealer.isActive ? "ACTIVE" : "INACTIVE"}
//            </Badge>
//            <p className="text-[10px] font-bold text-slate-300 uppercase">ID: {dealer._id?.slice(-6)}</p>
//         </div>

//         {/* Buttons Row */}
//         <div className="flex gap-2 pt-1 border-t border-slate-50 mt-2">
//             <Button size="sm" variant="outline" onClick={() => onView(dealer)} className="flex-1 h-9 rounded-xl text-xs gap-1.5 border-slate-200">
//                 <Eye className="w-3.5 h-3.5" /> View
//             </Button>
//             <Button size="sm" variant="secondary" onClick={() => onEdit(dealer)} className="flex-1 h-9 rounded-xl text-xs gap-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200">
//                 <Edit2 className="w-3.5 h-3.5" /> Edit
//             </Button>
//         </div>
//       </div>
//     </CardContent>
//   </Card>
// );

// export default Dealers;

// import { useState, useEffect, useMemo } from "react";
// import { useToast } from "@/hooks/use-toast";
// import { 
//   Loader2, Plus, Users, UserCheck, UserMinus, Search, 
//   Phone, MapPin, MoreVertical, Edit2, Trash2, ShieldCheck, Eye, EyeOff, Info, X,
//   Building2, Landmark, CreditCard, Mail, Briefcase, Store, FileText, Wallet, Gift, Calendar, Hash
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Badge } from "@/components/ui/badge";
// import { Card, CardContent } from "@/components/ui/card";
// import { 
//   DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger 
// } from "@/components/ui/dropdown-menu";
// import { Dialog, DialogContent } from "@/components/ui/dialog";
// import { DealerForm } from "../franchise/pages/DealerForm"; 
// import { getMyDealers, createDealer, updateDealer, deleteDealer } from "@/services/franchiseService";

// // city/state: state & city IDs (backend ke liye), cityName/stateName sirf display ke liye
// const EMPTY_FORM = {
//   fullName: "", email: "", phone: "", pincode: "", password: "", isActive: true,
//   address: "", city: "", state: "", cityName: "", stateName: "",
//   bankName: "", accountNumber: ""
// };

// // Ye keys backend ko nahi bhejni (sirf UI ke liye)
// const UI_ONLY_KEYS = ["cityName", "stateName"];

// // string ho ya object ({ name }), dono se text nikalta hai
// const getLabel = (v) => {
//   if (!v) return "";
//   if (typeof v === "object") return v.name || v.title || v.label || "";
//   return String(v);
// };

// const getId = (v) => (v && typeof v === "object" ? v._id || "" : v || "");

// const maskAccount = (acc) => {
//   if (!acc) return "—";
//   const str = String(acc);
//   if (str.length <= 4) return str;
//   return "•".repeat(str.length - 4) + str.slice(-4);
// };

// const formatDate = (d) =>
//   d ? new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—";

// const formatMoney = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

// const Dealers = () => {
//   const { toast } = useToast();
//   const [dealers, setDealers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [dialogOpen, setDialogOpen] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);
//   const [currentId, setCurrentId] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");
  
//   const [filterStatus, setFilterStatus] = useState("all");
//   const [viewDialogOpen, setViewDialogOpen] = useState(false);
//   const [selectedDealer, setSelectedDealer] = useState(null);
//   const [showAccount, setShowAccount] = useState(false);

//   const [imagePreview, setImagePreview] = useState(null);
//   const [imageFile, setImageFile] = useState(null);
//   const [formData, setFormData] = useState(EMPTY_FORM);

//   useEffect(() => { fetchDealers(); }, []);

//   const fetchDealers = async () => {
//     try {
//       setLoading(true);
//       const res = await getMyDealers();
//       setDealers(res.dealers || []);
//     } catch (err) {
//       toast({ title: "Error", description: "Failed to fetch dealers", variant: "destructive" });
//     } finally { setLoading(false); }
//   };

//   const stats = useMemo(() => ({
//     total: dealers.length,
//     active: dealers.filter(d => d.isActive).length,
//     inactive: dealers.filter(d => !d.isActive).length
//   }), [dealers]);

//   const filteredDealers = dealers.filter(d => {
//     const q = searchQuery.toLowerCase();
//     const matchesSearch =
//       (d.fullName || "").toLowerCase().includes(q) ||
//       (d.email || "").toLowerCase().includes(q) ||
//       getLabel(d.city).toLowerCase().includes(q);

//     const matchesFilter = filterStatus === "all" ? true :
//                           filterStatus === "active" ? d.isActive === true :
//                           filterStatus === "inactive" ? d.isActive === false : true;

//     return matchesSearch && matchesFilter;
//   });

//   const handleOpenCreate = () => {
//     setFormData(EMPTY_FORM);
//     setImagePreview(null); setImageFile(null); setIsEditing(false); setDialogOpen(true);
//   };

//   const handleOpenEdit = (dlr) => {
//     setIsEditing(true); setCurrentId(dlr._id);
//     setFormData({ 
//       fullName: dlr.fullName || "", email: dlr.email || "", phone: dlr.phone || "", 
//       pincode: dlr.pincode || "", password: "", isActive: dlr.isActive,
//       address: dlr.address || "",
//       city: getId(dlr.city),
//       state: getId(dlr.state),
//       cityName: getLabel(dlr.city),
//       stateName: getLabel(dlr.state),
//       bankName: dlr.bankName || "",
//       accountNumber: dlr.accountNumber || ""
//     });
//     setImageFile(null);
//     setImagePreview(dlr.profileImage); setDialogOpen(true);
//   };

//   const handleOpenView = (dlr) => {
//     setSelectedDealer(dlr);
//     setShowAccount(false);
//     setViewDialogOpen(true);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSubmitting(true);
//     try {
//       const payload = new FormData();
//       Object.keys(formData).forEach(key => {
//         if (UI_ONLY_KEYS.includes(key)) return;
//         // empty city/state bhejne se ObjectId cast error aata hai
//         if ((key === "city" || key === "state") && !formData[key]) return;
//         payload.append(key, formData[key]);
//       });
//       if (imageFile) payload.append("profileImage", imageFile);

//       if (isEditing) await updateDealer(currentId, payload);
//       else await createDealer(payload);

//       setDialogOpen(false); fetchDealers();
//       toast({ title: "Success", description: `Dealer ${isEditing ? 'updated' : 'registered'} successfully!` });
//     } catch (err) {
//       toast({ title: "Error", description: err.response?.data?.message || "Action failed", variant: "destructive" });
//     } finally { setSubmitting(false); }
//   };

//   const handleDelete = async (id) => {
//     if(!confirm("Are you sure you want to remove this dealer?")) return;
//     try {
//       await deleteDealer(id);
//       fetchDealers();
//       toast({ title: "Deleted", description: "Dealer removed successfully" });
//     } catch (err) {
//       toast({ title: "Error", description: "Delete failed", variant: "destructive" });
//     }
//   };

//   if (loading) return (
//     <div className="h-[70vh] flex flex-col items-center justify-center gap-4">
//       <Loader2 className="animate-spin text-primary h-10 w-10" />
//       <p className="text-slate-500 font-medium animate-pulse">Syncing Dealer Network...</p>
//     </div>
//   );

//   const d = selectedDealer;

//   return (
//     <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 bg-slate-50/50 min-h-screen">
      
//       {/* Header */}
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dealers Network</h1>
//           <p className="text-slate-500 font-medium mt-1">Manage and monitor your authorized franchise partners.</p>
//         </div>
//         <Button onClick={handleOpenCreate} className="gap-2 h-11 px-6 rounded-xl shadow-lg shadow-primary/20 transition-all hover:scale-105">
//           <Plus className="h-5 w-5" /> Add New Dealer
//         </Button>
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
//         <StatsCard label="Total Dealers" value={stats.total} icon={<Users className="h-5 w-5" />} color="bg-blue-500"
//           isActive={filterStatus === "all"} onClick={() => setFilterStatus("all")} />
//         <StatsCard label="Active Partners" value={stats.active} icon={<UserCheck className="h-5 w-5" />} color="bg-green-500"
//           isActive={filterStatus === "active"} onClick={() => setFilterStatus("active")} />
//         <StatsCard label="Pending/Inactive" value={stats.inactive} icon={<UserMinus className="h-5 w-5" />} color="bg-orange-500"
//           isActive={filterStatus === "inactive"} onClick={() => setFilterStatus("inactive")} />
//       </div>

//       {/* Search */}
//       <div className="flex items-center gap-4">
//         <div className="relative group flex-1">
//           <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-primary transition-colors" />
//           <Input 
//             placeholder={`Search ${filterStatus !== 'all' ? filterStatus : ''} dealers by name, email or city...`} 
//             className="pl-12 h-12 bg-white border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-primary/20 transition-all"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//           />
//         </div>
//         {filterStatus !== "all" && (
//           <Button variant="ghost" onClick={() => setFilterStatus("all")} className="text-xs text-slate-500 hover:text-primary">
//             Clear Filter
//           </Button>
//         )}
//       </div>

//       {/* Grid */}
//       {filteredDealers.length === 0 ? (
//         <div className="text-center py-24 border-2 border-dashed border-slate-200 rounded-3xl bg-white space-y-4">
//           <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
//             <Users className="h-10 w-10 text-slate-300" />
//           </div>
//           <h3 className="text-xl font-bold text-slate-800">No Dealers Found</h3>
//           <p className="text-slate-500 max-w-xs mx-auto">Try adjusting your search or filter to find what you're looking for.</p>
//           <Button variant="outline" onClick={() => {setFilterStatus("all"); setSearchQuery("");}} className="rounded-xl">Reset All</Button>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//           {filteredDealers.map((dlr) => (
//             <ModernDealerCard key={dlr._id} dealer={dlr} onEdit={handleOpenEdit} onDelete={handleDelete} onView={handleOpenView} />
//           ))}
//         </div>
//       )}

//       {/* View Dealer Dialog */}
//       <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
//         <DialogContent className="sm:max-w-[540px] max-h-[92vh] overflow-y-auto p-0 border-none rounded-3xl [&>button]:hidden">
//           {d && (
//             <div className="bg-white">
//               <div className={`h-32 w-full ${d.isActive ? 'bg-slate-900' : 'bg-slate-500'} relative`}>
//                 <Button variant="ghost" size="icon"
//                   className="absolute top-4 right-4 text-white/70 hover:text-white hover:bg-white/10 rounded-full"
//                   onClick={() => setViewDialogOpen(false)}>
//                   <X className="h-5 w-5" />
//                 </Button>
//               </div>

//               <div className="px-6 pb-8 relative">
//                 <div className="absolute -top-12 left-6">
//                   <div className="h-24 w-24 rounded-3xl border-4 border-white overflow-hidden shadow-xl bg-white">
//                     <img src={d.profileImage || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
//                       className="h-full w-full object-cover" alt={d.fullName} />
//                   </div>
//                 </div>

//                 <div className="pt-14 space-y-6">
//                   {/* Name + Status */}
//                   <div>
//                     <div className="flex items-center gap-2">
//                       <h2 className="text-2xl font-bold text-slate-900">{d.fullName}</h2>
//                       {d.isActive && <ShieldCheck className="h-5 w-5 text-blue-500" />}
//                     </div>
//                     <p className="text-slate-500 font-medium">{d.email}</p>
//                     <div className="flex flex-wrap gap-2 mt-2">
//                       <Badge className={`rounded-full px-3 py-0.5 font-bold ${d.isActive ? 'bg-green-100 text-green-700 hover:bg-green-100' : 'bg-slate-100 text-slate-600 hover:bg-slate-100'}`}>
//                         {d.isActive ? 'Active Partner' : 'Inactive'}
//                       </Badge>
//                       {d.businessType && (
//                         <Badge variant="outline" className="rounded-full px-3 py-0.5 font-semibold text-slate-600">
//                           {d.businessType}
//                         </Badge>
//                       )}
//                     </div>
//                   </div>

//                   {/* Wallet + Referral */}
//                   <div className="grid grid-cols-2 gap-3">
//                     <div className="rounded-2xl bg-slate-900 text-white p-4">
//                       <p className="text-[10px] font-bold uppercase tracking-wider text-white/60 flex items-center gap-1.5">
//                         <Wallet className="h-3.5 w-3.5" /> Wallet Balance
//                       </p>
//                       <p className="text-xl font-black mt-1">{formatMoney(d.walletBalance)}</p>
//                     </div>
//                     <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
//                       <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
//                         <Gift className="h-3.5 w-3.5" /> Referral Code
//                       </p>
//                       <p className="text-base font-bold font-mono text-slate-800 mt-1">{d.referralCode || "—"}</p>
//                     </div>
//                   </div>

//                   <Section title="Contact Information">
//                     <InfoRow icon={<Mail className="h-5 w-5" />} label="Email Address" value={d.email} />
//                     <InfoRow icon={<Phone className="h-5 w-5" />} label="Phone Number" value={d.phone} />
//                   </Section>

//                   <Section title="Business Details">
//                     <InfoRow icon={<Briefcase className="h-5 w-5" />} label="Firm Name" value={d.firmName} />
//                     <InfoRow icon={<Store className="h-5 w-5" />} label="Shop Name" value={d.shopName} />
//                     <div className="grid grid-cols-2 gap-4">
//                       <InfoRow icon={<Info className="h-5 w-5" />} label="Specialization" value={d.specialization} />
//                       <InfoRow icon={<Calendar className="h-5 w-5" />} label="Experience" value={d.experience ? `${d.experience} yrs` : "0 yrs"} />
//                     </div>
//                     <div className="grid grid-cols-2 gap-4">
//                       <InfoRow icon={<FileText className="h-5 w-5" />} label="GST No." value={d.gst} mono />
//                       <InfoRow icon={<FileText className="h-5 w-5" />} label="PAN No." value={d.pan} mono />
//                     </div>
//                   </Section>

//                   <Section title="Address Details">
//                     <InfoRow icon={<MapPin className="h-5 w-5" />} label="Address" value={d.address} multiline />
//                     <div className="grid grid-cols-2 gap-4">
//                       <InfoRow icon={<Building2 className="h-5 w-5" />} label="City" value={getLabel(d.city)} />
//                       <InfoRow icon={<MapPin className="h-5 w-5" />} label="State" value={getLabel(d.state)} />
//                     </div>
//                     <InfoRow icon={<Hash className="h-5 w-5" />} label="Pincode" value={d.pincode || "Not Assigned"} />
//                     <div>
//                       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Service Areas</p>
//                       {d.serviceAreas?.length ? (
//                         <div className="flex flex-wrap gap-2">
//                           {d.serviceAreas.map((a) => (
//                             <Badge key={a} variant="secondary" className="rounded-full text-xs font-semibold">{a}</Badge>
//                           ))}
//                         </div>
//                       ) : (
//                         <p className="text-sm font-bold text-slate-700">—</p>
//                       )}
//                     </div>
//                   </Section>

//                   <Section title="Bank Details">
//                     <InfoRow icon={<Landmark className="h-5 w-5" />} label="Account Holder" value={d.accountHolder} />
//                     <InfoRow icon={<Landmark className="h-5 w-5" />} label="Bank Name" value={d.bankName} />
//                     <div className="grid grid-cols-2 gap-4">
//                       <InfoRow icon={<Building2 className="h-5 w-5" />} label="Branch" value={d.branch} />
//                       <InfoRow icon={<Hash className="h-5 w-5" />} label="IFSC Code" value={d.ifsc} mono />
//                     </div>
//                     <InfoRow icon={<CreditCard className="h-5 w-5" />} label="Account Type" value={d.accountType} />
//                     <div className="flex items-center gap-4">
//                       <div className="h-10 w-10 shrink-0 rounded-xl bg-white flex items-center justify-center shadow-sm text-slate-400">
//                         <CreditCard className="h-5 w-5" />
//                       </div>
//                       <div className="flex-1 min-w-0">
//                         <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Account Number</p>
//                         <p className="text-sm font-bold text-slate-700 font-mono tracking-wider break-all">
//                           {d.accountNumber ? (showAccount ? d.accountNumber : maskAccount(d.accountNumber)) : "—"}
//                         </p>
//                       </div>
//                       {d.accountNumber && (
//                         <Button variant="ghost" size="icon"
//                           className="h-8 w-8 rounded-full text-slate-400 hover:text-slate-700"
//                           onClick={() => setShowAccount(s => !s)}>
//                           {showAccount ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
//                         </Button>
//                       )}
//                     </div>
//                   </Section>

//                   <Section title="System Information">
//                     <InfoRow icon={<Info className="h-5 w-5" />} label="Dealer ID" value={d._id} mono />
//                     <div className="grid grid-cols-2 gap-4">
//                       <InfoRow icon={<Calendar className="h-5 w-5" />} label="Joined On" value={formatDate(d.createdAt)} />
//                       <InfoRow icon={<Calendar className="h-5 w-5" />} label="Last Updated" value={formatDate(d.updatedAt)} />
//                     </div>
//                   </Section>

//                   <div className="flex gap-3">
//                     <Button onClick={() => {setViewDialogOpen(false); handleOpenEdit(d);}} className="flex-1 rounded-xl gap-2">
//                       <Edit2 className="h-4 w-4" /> Edit Profile
//                     </Button>
//                     <Button variant="outline" onClick={() => setViewDialogOpen(false)} className="flex-1 rounded-xl">
//                       Close
//                     </Button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}
//         </DialogContent>
//       </Dialog>

//       <DealerForm
//         open={dialogOpen} setOpen={setDialogOpen}
//         isEditing={isEditing} formData={formData}
//         setFormData={setFormData} imagePreview={imagePreview}
//         setImageFile={setImageFile} setImagePreview={setImagePreview}
//         handleSubmit={handleSubmit} submitting={submitting}
//       />
//     </div>
//   );
// };

// const Section = ({ title, children }) => (
//   <div className="space-y-3">
//     <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">{title}</h4>
//     <div className="space-y-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
//       {children}
//     </div>
//   </div>
// );

// const InfoRow = ({ icon, label, value, mono, multiline }) => (
//   <div className="flex items-start gap-4 min-w-0">
//     <div className="h-10 w-10 shrink-0 rounded-xl bg-white flex items-center justify-center shadow-sm text-slate-400">
//       {icon}
//     </div>
//     <div className="min-w-0 flex-1">
//       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{label}</p>
//       <p className={`text-sm ${mono ? 'font-mono text-slate-600' : 'font-bold text-slate-700'} ${multiline ? 'whitespace-pre-line' : 'truncate'} break-words`}>
//         {value || "—"}
//       </p>
//     </div>
//   </div>
// );

// const StatsCard = ({ label, value, icon, color, isActive, onClick }) => (
//   <Card 
//     onClick={onClick}
//     className={`cursor-pointer transition-all duration-300 border-2 rounded-2xl overflow-hidden hover:shadow-lg ${isActive ? 'border-primary shadow-md ring-2 ring-primary/10 scale-[1.02]' : 'border-transparent shadow-sm hover:border-slate-200'}`}
//   >
//     <CardContent className="p-6 flex items-center gap-4">
//       <div className={`${color} p-3 rounded-xl text-white shadow-inner`}>{icon}</div>
//       <div>
//         <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">{label}</p>
//         <p className="text-3xl font-black text-slate-900">{value}</p>
//       </div>
//     </CardContent>
//   </Card>
// );

// const ModernDealerCard = ({ dealer, onEdit, onDelete, onView }) => {
//   const location = [getLabel(dealer.city), getLabel(dealer.state)].filter(Boolean).join(", ");
//   return (
//     <Card className="group border-none shadow-sm hover:shadow-xl transition-all duration-300 rounded-3xl overflow-hidden bg-white">
//       <CardContent className="p-0">
//         <div className={`h-16 w-full ${dealer.isActive ? 'bg-slate-900' : 'bg-slate-400'} p-3 flex justify-end relative transition-colors`}>
//           <div className="absolute top-6 left-5">
//             <div className="h-16 w-16 rounded-2xl border-4 border-white overflow-hidden shadow-lg bg-white">
//               <img src={dealer.profileImage || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
//                 className="h-full w-full object-cover" alt={dealer.fullName} />
//             </div>
//           </div>
          
//           <DropdownMenu>
//             <DropdownMenuTrigger asChild>
//               <Button variant="ghost" className="h-8 w-8 p-0 text-white/70 hover:text-white hover:bg-white/10 rounded-full">
//                 <MoreVertical className="h-5 w-5" />
//               </Button>
//             </DropdownMenuTrigger>
//             <DropdownMenuContent align="end" className="rounded-xl p-2 border-slate-100 shadow-xl">
//               <DropdownMenuItem onClick={() => onView(dealer)} className="rounded-lg gap-2 cursor-pointer font-medium">
//                 <Eye className="h-4 w-4 text-slate-500" /> View Profile
//               </DropdownMenuItem>
//               <DropdownMenuItem onClick={() => onEdit(dealer)} className="rounded-lg gap-2 cursor-pointer font-medium text-blue-600">
//                 <Edit2 className="h-4 w-4" /> Edit Details
//               </DropdownMenuItem>
//               <DropdownMenuItem onClick={() => onDelete(dealer._id)} className="rounded-lg gap-2 cursor-pointer font-medium text-red-600 focus:bg-red-50 focus:text-red-600">
//                 <Trash2 className="h-4 w-4" /> Remove Dealer
//               </DropdownMenuItem>
//             </DropdownMenuContent>
//           </DropdownMenu>
//         </div>

//         <div className="pt-8 px-5 pb-5 space-y-4">
//           <div>
//             <div className="flex items-center gap-2">
//               <h3 className="font-bold text-base text-slate-900 leading-tight truncate">{dealer.fullName}</h3>
//               {dealer.isActive && <ShieldCheck className="h-4 w-4 text-blue-500 flex-shrink-0" />}
//             </div>
//             <p className="text-xs text-slate-500 truncate">{dealer.email}</p>
//             {location && (
//               <p className="text-xs text-slate-400 truncate mt-0.5 flex items-center gap-1">
//                 <MapPin className="h-3 w-3 flex-shrink-0" /> {location}
//               </p>
//             )}
//           </div>

//           <div className="flex justify-between items-center py-1">
//             <Badge className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-tight ${dealer.isActive ? 'bg-green-100 text-green-700 hover:bg-green-100' : 'bg-slate-100 text-slate-600 hover:bg-slate-100'}`}>
//               {dealer.isActive ? "ACTIVE" : "INACTIVE"}
//             </Badge>
//             <p className="text-[10px] font-bold text-slate-300 uppercase">ID: {dealer._id?.slice(-6)}</p>
//           </div>

//           <div className="flex gap-2 pt-1 border-t border-slate-50 mt-2">
//             <Button size="sm" variant="outline" onClick={() => onView(dealer)} className="flex-1 h-9 rounded-xl text-xs gap-1.5 border-slate-200">
//               <Eye className="w-3.5 h-3.5" /> View
//             </Button>
//             <Button size="sm" variant="secondary" onClick={() => onEdit(dealer)} className="flex-1 h-9 rounded-xl text-xs gap-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200">
//               <Edit2 className="w-3.5 h-3.5" /> Edit
//             </Button>
//           </div>
//         </div>
//       </CardContent>
//     </Card>
//   );
// };

// export default Dealers;


import { useState, useEffect, useMemo } from "react";
import { useToast } from "@/hooks/use-toast";
import { 
  Loader2, Plus, Users, UserCheck, UserMinus, Search, 
  MapPin, MoreVertical, Edit2, Trash2, ShieldCheck, Eye
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { DealerForm } from "../franchise/pages/DealerForm"; 
import { getMyDealers, createDealer, updateDealer, deleteDealer } from "@/services/franchiseService";

const EMPTY_FORM = {
  fullName: "", email: "", phone: "", pincode: "", password: "", isActive: true,
  address: "", city: "", state: "", cityName: "", stateName: "",
  bankName: "", accountNumber: ""
};

const UI_ONLY_KEYS = ["cityName", "stateName"];

const getLabel = (v) => {
  if (!v) return "";
  if (typeof v === "object") return v.name || v.title || v.label || "";
  return String(v);
};

const getId = (v) => (v && typeof v === "object" ? v._id || "" : v || "");

// dealer object -> form data
const dealerToForm = (dlr) => ({
  fullName: dlr.fullName || "",
  email: dlr.email || "",
  phone: dlr.phone || "",
  pincode: dlr.pincode || "",
  password: "",
  isActive: dlr.isActive,
  address: dlr.address || "",
  city: getId(dlr.city),
  state: getId(dlr.state),
  cityName: getLabel(dlr.city),
  stateName: getLabel(dlr.state),
  bankName: dlr.bankName || "",
  accountNumber: dlr.accountNumber || ""
});

const Dealers = () => {
  const { toast } = useToast();
  const [dealers, setDealers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [viewMode, setViewMode] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [walletBalance, setWalletBalance] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);

  useEffect(() => { fetchDealers(); }, []);

  const fetchDealers = async () => {
    try {
      setLoading(true);
      const res = await getMyDealers();
      setDealers(res.dealers || []);
    } catch (err) {
      toast({ title: "Error", description: "Failed to fetch dealers", variant: "destructive" });
    } finally { setLoading(false); }
  };

  const stats = useMemo(() => ({
    total: dealers.length,
    active: dealers.filter(d => d.isActive).length,
    inactive: dealers.filter(d => !d.isActive).length
  }), [dealers]);

  const filteredDealers = dealers.filter(d => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      (d.fullName || "").toLowerCase().includes(q) ||
      (d.email || "").toLowerCase().includes(q) ||
      getLabel(d.city).toLowerCase().includes(q);

    const matchesFilter = filterStatus === "all" ? true :
                          filterStatus === "active" ? d.isActive === true :
                          filterStatus === "inactive" ? d.isActive === false : true;

    return matchesSearch && matchesFilter;
  });

  const handleOpenCreate = () => {
    setFormData({ ...EMPTY_FORM });
    setImagePreview(null); setImageFile(null); setCurrentId(null);
    setWalletBalance(0);
    setIsEditing(false); setViewMode(false); setDialogOpen(true);
  };

  const handleOpenEdit = (dlr) => {
    setCurrentId(dlr._id);
    setFormData(dealerToForm(dlr));
    setWalletBalance(dlr.walletBalance || 0);
    setImageFile(null);
    setImagePreview(dlr.profileImage);
    setIsEditing(true); setViewMode(false); setDialogOpen(true);
  };

  // View = same form, read-only
  const handleOpenView = (dlr) => {
    setCurrentId(dlr._id);
    setFormData(dealerToForm(dlr));
    setWalletBalance(dlr.walletBalance || 0);
    setImageFile(null);
    setImagePreview(dlr.profileImage);
    setIsEditing(true); setViewMode(true); setDialogOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (viewMode) return;
    setSubmitting(true);
    try {
      const payload = new FormData();
      Object.keys(formData).forEach(key => {
        if (UI_ONLY_KEYS.includes(key)) return;
        if ((key === "city" || key === "state") && !formData[key]) return;
        payload.append(key, formData[key]);
      });
      if (imageFile) payload.append("profileImage", imageFile);

      if (isEditing) await updateDealer(currentId, payload);
      else await createDealer(payload);

      setDialogOpen(false); fetchDealers();
      toast({ title: "Success", description: `Dealer ${isEditing ? 'updated' : 'registered'} successfully!` });
    } catch (err) {
      toast({ title: "Error", description: err.response?.data?.message || "Action failed", variant: "destructive" });
    } finally { setSubmitting(false); }
  };

  const handleDelete = async (id) => {
    if(!confirm("Are you sure you want to remove this dealer?")) return;
    try {
      await deleteDealer(id);
      fetchDealers();
      toast({ title: "Deleted", description: "Dealer removed successfully" });
    } catch (err) {
      toast({ title: "Error", description: "Delete failed", variant: "destructive" });
    }
  };

  if (loading) return (
    <div className="h-[70vh] flex flex-col items-center justify-center gap-4">
      <Loader2 className="animate-spin text-primary h-10 w-10" />
      <p className="text-slate-500 font-medium animate-pulse">Syncing Dealer Network...</p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 bg-slate-50/50 min-h-screen">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dealers Network</h1>
          <p className="text-slate-500 font-medium mt-1">Manage and monitor your authorized franchise partners.</p>
        </div>
        <Button onClick={handleOpenCreate} className="gap-2 h-11 px-6 rounded-xl shadow-lg shadow-primary/20 transition-all hover:scale-105">
          <Plus className="h-5 w-5" /> Add New Dealer
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <StatsCard label="Total Dealers" value={stats.total} icon={<Users className="h-5 w-5" />} color="bg-blue-500"
          isActive={filterStatus === "all"} onClick={() => setFilterStatus("all")} />
        <StatsCard label="Active Partners" value={stats.active} icon={<UserCheck className="h-5 w-5" />} color="bg-green-500"
          isActive={filterStatus === "active"} onClick={() => setFilterStatus("active")} />
        <StatsCard label="Pending/Inactive" value={stats.inactive} icon={<UserMinus className="h-5 w-5" />} color="bg-orange-500"
          isActive={filterStatus === "inactive"} onClick={() => setFilterStatus("inactive")} />
      </div>

      {/* Search */}
      <div className="flex items-center gap-4">
        <div className="relative group flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-primary transition-colors" />
          <Input 
            placeholder={`Search ${filterStatus !== 'all' ? filterStatus : ''} dealers by name, email or city...`} 
            className="pl-12 h-12 bg-white border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-primary/20 transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        {filterStatus !== "all" && (
          <Button variant="ghost" onClick={() => setFilterStatus("all")} className="text-xs text-slate-500 hover:text-primary">
            Clear Filter
          </Button>
        )}
      </div>

      {/* Grid */}
      {filteredDealers.length === 0 ? (
        <div className="text-center py-24 border-2 border-dashed border-slate-200 rounded-3xl bg-white space-y-4">
          <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
            <Users className="h-10 w-10 text-slate-300" />
          </div>
          <h3 className="text-xl font-bold text-slate-800">No Dealers Found</h3>
          <p className="text-slate-500 max-w-xs mx-auto">Try adjusting your search or filter to find what you're looking for.</p>
          <Button variant="outline" onClick={() => {setFilterStatus("all"); setSearchQuery("");}} className="rounded-xl">Reset All</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredDealers.map((dlr) => (
            <ModernDealerCard key={dlr._id} dealer={dlr} onEdit={handleOpenEdit} onDelete={handleDelete} onView={handleOpenView} />
          ))}
        </div>
      )}

      {/* Create / Edit / View — ek hi form */}
      <DealerForm
        open={dialogOpen} setOpen={setDialogOpen}
        isEditing={isEditing}
        viewMode={viewMode}
        onEditClick={() => setViewMode(false)}
        walletBalance={walletBalance}
        formData={formData}
        setFormData={setFormData} imagePreview={imagePreview}
        setImageFile={setImageFile} setImagePreview={setImagePreview}
        handleSubmit={handleSubmit} submitting={submitting}
      />
    </div>
  );
};

const StatsCard = ({ label, value, icon, color, isActive, onClick }) => (
  <Card 
    onClick={onClick}
    className={`cursor-pointer transition-all duration-300 border-2 rounded-2xl overflow-hidden hover:shadow-lg ${isActive ? 'border-primary shadow-md ring-2 ring-primary/10 scale-[1.02]' : 'border-transparent shadow-sm hover:border-slate-200'}`}
  >
    <CardContent className="p-6 flex items-center gap-4">
      <div className={`${color} p-3 rounded-xl text-white shadow-inner`}>{icon}</div>
      <div>
        <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">{label}</p>
        <p className="text-3xl font-black text-slate-900">{value}</p>
      </div>
    </CardContent>
  </Card>
);

const ModernDealerCard = ({ dealer, onEdit, onDelete, onView }) => {
  const location = [getLabel(dealer.city), getLabel(dealer.state)].filter(Boolean).join(", ");
  return (
    <Card className="group border-none shadow-sm hover:shadow-xl transition-all duration-300 rounded-3xl overflow-hidden bg-white">
      <CardContent className="p-0">
        <div className={`h-16 w-full ${dealer.isActive ? 'bg-slate-900' : 'bg-slate-400'} p-3 flex justify-end relative transition-colors`}>
          <div className="absolute top-6 left-5">
            <div className="h-16 w-16 rounded-2xl border-4 border-white overflow-hidden shadow-lg bg-white">
              <img src={dealer.profileImage || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
                className="h-full w-full object-cover" alt={dealer.fullName} />
            </div>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0 text-white/70 hover:text-white hover:bg-white/10 rounded-full">
                <MoreVertical className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="rounded-xl p-2 border-slate-100 shadow-xl">
              <DropdownMenuItem onClick={() => onView(dealer)} className="rounded-lg gap-2 cursor-pointer font-medium">
                <Eye className="h-4 w-4 text-slate-500" /> View Profile
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onEdit(dealer)} className="rounded-lg gap-2 cursor-pointer font-medium text-blue-600">
                <Edit2 className="h-4 w-4" /> Edit Details
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDelete(dealer._id)} className="rounded-lg gap-2 cursor-pointer font-medium text-red-600 focus:bg-red-50 focus:text-red-600">
                <Trash2 className="h-4 w-4" /> Remove Dealer
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="pt-8 px-5 pb-5 space-y-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-base text-slate-900 leading-tight truncate">{dealer.fullName}</h3>
              {dealer.isActive && <ShieldCheck className="h-4 w-4 text-blue-500 flex-shrink-0" />}
            </div>
            <p className="text-xs text-slate-500 truncate">{dealer.email}</p>
            {location && (
              <p className="text-xs text-slate-400 truncate mt-0.5 flex items-center gap-1">
                <MapPin className="h-3 w-3 flex-shrink-0" /> {location}
              </p>
            )}
          </div>

          <div className="flex justify-between items-center py-1">
            <Badge className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-tight ${dealer.isActive ? 'bg-green-100 text-green-700 hover:bg-green-100' : 'bg-slate-100 text-slate-600 hover:bg-slate-100'}`}>
              {dealer.isActive ? "ACTIVE" : "INACTIVE"}
            </Badge>
            <p className="text-[10px] font-bold text-slate-300 uppercase">ID: {dealer._id?.slice(-6)}</p>
          </div>

          <div className="flex gap-2 pt-1 border-t border-slate-50 mt-2">
            <Button size="sm" variant="outline" onClick={() => onView(dealer)} className="flex-1 h-9 rounded-xl text-xs gap-1.5 border-slate-200">
              <Eye className="w-3.5 h-3.5" /> View
            </Button>
            <Button size="sm" variant="secondary" onClick={() => onEdit(dealer)} className="flex-1 h-9 rounded-xl text-xs gap-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200">
              <Edit2 className="w-3.5 h-3.5" /> Edit
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Dealers;