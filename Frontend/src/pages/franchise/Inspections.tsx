
// import { useState, useEffect, useMemo, useRef } from "react";
// import { useToast } from "@/hooks/use-toast";
// import { 
//   Loader2, Plus, Users, Shield, Search, Mail, Phone, 
//   MapPin, MoreVertical, Edit2, Trash2, Eye, Calendar, 
//   CheckCircle2, X, UserCheck, Activity 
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
// import { InspectionForm } from "../franchise/pages/InspectionForm";
// import { 
//   getMyinspections, 
//   createFranchiseinspection, 
//   updateFranchiseinspection, 
//   deleteFranchiseinspection 
// } from "@/services/franchiseService";

// const Inspections = () => {
//   const { toast } = useToast();
//   const [inspections, setinspections] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [dialogOpen, setDialogOpen] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);
//   const [currentId, setCurrentId] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");
  
//   // Filtering & View States
//   const [filterStatus, setFilterStatus] = useState("all"); 
//   const [viewDialogOpen, setViewDialogOpen] = useState(false);
//   const [selectedIns, setSelectedIns] = useState(null);

//   const [imagePreview, setImagePreview] = useState(null);
//   const [imageFile, setImageFile] = useState(null);
//   const fileInputRef = useRef(null);
//   const [formData, setFormData] = useState({ fullName: "", email: "", phone: "", pincode: "", password: "" });

//   useEffect(() => { fetchinspections(); }, []);

//   const fetchinspections = async () => {
//     try {
//       setLoading(true);
//       const res = await getMyinspections();
//       setinspections(Array.isArray(res) ? res : res.data || []);
//     } catch (err) { 
//       toast({ title: "Error", description: "Failed to fetch inspections", variant: "destructive" }); 
//     } finally { setLoading(false); }
//   };

//   // Stats for the top boxes
//   const stats = useMemo(() => {
//     return {
//       total: inspections.length,
//       new: inspections.filter(ins => {
//         const diff = new Date().getTime() - new Date(ins.createdAt).getTime();
//         return diff < (7 * 24 * 60 * 60 * 1000); // Joined in last 7 days
//       }).length,
//       active: inspections.length // Assuming all fetched are active, or use status if available
//     };
//   }, [inspections]);

//   // Search & Filter Logic
//   const filteredInspections = inspections.filter(ins => {
//     const matchesSearch = ins.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
//                           ins.email.toLowerCase().includes(searchQuery.toLowerCase());
    
//     if (filterStatus === "new") {
//         const diff = new Date().getTime() - new Date(ins.createdAt).getTime();
//         return matchesSearch && diff < (7 * 24 * 60 * 60 * 1000);
//     }
//     return matchesSearch;
//   });

//   const handleOpenCreate = () => {
//     setFormData({ fullName: "", email: "", phone: "", pincode: "", password: "" });
//     setImagePreview(null); setImageFile(null); setIsEditing(false); setDialogOpen(true);
//   };

//   const handleOpenEdit = (ins) => {
//     setIsEditing(true); setCurrentId(ins._id);
//     setFormData({ fullName: ins.fullName, email: ins.email, phone: ins.phone, pincode: ins.pincode, password: "" });
//     setImagePreview(ins.profileImage); setDialogOpen(true);
//   };

//   const handleOpenView = (ins) => {
//     setSelectedIns(ins);
//     setViewDialogOpen(true);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSubmitting(true);
//     try {
//       const payload = new FormData();
//       Object.keys(formData).forEach(key => { if(formData[key]) payload.append(key, formData[key]); });
//       if (imageFile) payload.append("profileImage", imageFile);

//       if (isEditing) await updateFranchiseinspection(currentId, payload);
//       else await createFranchiseinspection(payload);

//       setDialogOpen(false); fetchinspections();
//       toast({ title: "Success", description: `Technical Expert ${isEditing ? 'updated' : 'added'}` });
//     } catch (err) { 
//       toast({ title: "Error", description: "Action failed", variant: "destructive" }); 
//     } finally { setSubmitting(false); }
//   };

