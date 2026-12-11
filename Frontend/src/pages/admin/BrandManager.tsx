// import React, { useState, useEffect } from "react";
// import {
//   Loader2, Plus, Pencil, Trash2, Search, LayoutGrid
// } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
 
 
 
// // Service Imports (Standardize this path based on your project)
// import {
//   getAllBrands, deleteBrand
// } from "../../services/adminService";
 
// // Sub-Components
// import { BrandCard } from "./pages/BrandCard";
// import { BrandDialog } from "./pages/BrandDialog";
// import { ModelDialog } from "./pages/ModelDialog";
// interface Brand {
//   _id: string;
//   name: string;
//   image: string;
// }
 
// const BrandManager = () => {
//   const { toast } = useToast();
//   const [brands, setBrands] = useState<Brand[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [brandDialogOpen, setBrandDialogOpen] = useState(false);
//   const [modelDialogOpen, setModelDialogOpen] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);
//   const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
 
//   useEffect(() => { fetchBrands(); }, []);
 
//   const fetchBrands = async () => {
//     try {
//       setLoading(true);
//       const res = await getAllBrands();
//       setBrands(res.data || []);
//     } catch (err) {
//       toast({ title: "Error", description: "Failed to fetch brands", variant: "destructive" });
//     } finally { setLoading(false); }
//   };
 
//   const handleOpenCreate = () => {
//     setIsEditing(false);
//     setSelectedBrand(null);
//     setBrandDialogOpen(true);
//   };
 
//   const handleOpenEdit = (brand: Brand) => {
//     setIsEditing(true);
//     setSelectedBrand(brand);
//     setBrandDialogOpen(true);
//   };
 
//   const handleDeleteBrand = async (id: string) => {
//     if(!confirm("Are you sure? All models under this brand will be deleted!")) return;
//     try {
//       await deleteBrand(id);
//       fetchBrands();
//       toast({ title: "Deleted", description: "Brand removed successfully" });
//     } catch (err) {
//       toast({ title: "Error", description: "Delete failed", variant: "destructive" });
//     }
//   };
 
//   const handleOpenModels = (brand: Brand) => {
//     setSelectedBrand(brand);
//     setModelDialogOpen(true);
//   };
 
//   const filteredBrands = brands.filter(b =>
//     b.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );
 
//   if (loading) return (
//     <div className="h-[80vh] flex flex-col items-center justify-center gap-4">
//       <Loader2 className="h-10 w-10 animate-spin text-primary" />
//       <p className="text-muted-foreground animate-pulse">Loading Brands...</p>
//     </div>
//   );
 
//   return (
//     <div className="max-w-7xl mx-auto px-4 py-8">
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
//         <div>
//            <h1 className="text-3xl font-bold text-foreground">Vehicle Inventory</h1>
//           <p className="text-muted-foreground mt-1">Manage manufacturers and their car lineups.</p>
//         </div>
//         <div className="flex items-center gap-3 w-full md:w-auto">
//           <div className="relative flex-1 md:w-64">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//             <Input
//               placeholder="Search brands..."
//               className="pl-9 bg-white shadow-sm"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//           <Button onClick={handleOpenCreate} className="gap-2 shadow-lg bg-primary hover:shadow-primary/25">
//             <Plus className="h-5 w-5" /> Add Brand
//           </Button>
//         </div>
//       </div>
 
//       {filteredBrands.length === 0 ? (
//         <div className="text-center py-32 border-2 border-dashed rounded-3xl bg-slate-50/50">
//           <LayoutGrid className="mx-auto h-16 w-16 text-slate-300 mb-4" />
//           <h3 className="text-xl font-semibold text-slate-600">No Brands Found</h3>
//           <Button variant="outline" onClick={handleOpenCreate} className="mt-6">Create Brand</Button>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//           {filteredBrands.map((brand) => (
//             <BrandCard
//               key={brand._id}
//               brand={brand}
//               onEdit={handleOpenEdit}
//               onDelete={handleDeleteBrand}
//               onManageModels={handleOpenModels}
//             />
//           ))}
//         </div>
//       )}
 
//       <BrandDialog
//         open={brandDialogOpen}
//         setOpen={setBrandDialogOpen}
//         isEditing={isEditing}
//         brandData={selectedBrand}
//         onSuccess={fetchBrands}
//       />
 
//       {selectedBrand && (
//         <ModelDialog
//           open={modelDialogOpen}
//           setOpen={setModelDialogOpen}
//           brand={selectedBrand}
//         />
//       )}
//     </div>
//   );
// };
 
// export default BrandManager;



// import React, { useState, useEffect, useMemo } from "react";
// import {
//   Loader2, Plus, Search, LayoutGrid, Car, ShieldCheck, 
//   RefreshCcw, Sparkles, Box, SearchCode, ChevronRight, HardDrive
// } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { motion, AnimatePresence } from "framer-motion";

