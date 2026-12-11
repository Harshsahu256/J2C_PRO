// import React, { useEffect, useState } from "react";
// import { Loader2, Plus, Search, Image as ImageIcon, RefreshCcw } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { useToast } from "@/hooks/use-toast";
// import { getAllBanners, deleteBanner } from "@/services/adminService";
// import { BannerCard } from "./pages/BannerCard";
// import { BannerDialog } from "./pages/BannerDialog";
// import { Banner } from "@/types/banner.types";
 
// const BannerManager: React.FC = () => {
//   const { toast } = useToast();
//   const [banners, setBanners] = useState<Banner[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [search, setSearch] = useState<string>("");
//   const [dialogOpen, setDialogOpen] = useState<boolean>(false);
//   const [selected, setSelected] = useState<Banner | null>(null);
//   const [isEditing, setIsEditing] = useState<boolean>(false);
 
//   const fetchBanners = async () => {
//     try {
//       setLoading(true);
//       const res = await getAllBanners();
//       setBanners(res.data || []);
//     } catch {
//       toast({ title: "Error", description: "Failed to load banners", variant: "destructive" });
//     } finally {
//       setLoading(false);
//     }
//   };
 
//   useEffect(() => { fetchBanners(); }, []);
 
//   const handleCreate = () => {
//     setSelected(null);
//     setIsEditing(false);
//     setDialogOpen(true);
//   };
 
//   const handleEdit = (banner: Banner) => {
//     setSelected(banner);
//     setIsEditing(true);
//     setDialogOpen(true);
//   };
 
//   const handleDelete = async (id: string) => {
//     if (!confirm("Are you sure you want to delete this banner?")) return;
//     try {
//       await deleteBanner(id);
//       fetchBanners();
//       toast({ title: "Deleted successfully", description: "Banner has been removed." });
//     } catch {
//       toast({ title: "Delete failed", variant: "destructive" });
//     }
//   };
 
//   const filtered = banners.filter((b) =>
//     (b.title || "").toLowerCase().includes(search.toLowerCase())
//   );
 
//   return (
//     <div className="p-6 lg:p-10 max-w-7xl mx-auto min-h-screen">
//       {/* Header Section */}
//       <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
//         <div>
//           <h1 className="text-3xl font-bold tracking-tight">Banners</h1>
//           <p className="text-muted-foreground">Manage your website's promotional banners here.</p>
//         </div>
       
//         <div className="flex items-center gap-3">
//             <Button variant="outline" size="icon" onClick={fetchBanners} disabled={loading}>
//                 <RefreshCcw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
//             </Button>
//             <Button onClick={handleCreate} className="shadow-lg hover:shadow-xl transition-all">
//                 <Plus className="mr-2 h-4 w-4" /> Add New Banner
//             </Button>
//         </div>
//       </div>
 
//       {/* Filter & Search */}
//       <div className="relative mb-6">
//         <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//         <Input
//           placeholder="Search by title..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="pl-10 max-w-md bg-white dark:bg-slate-950"
//         />
//       </div>
 
//       {loading ? (
//         <div className="h-[50vh] flex flex-col justify-center items-center gap-4">
//           <Loader2 className="animate-spin h-12 w-12 text-primary" />
//           <p className="text-muted-foreground animate-pulse">Loading banners...</p>
//         </div>
//       ) : filtered.length === 0 ? (
//         <div className="text-center py-24 border-2 border-dashed rounded-3xl bg-slate-50/50">
//           <div className="bg-white p-4 rounded-full w-fit mx-auto shadow-sm mb-4">
//             <ImageIcon className="h-10 w-10 text-slate-300" />
//           </div>
//           <h3 className="text-lg font-medium">No banners found</h3>
//           <p className="text-muted-foreground">Try adjusting your search or add a new banner.</p>
//         </div>
//       ) : (
//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           {filtered.map((b) => (
//             <BannerCard key={b._id} banner={b} onEdit={handleEdit} onDelete={handleDelete} />
//           ))}
//         </div>
//       )}
 
//       <BannerDialog
//         open={dialogOpen}
//         setOpen={setDialogOpen}
//         isEditing={isEditing}
//         data={selected}
//         onSuccess={fetchBanners}
//       />
//     </div>
//   );
// };
 
// export default BannerManager;