//   const handleDelete = async (id) => {
//     if(!confirm("Are you sure you want to remove this inspector?")) return;
//     try { 
//       await deleteFranchiseinspection(id); 
//       fetchinspections(); 
//       toast({ title: "Deleted", description: "Inspector removed successfully" });
//     } catch (err) { toast({ title: "Error", description: "Delete failed", variant: "destructive" }); }
//   };

//   if (loading) return (
//     <div className="h-[80vh] flex flex-col items-center justify-center gap-4">
//       <Loader2 className="animate-spin text-blue-600 h-10 w-10" />
//       <p className="text-slate-500 font-medium animate-pulse">Loading Technical Team...</p>
//     </div>
//   );

//   return (
//     <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 bg-slate-50/30 min-h-screen">
      
//       {/* Header Section */}
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//         <div>
//           <h1 className="text-3xl font-bold tracking-tight text-slate-900">Technical Inspectors</h1>
//           <p className="text-slate-500 font-medium mt-1">Manage your vehicle inspection experts team.</p>
//         </div>
//         <Button onClick={handleOpenCreate} className="gap-2 h-11 px-6 rounded-xl shadow-lg bg-blue-600 hover:bg-blue-700 transition-all">
//           <Plus className="h-5 w-5" /> Add Inspector
//         </Button>
//       </div>

//       {/* Stats Cards (Filters) */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
//         <StatsCard 
//           label="Total Experts" value={stats.total} 
//           icon={<Users className="h-5 w-5" />} color="bg-indigo-500" 
//           isActive={filterStatus === "all"}
//           onClick={() => setFilterStatus("all")}
//         />
//         <StatsCard 
//           label="Active Now" value={stats.active} 
//           icon={<UserCheck className="h-5 w-5" />} color="bg-emerald-500" 
//           isActive={filterStatus === "active"}
//           onClick={() => setFilterStatus("all")} // Since all are active in this context
//         />
//         <StatsCard 
//           label="Recently Joined" value={stats.new} 
//           icon={<Activity className="h-5 w-5" />} color="bg-amber-500" 
//           isActive={filterStatus === "new"}
//           onClick={() => setFilterStatus("new")}
//         />
//       </div>

//       {/* Search Bar */}
//       <div className="relative group max-w-2xl">
//         <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
//         <Input 
//           placeholder="Search inspectors by name or email..." 
//           className="pl-12 h-12 bg-white border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500/20 transition-all"
//           value={searchQuery}
//           onChange={(e) => setSearchQuery(e.target.value)}
//         />
//       </div>

//       {/* Grid List */}
//       {filteredInspections.length === 0 ? (
//         <div className="text-center py-24 border-2 border-dashed border-slate-200 rounded-[2rem] bg-white space-y-4">
//           <Shield className="h-12 w-12 text-slate-200 mx-auto" />
//           <h3 className="text-xl font-bold text-slate-800">No Inspectors Found</h3>
//           <p className="text-slate-500 max-w-xs mx-auto">Try adjusting your search or add a new team member.</p>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {filteredInspections.map((ins) => (
//             <ModernInspectionCard 
//               key={ins._id} 
//               inspection={ins} 
//               onEdit={handleOpenEdit} 
//               onDelete={handleDelete} 
//               onView={handleOpenView}
//             />
//           ))}
//         </div>
//       )}

//       {/* View Detail Dialog */}
//       <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
//         <DialogContent className="sm:max-w-[480px] p-0 overflow-hidden border-none rounded-[2rem] shadow-2xl">
//           {selectedIns && (
//             <div className="bg-white">
//               <div className="h-32 w-full bg-slate-900 relative">
//                  <Button variant="ghost" size="icon" className="absolute top-4 right-4 text-white/50 hover:text-white rounded-full" onClick={() => setViewDialogOpen(false)}>
//                    <X className="h-5 w-5" />
//                  </Button>
//                  <div className="absolute -bottom-12 left-8">
//                     <div className="h-24 w-24 rounded-3xl border-4 border-white overflow-hidden shadow-xl bg-slate-100">
//                       <img src={selectedIns.profileImage || "https://cdn-icons-png.flaticon.com/512/149/149071.png"} className="h-full w-full object-cover" />
//                     </div>
//                  </div>
//               </div>