// // Service Imports
// import { getAllBrands, deleteBrand } from "../../services/adminService";

// // Sub-Components
// import { BrandCard } from "./pages/BrandCard";
// import { BrandDialog } from "./pages/BrandDialog";
// import { ModelDialog } from "./pages/ModelDialog";

// interface Brand {
//   _id: string;
//   name: string;
//   image: string;
// }

// const BrandManager = () => {
//   const { toast } = useToast();
//   const [brands, setBrands] = useState<Brand[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [brandDialogOpen, setBrandDialogOpen] = useState(false);
//   const [modelDialogOpen, setModelDialogOpen] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);
//   const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);

//   useEffect(() => { fetchBrands(); }, []);

//   const fetchBrands = async () => {
//     try {
//       setLoading(true);
//       const res = await getAllBrands();
//       setBrands(res.data || []);
//     } catch (err) {
//       toast({ title: "Sync Failed", description: "Could not fetch manufacturer data.", variant: "destructive" });
//     } finally { setLoading(false); }
//   };

//   const handleOpenCreate = () => {
//     setIsEditing(false);
//     setSelectedBrand(null);
//     setBrandDialogOpen(true);
//   };

//   const handleOpenEdit = (brand: Brand) => {
//     setIsEditing(true);
//     setSelectedBrand(brand);
//     setBrandDialogOpen(true);
//   };

//   const handleDeleteBrand = async (id: string) => {
//     if(!confirm("Are you sure? All models under this brand will be deleted!")) return;
//     try {
//       await deleteBrand(id);
//       fetchBrands();
//       toast({ title: "Brand Removed", description: "Deleted successfully." });
//     } catch (err) {
//       toast({ title: "Error", variant: "destructive" });
//     }
//   };

//   const handleOpenModels = (brand: Brand) => {
//     setSelectedBrand(brand);
//     setModelDialogOpen(true);
//   };

//   const filteredBrands = useMemo(() => {
//     return brands.filter(b => b.name.toLowerCase().includes(searchTerm.toLowerCase()));
//   }, [brands, searchTerm]);

//   return (
//     <div className="min-h-screen bg-[#f8fafc] pb-20">
      
//       {/* Top Professional Header */}
//       <div className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
//         <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//           <div className="flex items-center gap-3">
//              <div className="bg-primary/10 p-2.5 rounded-xl">
//                 <Car className="h-6 w-6 text-primary" />
//              </div>
//              <div>
//                 <h1 className="text-xl font-bold text-slate-900 tracking-tight">Manufacturer Hub</h1>
//                 <p className="text-xs text-slate-500 font-medium">Manage your vehicle lineup and brand assets</p>
//              </div>
//           </div>

//           <div className="flex items-center gap-3 w-full md:w-auto">
//             <Button 
//                 variant="outline" 
//                 size="icon" 
//                 onClick={fetchBrands} 
//                 className="rounded-lg border-slate-200 bg-white hover:bg-slate-50 transition-all"
//             >
//                 <RefreshCcw className={`h-4 w-4 text-slate-600 ${loading ? 'animate-spin' : ''}`} />
//             </Button>
//             <Button 
//                 onClick={handleOpenCreate} 
//                 className="bg-primary hover:bg-primary/90 text-white font-semibold px-5 rounded-lg shadow-sm flex items-center gap-2"
//             >
//                 <Plus className="h-4 w-4" /> New Brand
//             </Button>
//           </div>
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto px-6 mt-10 space-y-8">
        
//         {/* Quick Insights (Bento Look) */}
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
//             {[
//                 { label: 'Total Brands', value: brands.length, icon: Box, color: 'text-blue-600', bg: 'bg-blue-50' },
//                 { label: 'Live Models', value: 'Active', icon: HardDrive, color: 'text-emerald-600', bg: 'bg-emerald-50' },
//                 { label: 'System Status', value: 'Healthy', icon: ShieldCheck, color: 'text-amber-600', bg: 'bg-amber-50' },
//             ].map((stat, i) => (
//                 <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
//                     <div>
//                         <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">{stat.label}</p>
//                         <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
//                     </div>
//                     <div className={`p-3 rounded-xl ${stat.bg}`}>
//                         <stat.icon className={`h-5 w-5 ${stat.color}`} />
//                     </div>
//                 </div>
//             ))}
//         </div>

//         {/* Filter Toolbar */}
//         <div className="flex items-center gap-4 bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
//             <div className="relative flex-1 group">
//                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
//                 <Input
//                     placeholder="Search manufacturers by name..."
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     className="h-11 pl-11 border-none bg-slate-50/50 focus-visible:ring-0 text-slate-700 placeholder:text-slate-400"
//                 />
//             </div>
//             <div className="hidden md:flex items-center gap-2 pr-4 border-l border-slate-100 pl-4">
//                 <SearchCode className="h-4 w-4 text-slate-300" />
//                 <span className="text-[10px] font-bold uppercase text-slate-400 tracking-widest">Filter Engine</span>
//             </div>
//         </div>