import React, { useEffect, useState, useMemo } from "react";
import { Loader2, Plus, Search, Image as ImageIcon, RefreshCcw, LayoutGrid, Filter, ArrowUpDown, CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { getAllBanners, deleteBanner } from "@/services/adminService";
import { BannerCard } from "./pages/BannerCard";
import { BannerDialog } from "./pages/BannerDialog";
import { Banner } from "@/types/banner.types";
import { motion, AnimatePresence } from "framer-motion";

const BannerManager: React.FC = () => {
  const { toast } = useToast();
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  
  // Filters State
  const [search, setSearch] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("newest");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const [dialogOpen, setDialogOpen] = useState<boolean>(false);
  const [selected, setSelected] = useState<Banner | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);

  const fetchBanners = async () => {
    try {
      setLoading(true);
      const res = await getAllBanners();
      setBanners(res.data || []);
    } catch {
      toast({ title: "Error", description: "Failed to load banners", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBanners(); }, []);

  // --- Filtering & Sorting Logic ---
  const filteredAndSortedBanners = useMemo(() => {
    let result = [...banners];

    // Search Filter
    if (search) {
      result = result.filter((b) => 
        (b.title || "").toLowerCase().includes(search.toLowerCase())
      );
    }

    // Status Filter (Agar aapke schema mein isActive/status field hai toh)
    if (statusFilter !== "all") {
      const isActive = statusFilter === "active";
      result = result.filter((b) => b.isActive === isActive);
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === "newest") return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
      if (sortBy === "oldest") return new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime();
      if (sortBy === "az") return (a.title || "").localeCompare(b.title || "");
      return 0;
    });

    return result;
  }, [banners, search, sortBy, statusFilter]);

  // Stats for the top cards
  const stats = {
    total: banners.length,
    active: banners.filter(b => b.isActive).length,
    expired: banners.filter(b => !b.isActive).length
  };

  const handleCreate = () => { setSelected(null); setIsEditing(false); setDialogOpen(true); };
  const handleEdit = (banner: Banner) => { setSelected(banner); setIsEditing(true); setDialogOpen(true); };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this banner?")) return;
    try {
      await deleteBanner(id);
      fetchBanners();
      toast({ title: "Deleted successfully", variant: "default" });
    } catch {
      toast({ title: "Delete failed", variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#020617] p-4 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
           <h1 className="text-3xl font-bold text-foreground">
              Banner Management
            </h1>
            <p className="text-slate-500 dark:text-slate-400">
              Create, edit and organize your promotional campaigns.
            </p>
          </div>
          <div className="flex items-center gap-3">
              <Button variant="outline" size="icon" onClick={fetchBanners} className="rounded-xl bg-white dark:bg-slate-900 shadow-sm">
                  <RefreshCcw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              </Button>
              <Button onClick={handleCreate} className="bg-primary hover:bg-primary/90 text-white px-6 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-95">
                  <Plus className="mr-2 h-5 w-5" /> New Banner
              </Button>
          </div>
        </div>

        {/* Stats Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
                { label: 'Total Banners', value: stats.total, icon: LayoutGrid, color: 'text-blue-500', bg: 'bg-blue-500/10' },
                { label: 'Active Now', value: stats.active, icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
                { label: 'Inactive', value: stats.expired, icon: Clock, color: 'text-amber-500', bg: 'bg-amber-500/10' },
            ].map((stat, i) => (
                <div key={i} className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
                    <div className={`p-3 rounded-xl ${stat.bg}`}>
                        <stat.icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                        <p className="text-2xl font-bold">{stat.value}</p>
                    </div>
                </div>
            ))}
        </div>

        {/* Filters Toolbar */}
        <div className="bg-white dark:bg-slate-900/50 p-3 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 backdrop-blur-md flex flex-wrap items-center gap-4">
            <div className="relative flex-1 min-w-[240px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                    placeholder="Search by title..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-10 border-none bg-slate-100 dark:bg-slate-800 rounded-xl focus-visible:ring-1 focus-visible:ring-primary"
                />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="w-[130px] border-none bg-transparent focus:ring-0">
                            <Filter className="h-3.5 w-3.5 mr-2 text-slate-500" />
                            <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="active">Active Only</SelectItem>
                            <SelectItem value="inactive">Inactive</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                    <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger className="w-[140px] border-none bg-transparent focus:ring-0">
                            <ArrowUpDown className="h-3.5 w-3.5 mr-2 text-slate-500" />
                            <SelectValue placeholder="Sort By" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="newest">Newest First</SelectItem>
                            <SelectItem value="oldest">Oldest First</SelectItem>
                            <SelectItem value="az">Alphabetical (A-Z)</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
        </div>

        {/* Main Content Grid */}
        {loading ? (
          <div className="h-[30vh] flex flex-col justify-center items-center gap-4">
            <Loader2 className="animate-spin h-10 w-10 text-primary" />
            <p className="text-slate-500 font-medium">Updating list...</p>
          </div>
        ) : filteredAndSortedBanners.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 bg-white dark:bg-slate-900/30 rounded-[2rem] border-2 border-dashed">
            <div className="bg-slate-100 dark:bg-slate-800 p-5 rounded-full w-fit mx-auto mb-4">
              <ImageIcon className="h-10 w-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold">No results found</h3>
            <p className="text-slate-500">Try changing your filters or search terms.</p>
            {(search || statusFilter !== 'all') && (
                <Button variant="link" onClick={() => {setSearch(''); setStatusFilter('all');}} className="mt-2 text-primary">
                    Clear all filters
                </Button>
            )}
          </motion.div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <AnimatePresence mode="popLayout">
                {filteredAndSortedBanners.map((b) => (
                    <motion.div
                        key={b._id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.2 }}
                    >
                        <BannerCard banner={b} onEdit={handleEdit} onDelete={handleDelete} />
                    </motion.div>
                ))}
            </AnimatePresence>
          </motion.div>
        )}

        <BannerDialog
          open={dialogOpen}
          setOpen={setDialogOpen}
          isEditing={isEditing}
          data={selected}
          onSuccess={fetchBanners}
        />
      </div>
    </div>
  );
};

export default BannerManager;