//               <div className="px-8 pt-16 pb-8 space-y-6">
//                 <div>
//                   <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
//                     {selectedIns.fullName} <CheckCircle2 className="h-5 w-5 text-blue-500" />
//                   </h2>
//                   <p className="text-slate-500 font-medium">{selectedIns.email}</p>
//                 </div>

//                 <div className="grid grid-cols-1 gap-4 bg-slate-50 p-5 rounded-3xl border border-slate-100">
//                    <DetailRow icon={<Phone />} label="Contact Number" value={selectedIns.phone} />
//                    <DetailRow icon={<MapPin />} label="Pincode / Area" value={selectedIns.pincode} />
//                    <DetailRow icon={<Calendar />} label="Registered On" value={new Date(selectedIns.createdAt).toLocaleDateString()} />
//                 </div>

//                 <div className="flex gap-3">
//                   <Button onClick={() => {setViewDialogOpen(false); handleOpenEdit(selectedIns);}} className="flex-1 rounded-2xl bg-blue-600">
//                     Edit Profile
//                   </Button>
//                   <Button variant="outline" onClick={() => setViewDialogOpen(false)} className="flex-1 rounded-2xl">
//                     Close
//                   </Button>
//                 </div>
//               </div>
//             </div>
//           )}
//         </DialogContent>
//       </Dialog>

//       <InspectionForm 
//         open={dialogOpen} setOpen={setDialogOpen} isEditing={isEditing} formData={formData} 
//         setFormData={setFormData} imagePreview={imagePreview} fileInputRef={fileInputRef}
//         handleImageChange={(e) => {
//             const file = e.target.files[0];
//             if(file) { setImageFile(file); setImagePreview(URL.createObjectURL(file)); }
//         }}
//         handleSubmit={handleSubmit} submitting={submitting}
//       />
//     </div>
//   );
// };

// // --- Helper Components ---

// const StatsCard = ({ label, value, icon, color, isActive, onClick }) => (
//   <Card 
//     onClick={onClick}
//     className={`cursor-pointer transition-all duration-300 border-2 rounded-3xl overflow-hidden hover:shadow-lg ${isActive ? 'border-blue-500 shadow-md ring-4 ring-blue-50' : 'border-transparent shadow-sm'}`}
//   >
//     <CardContent className="p-6 flex items-center gap-5">
//       <div className={`${color} p-4 rounded-2xl text-white shadow-lg`}>
//         {icon}
//       </div>
//       <div>
//         <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{label}</p>
//         <p className="text-3xl font-black text-slate-900">{value}</p>
//       </div>
//     </CardContent>
//   </Card>
// );

// const ModernInspectionCard = ({ inspection, onEdit, onDelete, onView }) => (
//   <Card className="group border-none shadow-sm hover:shadow-xl transition-all duration-300 rounded-[2rem] overflow-hidden bg-white">
//     <CardContent className="p-0">
//       <div className="h-20 w-full bg-slate-100 p-4 flex justify-end relative">
//         <div className="absolute top-6 left-6">
//            <div className="h-16 w-16 rounded-2xl border-4 border-white overflow-hidden shadow-lg bg-white">
//               <img src={inspection.profileImage || "https://cdn-icons-png.flaticon.com/512/149/149071.png"} className="h-full w-full object-cover" />
//            </div>
//         </div>
        
//         <DropdownMenu>
//           <DropdownMenuTrigger asChild>
//             <Button variant="ghost" className="h-8 w-8 p-0 text-slate-400 hover:text-slate-900 rounded-full">
//               <MoreVertical className="h-5 w-5" />
//             </Button>
//           </DropdownMenuTrigger>
//           <DropdownMenuContent align="end" className="rounded-2xl p-2 shadow-xl border-slate-100">
//             <DropdownMenuItem onClick={() => onView(inspection)} className="rounded-xl gap-2 cursor-pointer font-medium"><Eye className="h-4 w-4 text-slate-500" /> View Profile</DropdownMenuItem>
//             <DropdownMenuItem onClick={() => onEdit(inspection)} className="rounded-xl gap-2 cursor-pointer font-medium text-blue-600"><Edit2 className="h-4 w-4" /> Edit Details</DropdownMenuItem>
//             <DropdownMenuItem onClick={() => onDelete(inspection._id)} className="rounded-xl gap-2 cursor-pointer font-medium text-red-600 focus:bg-red-50 focus:text-red-600"><Trash2 className="h-4 w-4" /> Delete</DropdownMenuItem>
//           </DropdownMenuContent>
//         </DropdownMenu>
//       </div>