//         {/* Brand Grid Section */}
//         {loading ? (
//           <div className="h-[40vh] flex flex-col justify-center items-center gap-4">
//              <div className="relative flex items-center justify-center">
//                 <Loader2 className="h-12 w-12 animate-spin text-primary/20" />
//                 <Loader2 className="h-12 w-12 animate-spin text-primary absolute border-t-transparent rounded-full" />
//              </div>
//              <p className="text-slate-500 font-bold tracking-widest uppercase text-[10px]">Updating Showroom...</p>
//           </div>
//         ) : filteredBrands.length === 0 ? (
//           <div className="text-center py-24 bg-white rounded-3xl border border-slate-200 shadow-sm">
//             <div className="bg-slate-50 p-6 rounded-full w-fit mx-auto mb-6">
//               <LayoutGrid className="h-10 w-10 text-slate-300" />
//             </div>
//             <h3 className="text-xl font-bold text-slate-800">No Manufacturers Found</h3>
//             <p className="text-slate-500 mt-1 max-w-xs mx-auto">Try adjusting your search or add a new brand to your inventory.</p>
//             <Button variant="outline" onClick={handleOpenCreate} className="mt-6 border-slate-200 rounded-lg">Add First Brand</Button>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//             <AnimatePresence mode="popLayout">
//                 {filteredBrands.map((brand, index) => (
//                     <motion.div
//                         key={brand._id}
//                         layout
//                         initial={{ opacity: 0, y: 10 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0, scale: 0.95 }}
//                         transition={{ delay: index * 0.03 }}
//                     >
//                         <BrandCard
//                             brand={brand}
//                             onEdit={handleOpenEdit}
//                             onDelete={handleDeleteBrand}
//                             onManageModels={handleOpenModels}
//                         />
//                     </motion.div>
//                 ))}
//             </AnimatePresence>
//           </div>
//         )}
//       </div>

//       {/* Side Components */}
//       <BrandDialog
//         open={brandDialogOpen}
//         setOpen={setBrandDialogOpen}
//         isEditing={isEditing}
//         brandData={selectedBrand}
//         onSuccess={fetchBrands}
//       />

//       {selectedBrand && (
//         <ModelDialog
//           open={modelDialogOpen}
//           setOpen={setModelDialogOpen}
//           brand={selectedBrand}
//         />
//       )}
//     </div>
//   );
// };

// export default BrandManager;




import React, { useState, useEffect, useMemo } from "react";
import {
  Loader2, Plus, Search, LayoutGrid, Car, ShieldCheck,
  RefreshCcw, Sparkles, Box, SearchCode, ChevronRight, HardDrive
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";
 
// Service Imports
import { getAllBrands, deleteBrand,updateBrandStatus  } from "../../services/adminService";
 
// Sub-Components
import { BrandCard } from "./pages/BrandCard";
import { BrandDialog } from "./pages/BrandDialog";
import { ModelDialog } from "./pages/ModelDialog";
 
interface Brand {
  _id: string;
  name: string;
  image: string;
   isTopBrand: boolean;
}
 
const BrandManager = () => {
  const { toast } = useToast();
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [brandDialogOpen, setBrandDialogOpen] = useState(false);
  const [modelDialogOpen, setModelDialogOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
 
  useEffect(() => { fetchBrands(); }, []);
 
  const fetchBrands = async () => {
    try {
      setLoading(true);
      const res = await getAllBrands();
      setBrands(res.data || []);
    } catch (err) {
      toast({ title: "Sync Failed", description: "Could not fetch manufacturer data.", variant: "destructive" });
    } finally { setLoading(false); }
  };
 
  const handleOpenCreate = () => {
    setIsEditing(false);
    setSelectedBrand(null);
    setBrandDialogOpen(true);
  };
 
  const handleOpenEdit = (brand: Brand) => {
    setIsEditing(true);
    setSelectedBrand(brand);
    setBrandDialogOpen(true);
  };
 
  const handleDeleteBrand = async (id: string) => {
    if(!confirm("Are you sure? All models under this brand will be deleted!")) return;
    try {
      await deleteBrand(id);
      fetchBrands();
      toast({ title: "Brand Removed", description: "Deleted successfully." });
    } catch (err) {
      toast({ title: "Error", variant: "destructive" });
    }
  };
 
  const handleOpenModels = (brand: Brand) => {
    setSelectedBrand(brand);
    setModelDialogOpen(true);
  };
 
  const filteredBrands = useMemo(() => {
    return brands.filter(b => b.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [brands, searchTerm]);
 

  const handleToggleTopStatus = async (id: string, currentStatus: boolean) => {
    try {
      await updateBrandStatus(id, !currentStatus);
      fetchBrands(); // Data refresh karo
      toast({ 
        title: "Status Updated", 
        description: `Brand is now ${!currentStatus ? 'Featured' : 'Regular'}` 
      });
    } catch (err) {
      toast({ title: "Update Failed", variant: "destructive" });
    }
  };
  return (
    <div className="min-h-screen bg-[#f8fafc] pb-20">
     
      {/* Top Professional Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-3">
             <div className="bg-primary/10 p-2.5 rounded-xl">
                <Car className="h-6 w-6 text-primary" />
             </div>
             <div>
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">Manufacturer Hub</h1>
                <p className="text-xs text-slate-500 font-medium">Manage your vehicle lineup and brand assets</p>
             </div>
          </div>
 
          <div className="flex items-center gap-3 w-full md:w-auto">
            <Button
                variant="outline"
                size="icon"
                onClick={fetchBrands}
                className="rounded-lg border-slate-200 bg-white hover:bg-slate-50 transition-all"
            >
                <RefreshCcw className={`h-4 w-4 text-slate-600 ${loading ? 'animate-spin' : ''}`} />
            </Button>
            <Button
                onClick={handleOpenCreate}
                className="bg-primary hover:bg-primary/90 text-white font-semibold px-5 rounded-lg shadow-sm flex items-center gap-2"
            >
                <Plus className="h-4 w-4" /> New Brand
            </Button>
          </div>
        </div>
      </div>
 
      <div className="max-w-7xl mx-auto px-6 mt-10 space-y-8">
       
        {/* Quick Insights (Bento Look) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
                { label: 'Total Brands', value: brands.length, icon: Box, color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: 'Live Models', value: 'Active', icon: HardDrive, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                { label: 'System Status', value: 'Healthy', icon: ShieldCheck, color: 'text-amber-600', bg: 'bg-amber-50' },
            ].map((stat, i) => (
                <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-xl ${stat.bg}`}>
                        <stat.icon className={`h-5 w-5 ${stat.color}`} />
                    </div>
                </div>
            ))}
        </div>
 
        {/* Filter Toolbar */}
        <div className="flex items-center gap-4 bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
            <div className="relative flex-1 group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                <Input
                    placeholder="Search manufacturers by name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="h-11 pl-11 border-none bg-slate-50/50 focus-visible:ring-0 text-slate-700 placeholder:text-slate-400"
                />
            </div>
            <div className="hidden md:flex items-center gap-2 pr-4 border-l border-slate-100 pl-4">
                <SearchCode className="h-4 w-4 text-slate-300" />
                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-widest">Filter Engine</span>
            </div>
        </div>
 
        {/* Brand Grid Section */}
        {loading ? (
          <div className="h-[40vh] flex flex-col justify-center items-center gap-4">
             <div className="relative flex items-center justify-center">
                <Loader2 className="h-12 w-12 animate-spin text-primary/20" />
                <Loader2 className="h-12 w-12 animate-spin text-primary absolute border-t-transparent rounded-full" />
             </div>
             <p className="text-slate-500 font-bold tracking-widest uppercase text-[10px]">Updating Showroom...</p>
          </div>
        ) : filteredBrands.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-3xl border border-slate-200 shadow-sm">
            <div className="bg-slate-50 p-6 rounded-full w-fit mx-auto mb-6">
              <LayoutGrid className="h-10 w-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-800">No Manufacturers Found</h3>
            <p className="text-slate-500 mt-1 max-w-xs mx-auto">Try adjusting your search or add a new brand to your inventory.</p>
            <Button variant="outline" onClick={handleOpenCreate} className="mt-6 border-slate-200 rounded-lg">Add First Brand</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
                {filteredBrands.map((brand, index) => (
                    <motion.div
                        key={brand._id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ delay: index * 0.03 }}
                    >
                        <BrandCard
                            brand={brand}
                            onEdit={handleOpenEdit}
                            onDelete={handleDeleteBrand}
                            onManageModels={handleOpenModels}
                            onToggleTop={handleToggleTopStatus} // <--- Ye line add karein
                        />
                    </motion.div>
                ))}
            </AnimatePresence>
          </div>
        )}
      </div>
 
      {/* Side Components */}
      <BrandDialog
        open={brandDialogOpen}
        setOpen={setBrandDialogOpen}
        isEditing={isEditing}
        brandData={selectedBrand}
        onSuccess={fetchBrands}
      />
 
      {selectedBrand && (
        <ModelDialog
          open={modelDialogOpen}
          setOpen={setModelDialogOpen}
          brand={selectedBrand}
        />
      )}
    </div>
  );
};
 
export default BrandManager;