//       <div className="pt-10 px-6 pb-6 space-y-4">
//         <div>
//           <h3 className="font-bold text-lg text-slate-900 truncate">{inspection.fullName}</h3>
//           <p className="text-xs text-slate-500 truncate">{inspection.email}</p>
//         </div>

//         <div className="flex flex-col gap-2 py-2 border-y border-slate-50">
//            <div className="flex items-center gap-2 text-xs font-medium text-slate-600"><Phone className="h-3.5 w-3.5 text-slate-400" /> {inspection.phone}</div>
//            <div className="flex items-center gap-2 text-xs font-medium text-slate-600"><MapPin className="h-3.5 w-3.5 text-slate-400" /> {inspection.pincode}</div>
//         </div>

//         <div className="flex gap-2 pt-2">
//             <Button size="sm" variant="outline" onClick={() => onView(inspection)} className="flex-1 rounded-xl text-xs gap-1.5 border-slate-200 hover:bg-slate-50">
//                 <Eye className="w-3.5 h-3.5" /> View
//             </Button>
//             <Button size="sm" onClick={() => onEdit(inspection)} className="flex-1 rounded-xl text-xs gap-1.5 bg-slate-900 text-white hover:bg-black">
//                 <Edit2 className="w-3.5 h-3.5" /> Edit
//             </Button>
//         </div>
//       </div>
//     </CardContent>
//   </Card>
// );

// const DetailRow = ({ icon, label, value }) => (
//   <div className="flex items-center gap-4">
//     <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center shadow-sm text-slate-400 border border-slate-100">
//       {Object.assign({}, icon, { props: { className: "h-5 w-5" } })}
//     </div>
//     <div>
//       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{label}</p>
//       <p className="text-sm font-bold text-slate-700">{value || "N/A"}</p>
//     </div>
//   </div>
// );

// export default Inspections;


import { useState, useEffect, useMemo, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  Loader2, Plus, Users, Shield, Search, Phone,
  MapPin, MoreVertical, Edit2, Trash2, Eye, UserCheck, Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { InspectionForm } from "../franchise/pages/InspectionForm";
import {
  getMyinspections,
  createFranchiseinspection,
  updateFranchiseinspection,
  deleteFranchiseinspection
} from "@/services/franchiseService";

const EMPTY_FORM = {
  fullName: "", email: "", phone: "", pincode: "", password: "",
  address: "", state: "", city: "",
};

const idOf = (v) => (v && typeof v === "object" ? v._id : v) || "";

const Inspections = () => {
  const { toast } = useToast();
  const [inspections, setinspections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [mode, setMode] = useState("create"); // create | view | edit
  const [currentId, setCurrentId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
const [selectedIns, setSelectedIns] = useState(null);
  useEffect(() => { fetchinspections(); }, []);

  const fetchinspections = async () => {
    try {
      setLoading(true);
      const res = await getMyinspections();
      setinspections(Array.isArray(res) ? res : res.data || []);
    } catch (err) {
      toast({ title: "Error", description: "Failed to fetch inspections", variant: "destructive" });
    } finally { setLoading(false); }
  };

  const stats = useMemo(() => ({
    total: inspections.length,
    new: inspections.filter(ins => {
      const diff = new Date().getTime() - new Date(ins.createdAt).getTime();
      return diff < (7 * 24 * 60 * 60 * 1000);
    }).length,
    active: inspections.length,
  }), [inspections]);

  const filteredInspections = inspections.filter(ins => {
    const matchesSearch =
      ins.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ins.email.toLowerCase().includes(searchQuery.toLowerCase());
    if (filterStatus === "new") {
      const diff = new Date().getTime() - new Date(ins.createdAt).getTime();
      return matchesSearch && diff < (7 * 24 * 60 * 60 * 1000);
    }
    return matchesSearch;
  });

  const fillForm = (ins) => {
    setCurrentId(ins._id);
    setSelectedIns(ins);
    setFormData({
      fullName: ins.fullName || "",
      email: ins.email || "",
      phone: ins.phone || "",
      pincode: ins.pincode || "",
      password: "",
      address: ins.address || "",
      state: idOf(ins.state),
      city: idOf(ins.city),
    });
    setImagePreview(ins.profileImage || null);
    setImageFile(null);
  };

  const handleOpenCreate = () => {
    setFormData(EMPTY_FORM);
    
setSelectedIns(null);
    setImagePreview(null); setImageFile(null);
    setMode("create"); setDialogOpen(true);
  };

  const handleOpenEdit = (ins) => { fillForm(ins); setMode("edit"); setDialogOpen(true); };
  const handleOpenView = (ins) => { fillForm(ins); setMode("view"); setDialogOpen(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = new FormData();
      Object.keys(formData).forEach(key => { if (formData[key]) payload.append(key, formData[key]); });
      if (imageFile) payload.append("profileImage", imageFile);

      if (mode === "edit") await updateFranchiseinspection(currentId, payload);
      else await createFranchiseinspection(payload);

      setDialogOpen(false); fetchinspections();
      toast({ title: "Success", description: `Technical Expert ${mode === "edit" ? "updated" : "added"}` });
    } catch (err) {
      toast({
        title: "Error",
        description: err?.response?.data?.message || "Action failed",
        variant: "destructive",
      });
    } finally { setSubmitting(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to remove this inspector?")) return;
    try {
      await deleteFranchiseinspection(id);
      fetchinspections();
      toast({ title: "Deleted", description: "Inspector removed successfully" });
    } catch (err) { toast({ title: "Error", description: "Delete failed", variant: "destructive" }); }
  };

  if (loading) return (
    <div className="h-[80vh] flex flex-col items-center justify-center gap-4">
      <Loader2 className="animate-spin text-blue-600 h-10 w-10" />
      <p className="text-slate-500 font-medium animate-pulse">Loading Technical Team...</p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 bg-slate-50/30 min-h-screen">

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Technical Inspectors</h1>
          <p className="text-slate-500 font-medium mt-1">Manage your vehicle inspection experts team.</p>
        </div>
        <Button onClick={handleOpenCreate} className="gap-2 h-11 px-6 rounded-xl shadow-lg bg-blue-600 hover:bg-blue-700 transition-all">
          <Plus className="h-5 w-5" /> Add Inspector
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <StatsCard
          label="Total Experts" value={stats.total}
          icon={<Users className="h-5 w-5" />} color="bg-indigo-500"
          isActive={filterStatus === "all"} onClick={() => setFilterStatus("all")}
        />
        <StatsCard
          label="Active Now" value={stats.active}
          icon={<UserCheck className="h-5 w-5" />} color="bg-emerald-500"
          isActive={filterStatus === "active"} onClick={() => setFilterStatus("all")}
        />
        <StatsCard
          label="Recently Joined" value={stats.new}
          icon={<Activity className="h-5 w-5" />} color="bg-amber-500"
          isActive={filterStatus === "new"} onClick={() => setFilterStatus("new")}
        />
      </div>

      <div className="relative group max-w-2xl">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
        <Input
          placeholder="Search inspectors by name or email..."
          className="pl-12 h-12 bg-white border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500/20 transition-all"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {filteredInspections.length === 0 ? (
        <div className="text-center py-24 border-2 border-dashed border-slate-200 rounded-[2rem] bg-white space-y-4">
          <Shield className="h-12 w-12 text-slate-200 mx-auto" />
          <h3 className="text-xl font-bold text-slate-800">No Inspectors Found</h3>
          <p className="text-slate-500 max-w-xs mx-auto">Try adjusting your search or add a new team member.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInspections.map((ins) => (
            <ModernInspectionCard
              key={ins._id}
              inspection={ins}
              onEdit={handleOpenEdit}
              onDelete={handleDelete}
              onView={handleOpenView}
            />
          ))}
        </div>
      )}

      <InspectionForm
        open={dialogOpen} setOpen={setDialogOpen}
        mode={mode} setMode={setMode}
        meta={selectedIns}
        formData={formData} setFormData={setFormData}
        imagePreview={imagePreview} fileInputRef={fileInputRef}
        handleImageChange={(e) => {
          const file = e.target.files[0];
          if (file) { setImageFile(file); setImagePreview(URL.createObjectURL(file)); }
        }}
        handleSubmit={handleSubmit} submitting={submitting}
      />
    </div>
  );
};

// --- Helper Components ---

const StatsCard = ({ label, value, icon, color, isActive, onClick }) => (
  <Card
    onClick={onClick}
    className={`cursor-pointer transition-all duration-300 border-2 rounded-3xl overflow-hidden hover:shadow-lg ${isActive ? "border-blue-500 shadow-md ring-4 ring-blue-50" : "border-transparent shadow-sm"}`}
  >
    <CardContent className="p-6 flex items-center gap-5">
      <div className={`${color} p-4 rounded-2xl text-white shadow-lg`}>{icon}</div>
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{label}</p>
        <p className="text-3xl font-black text-slate-900">{value}</p>
      </div>
    </CardContent>
  </Card>
);

const ModernInspectionCard = ({ inspection, onEdit, onDelete, onView }) => (
  <Card className="group border-none shadow-sm hover:shadow-xl transition-all duration-300 rounded-[2rem] overflow-hidden bg-white">
    <CardContent className="p-0">
      <div className="h-20 w-full bg-slate-100 p-4 flex justify-end relative">
        <div className="absolute top-6 left-6">
          <div className="h-16 w-16 rounded-2xl border-4 border-white overflow-hidden shadow-lg bg-white">
            <img src={inspection.profileImage || "https://cdn-icons-png.flaticon.com/512/149/149071.png"} className="h-full w-full object-cover" />
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0 text-slate-400 hover:text-slate-900 rounded-full">
              <MoreVertical className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="rounded-2xl p-2 shadow-xl border-slate-100">
            <DropdownMenuItem onClick={() => onView(inspection)} className="rounded-xl gap-2 cursor-pointer font-medium"><Eye className="h-4 w-4 text-slate-500" /> View Profile</DropdownMenuItem>
            <DropdownMenuItem onClick={() => onEdit(inspection)} className="rounded-xl gap-2 cursor-pointer font-medium text-blue-600"><Edit2 className="h-4 w-4" /> Edit Details</DropdownMenuItem>
            <DropdownMenuItem onClick={() => onDelete(inspection._id)} className="rounded-xl gap-2 cursor-pointer font-medium text-red-600 focus:bg-red-50 focus:text-red-600"><Trash2 className="h-4 w-4" /> Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="pt-10 px-6 pb-6 space-y-4">
        <div>
          <h3 className="font-bold text-lg text-slate-900 truncate">{inspection.fullName}</h3>
          <p className="text-xs text-slate-500 truncate">{inspection.email}</p>
        </div>

        <div className="flex flex-col gap-2 py-2 border-y border-slate-50">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-600"><Phone className="h-3.5 w-3.5 text-slate-400" /> {inspection.phone}</div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-600"><MapPin className="h-3.5 w-3.5 text-slate-400" /> {inspection.pincode}</div>
        </div>

        <div className="flex gap-2 pt-2">
          <Button size="sm" variant="outline" onClick={() => onView(inspection)} className="flex-1 rounded-xl text-xs gap-1.5 border-slate-200 hover:bg-slate-50">
            <Eye className="w-3.5 h-3.5" /> View
          </Button>
          <Button size="sm" onClick={() => onEdit(inspection)} className="flex-1 rounded-xl text-xs gap-1.5 bg-slate-900 text-white hover:bg-black">
            <Edit2 className="w-3.5 h-3.5" /> Edit
          </Button>
        </div>
      </div>
    </CardContent>
  </Card>
);

export default Inspections;