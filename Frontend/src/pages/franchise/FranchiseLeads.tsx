// import React, { useState, useEffect } from "react";
// import {
//   Search, RefreshCw, MapPin, Phone, Mail, CarFront, Users, IndianRupee, Info
// } from "lucide-react";
 
// import { Card } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Input } from "@/components/ui/input";
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// import { useToast } from "@/hooks/use-toast";
 
// // Service call for router.get("/my-leads")
// import { getFranchiseLeads } from "../../services/franchiseService.js";
 
// const FranchiseLeads = () => {
//   const { toast } = useToast();
//   const [leads, setLeads] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchQuery, setSearchQuery] = useState("");
 
//   useEffect(() => {
//     fetchMyLeads();
//   }, []);
 
//   const fetchMyLeads = async () => {
//     setLoading(true);
//     try {
//       // Ye call backend ke "/my-leads" route ko hit karegi
//       const res = await getFranchiseLeads();
//       setLeads(res.data || []);
//     } catch (err) {
//       toast({ title: "Fetch Error", description: "Leads load nahi ho payin", variant: "destructive" });
//     } finally {
//       setLoading(false);
//     }
//   };
 
//   const filteredLeads = leads.filter(l =>
//     l.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//     l.city?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//     l.interestedBrand?.toLowerCase().includes(searchQuery.toLowerCase())
//   );
 
//   return (
//     <div className="p-6 space-y-8 bg-[#f8fafc] min-h-screen">
     
//       {/* HEADER */}
//       <div className="flex justify-between items-center">
//         <div>
//           <h1 className="text-4xl font-black text-slate-900 tracking-tight">Assigned Leads</h1>
//           <p className="text-slate-500 font-medium">Leads assigned to your franchise for distribution</p>
//         </div>
//         <Button onClick={fetchMyLeads} variant="outline" className="rounded-xl h-12 bg-white">
//           <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} /> Refresh
//         </Button>
//       </div>
 
//       {/* SEARCH & STATS */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//         <Card className="p-4 border-none shadow-sm flex items-center gap-4">
//             <div className="p-3 bg-indigo-50 rounded-2xl"><Users className="text-indigo-600 h-6 w-6"/></div>
//             <div>
//                 <p className="text-xs font-bold text-slate-400 uppercase">Total Leads</p>
//                 <p className="text-xl font-black text-slate-800">{leads.length}</p>
//             </div>
//         </Card>
//         {/* Search bar occupies more space */}
//         <div className="md:col-span-3">
//             <div className="relative h-full">
//                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
//                 <Input
//                     placeholder="Search by name, city or car brand..."
//                     className="pl-12 h-full border-none shadow-sm bg-white rounded-2xl text-lg"
//                     value={searchQuery}
//                     onChange={(e) => setSearchQuery(e.target.value)}
//                 />
//             </div>
//         </div>
//       </div>
 
//       {/* TABLE */}
//       <Card className="border-none shadow-xl bg-white rounded-3xl overflow-hidden">
//         <div className="overflow-x-auto">
//           <Table>
//             <TableHeader className="bg-slate-50/50">
//               <TableRow>
//                 <TableHead className="px-6 py-4">Customer</TableHead>
//                 <TableHead>Car Interest</TableHead>
//                 <TableHead>Budget</TableHead>
//                 <TableHead>Location</TableHead>
//                 <TableHead className="text-center">Selling Price</TableHead>
//                 <TableHead className="text-center">Dealers Slots</TableHead>
//                 <TableHead className="text-right pr-6">Status</TableHead>
//               </TableRow>
//             </TableHeader>
//             <TableBody>
//               {loading ? (
//                 <TableRow><TableCell colSpan={7} className="text-center py-20 text-slate-400">Loading your leads...</TableCell></TableRow>
//               ) : filteredLeads.length === 0 ? (
//                 <TableRow><TableCell colSpan={7} className="text-center py-20 text-slate-400">No leads assigned yet.</TableCell></TableRow>
//               ) : filteredLeads.map((lead) => (
//                 <TableRow key={lead._id} className="hover:bg-slate-50 transition-colors border-b border-slate-50">
//                   <TableCell className="px-6 py-4">
//                     <div className="font-bold text-slate-800">{lead.name}</div>
//                     <div className="text-[10px] text-slate-400 font-bold tracking-tight">
//                         {lead.phone} {lead.email && `| ${lead.email}`}
//                     </div>
//                   </TableCell>
//                   <TableCell>
//                     <div className="flex items-center gap-2">
//                         <CarFront className="h-4 w-4 text-indigo-500" />
//                         <div>
//                             <div className="text-xs font-black uppercase text-slate-700">{lead.interestedBrand}</div>
//                             <div className="text-[10px] text-slate-400 font-bold uppercase">{lead.interestedModel} | {lead.fuelType}</div>
//                         </div>
//                     </div>
//                   </TableCell>
//                   <TableCell>
//                     <div className="text-sm font-black text-indigo-600">₹{lead.budgetMin}L - {lead.budgetMax}L</div>
//                   </TableCell>
//                   <TableCell>
//                      <div className="flex items-center gap-1 text-xs font-semibold text-slate-600">
//                         <MapPin className="h-3 w-3 text-rose-500"/> {lead.city}
//                      </div>
//                   </TableCell>
//                   <TableCell className="text-center font-black text-slate-700 font-mono">₹{lead.price}</TableCell>
//                   <TableCell className="text-center">
//                     <div className="flex flex-col items-center gap-1 text-[10px] font-bold">
//                         <span>{lead.purchasedBy?.length || 0} / {lead.maxPurchasers}</span>
//                         <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
//                            <div
//                              className={`h-full transition-all ${lead.purchasedBy?.length >= lead.maxPurchasers ? 'bg-rose-500' : 'bg-emerald-500'}`}
//                              style={{width: `${((lead.purchasedBy?.length || 0)/lead.maxPurchasers)*100}%`}}
//                            ></div>
//                         </div>
//                     </div>
//                   </TableCell>
//                   <TableCell className="text-right pr-6">
//                     {lead.purchasedBy?.length >= lead.maxPurchasers ? (
//                         <Badge className="bg-rose-50 text-rose-600 border-none uppercase text-[9px] font-black">Sold Out</Badge>
//                     ) : (
//                         <Badge className="bg-emerald-50 text-emerald-600 border-none uppercase text-[9px] font-black tracking-widest">Active</Badge>
//                     )}
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </div>
//       </Card>
 
 
 
//     </div>
//   );
// };
 
// export default FranchiseLeads;
 

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, RefreshCw, MapPin, Phone, Mail, Car, Users,
  IndianRupee, Fuel, X, ChevronLeft, ChevronRight,
  Tag, Layers, TrendingUp, CheckCircle2, Clock, AlertCircle,
  ArrowUpDown, Eye, Building2,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// API — UNCHANGED
import { getFranchiseLeads } from "../../services/franchiseService.js";

// ─── Animation ────────────────────────────────────────────────
const EASE = [0.16, 1, 0.3, 1] as const;
const rise = (i = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay: i * 0.055, ease: EASE },
});

// ─── Helpers ─────────────────────────────────────────────────
const fmtPrice = (n: number) => {
  if (!n) return "—";
  if (n >= 100000) return `₹${(n / 100000).toFixed(2)}L`;
  return `₹${n.toLocaleString("en-IN")}`;
};
const fmtBudget = (min: number, max: number) => `₹${min}L – ₹${max}L`;

const FUEL_OPTS = ["Petrol", "Diesel", "CNG", "Electric", "Hybrid"];
const PER_PAGE = 12;

// ─── Slot progress bar ────────────────────────────────────────
const SlotBar = ({ used, max }: { used: number; max: number }) => {
  const pct = max > 0 ? Math.min((used / max) * 100, 100) : 0;
  const color =
    pct >= 100 ? "bg-rose-500" : pct >= 60 ? "bg-amber-400" : "bg-emerald-400";
  return (
    <div>
      <div className="flex justify-between mb-1 text-[10px] font-bold">
        <span className="text-slate-400">{used}/{max} slots</span>
        <span className={pct >= 100 ? "text-rose-500" : "text-slate-400"}>
          {pct >= 100 ? "Full" : `${Math.round(pct)}%`}
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.9, ease: EASE }}
          className={`h-full rounded-full ${color}`}
        />
      </div>
    </div>
  );
};

// ─── Chip / Pill ─────────────────────────────────────────────
const Chip = ({
  icon: Icon, label, color = "slate",
}: { icon: any; label: string; color?: string }) => {
  const colors: Record<string, string> = {
    slate:  "bg-slate-50 text-slate-600 border-slate-100",
    indigo: "bg-indigo-50 text-indigo-700 border-indigo-100",
    rose:   "bg-rose-50 text-rose-600 border-rose-100",
    violet: "bg-violet-50 text-violet-700 border-violet-100",
    emerald:"bg-emerald-50 text-emerald-700 border-emerald-100",
    amber:  "bg-amber-50 text-amber-700 border-amber-100",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] font-bold ${colors[color]}`}>
      <Icon size={10} className="shrink-0" />
      {label}
    </span>
  );
};

// ─── View Detail Drawer / Modal ───────────────────────────────
const DetailModal = ({ lead, onClose }: { lead: any; onClose: () => void }) => {
  const used = lead.purchasedBy?.length || 0;
  const full = used >= lead.maxPurchasers;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
        style={{ background: "rgba(15,23,42,0.45)", backdropFilter: "blur(6px)" }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3, ease: EASE }}
          onClick={e => e.stopPropagation()}
          className="w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl"
        >
          {/* top bar */}
          <div className={`h-1.5 ${full ? "bg-rose-400" : "bg-gradient-to-r from-indigo-400 to-violet-400"}`} />

          <div className="p-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-5">
              <div>
                <h2 className="font-black text-slate-900 text-lg leading-tight">{lead.name}</h2>
                {lead.title && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100 mt-1 inline-block">
                    {lead.title}
                  </span>
                )}
              </div>
              <button onClick={onClose}
                className="h-8 w-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition">
                <X size={14} />
              </button>
            </div>

            {/* Contact */}
            <div className="space-y-2 mb-5">
              {lead.phone && (
                <div className="flex items-center gap-2.5 text-[13px] font-semibold text-slate-700">
                  <Phone size={13} className="text-slate-400 shrink-0" />
                  {lead.phone}
                </div>
              )}
              {lead.email && (
                <div className="flex items-center gap-2.5 text-[13px] font-semibold text-slate-700">
                  <Mail size={13} className="text-slate-400 shrink-0" />
                  {lead.email}
                </div>
              )}
              {lead.city && (
                <div className="flex items-center gap-2.5 text-[13px] font-semibold text-slate-700">
                  <MapPin size={13} className="text-rose-400 shrink-0" />
                  {lead.city}
                </div>
              )}
            </div>

            {/* Info grid */}
            <div className="grid grid-cols-2 gap-2.5 mb-5">
              {[
                { label: "Interested In",  value: `${lead.interestedBrand || ""} ${lead.interestedModel || ""}`.trim() || "—" },
                { label: "Fuel Type",      value: lead.fuelType || "—" },
                { label: "Budget",         value: fmtBudget(lead.budgetMin, lead.budgetMax) },
                { label: "Selling Price",  value: fmtPrice(lead.price) },
              ].map(item => (
                <div key={item.label} className="bg-slate-50 rounded-xl px-3.5 py-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">{item.label}</p>
                  <p className="text-[13px] font-black text-slate-800">{item.value}</p>
                </div>
              ))}
            </div>

            {/* Slot */}
            <div className="mb-5 bg-slate-50 rounded-xl px-3.5 py-3">
              <SlotBar used={used} max={lead.maxPurchasers} />
            </div>

            {/* Requirements */}
            {lead.requirements && (
              <div className="mb-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">Requirements</p>
                <p className="text-[12px] text-slate-600 leading-relaxed bg-slate-50 rounded-xl px-3.5 py-3">
                  {lead.requirements}
                </p>
              </div>
            )}

            {/* Status badge */}
            <div className={`flex items-center gap-2 px-4 py-3 rounded-2xl border
              ${full ? "bg-rose-50 border-rose-100" : "bg-emerald-50 border-emerald-100"}`}>
              {full
                ? <AlertCircle size={14} className="text-rose-500" />
                : <CheckCircle2 size={14} className="text-emerald-500" />}
              <p className={`text-[12px] font-bold ${full ? "text-rose-600" : "text-emerald-700"}`}>
                {full ? "This lead is fully distributed" : "Available for distribution"}
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// ─── Lead Card ────────────────────────────────────────────────
const LeadCard = ({ lead, idx, onView }: { lead: any; idx: number; onView: () => void }) => {
  const used = lead.purchasedBy?.length || 0;
  const max  = lead.maxPurchasers || 1;
  const full = used >= max;

  return (
    <motion.div {...rise(idx % 12 * 0.4)}
      className="group relative bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all duration-200 overflow-hidden cursor-pointer"
      onClick={onView}
    >
      {/* top accent */}
      <div className={`h-0.5 ${full ? "bg-rose-400" : "bg-gradient-to-r from-indigo-400 to-violet-400"}`} />

      <div className="p-5">
        {/* Name + status pill */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="min-w-0">
            <h3 className="font-black text-slate-900 text-[14px] leading-tight truncate">{lead.name}</h3>
            {lead.title && (
              <p className="text-[10px] font-bold text-slate-400 mt-0.5 truncate">{lead.title}</p>
            )}
          </div>
          <div className={`shrink-0 flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full border
            ${full ? "bg-rose-50 text-rose-600 border-rose-100" : "bg-emerald-50 text-emerald-600 border-emerald-100"}`}>
            {full ? <AlertCircle size={9} /> : <CheckCircle2 size={9} />}
            {full ? "Full" : "Active"}
          </div>
        </div>

        {/* Contact row */}
        <div className="flex flex-col gap-1 mb-4">
          {lead.phone && (
            <p className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
              <Phone size={10} className="text-slate-300" /> {lead.phone}
            </p>
          )}
          {lead.city && (
            <p className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
              <MapPin size={10} className="text-rose-300" /> {lead.city}
            </p>
          )}
        </div>

        {/* Interest chips */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {(lead.interestedBrand || lead.interestedModel) && (
            <Chip icon={Car}
              label={`${lead.interestedBrand || ""} ${lead.interestedModel || ""}`.trim()}
              color="indigo" />
          )}
          {lead.fuelType && <Chip icon={Fuel} label={lead.fuelType} color="slate" />}
          {(lead.budgetMin || lead.budgetMax) && (
            <Chip icon={IndianRupee}
              label={fmtBudget(lead.budgetMin, lead.budgetMax)}
              color="violet" />
          )}
        </div>

        {/* Price + slot */}
        <div className="flex items-end gap-3">
          <div className="flex-1">
            <SlotBar used={used} max={max} />
          </div>
          {lead.price > 0 && (
            <div className="text-right shrink-0">
              <p className="text-[9px] text-slate-400 font-medium uppercase">Price</p>
              <p className="text-[13px] font-black text-indigo-600">{fmtPrice(lead.price)}</p>
            </div>
          )}
        </div>

        {/* View hint on hover */}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-center h-8 bg-gradient-to-t from-white to-transparent
          opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          <p className="text-[10px] font-bold text-indigo-500 flex items-center gap-1">
            <Eye size={10} /> Tap to view details
          </p>
        </div>
      </div>
    </motion.div>
  );
};

// ════════════════════════════════════════════════════════════
//  MAIN COMPONENT
// ════════════════════════════════════════════════════════════
const FranchiseLeads = () => {
  const { toast } = useToast();
  const [leads, setLeads]   = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewLead, setViewLead] = useState<any>(null);

  // Filters
  const [search, setSearch]       = useState("");
  const [filterFuel, setFilterFuel]   = useState("all");
  const [filterCity, setFilterCity]   = useState("all");
  const [filterSlot, setFilterSlot]   = useState("all"); // all | available | full
  const [sortBy, setSortBy]           = useState("newest");
  const [page, setPage]               = useState(1);

  // ── Fetch ─────────────────────────────────────────────────
  useEffect(() => { fetchMyLeads(); }, []);

  const fetchMyLeads = async () => {
    setLoading(true);
    try {
      const res = await getFranchiseLeads();
      setLeads(res.data || []);
    } catch {
      toast({ title: "Fetch Error", description: "Could not load leads", variant: "destructive" });
    } finally { setLoading(false); }
  };

  // ── Computed ──────────────────────────────────────────────
  const allCities = useMemo(() =>
    Array.from(new Set(leads.map(l => l.city).filter(Boolean))).sort(), [leads]);

  const stats = useMemo(() => ({
    total:     leads.length,
    active:    leads.filter(l => (l.purchasedBy?.length || 0) < (l.maxPurchasers || 1)).length,
    full:      leads.filter(l => (l.purchasedBy?.length || 0) >= (l.maxPurchasers || 1)).length,
    revenue:   leads.reduce((s, l) => s + (l.price || 0), 0),
  }), [leads]);

  const filtered = useMemo(() => {
    let r = [...leads];

    if (search.trim()) {
      const q = search.toLowerCase();
      r = r.filter(l =>
        l.name?.toLowerCase().includes(q) ||
        l.phone?.includes(q) ||
        l.city?.toLowerCase().includes(q) ||
        l.interestedBrand?.toLowerCase().includes(q) ||
        l.interestedModel?.toLowerCase().includes(q) ||
        l.title?.toLowerCase().includes(q)
      );
    }
    if (filterFuel !== "all") r = r.filter(l => l.fuelType === filterFuel);
    if (filterCity !== "all") r = r.filter(l => l.city === filterCity);
    if (filterSlot === "available") r = r.filter(l => (l.purchasedBy?.length || 0) < (l.maxPurchasers || 1));
    if (filterSlot === "full")      r = r.filter(l => (l.purchasedBy?.length || 0) >= (l.maxPurchasers || 1));

    r.sort((a, b) => {
      if (sortBy === "newest")    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sortBy === "oldest")    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      if (sortBy === "priceAsc")  return (a.price || 0) - (b.price || 0);
      return (b.price || 0) - (a.price || 0);
    });
    return r;
  }, [leads, search, filterFuel, filterCity, filterSlot, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paged      = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const hasFilters = search || filterFuel !== "all" || filterCity !== "all" || filterSlot !== "all";

  const resetFilters = () => {
    setSearch(""); setFilterFuel("all"); setFilterCity("all");
    setFilterSlot("all"); setSortBy("newest"); setPage(1);
  };

  // ── Render ────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#f5f6fa] p-6 space-y-6">

      {/* ── Header ──────────────────────────────────────── */}
      <motion.div {...rise(0)} className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-none">Assigned Leads</h1>
          <p className="text-[13px] text-slate-400 font-medium mt-1">
            Leads assigned to your franchise for distribution
          </p>
        </div>
        <button onClick={fetchMyLeads}
          className="flex items-center gap-2 h-11 px-4 rounded-xl border border-slate-200 bg-white text-[13px] font-bold text-slate-700 hover:border-indigo-200 hover:text-indigo-700 transition shadow-sm">
          <RefreshCw size={14} className={loading ? "animate-spin text-indigo-500" : ""} />
          Refresh
        </button>
      </motion.div>

      {/* ── Stats ───────────────────────────────────────── */}
      {/* <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total Leads",  value: stats.total,     color: "text-indigo-600",  bg: "bg-indigo-50",  border: "border-indigo-100", icon: Layers },
          { label: "Active",       value: stats.active,    color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100", icon: CheckCircle2 },
          { label: "Full",         value: stats.full,      color: "text-rose-500",    bg: "bg-rose-50",    border: "border-rose-100",    icon: AlertCircle },
          { label: "Portfolio",    value: `₹${(stats.revenue / 100000).toFixed(1)}L`, color: "text-violet-600", bg: "bg-violet-50", border: "border-violet-100", icon: IndianRupee },
        ].map((s, i) => (
          <motion.div key={s.label} {...rise(i * 0.5)}
            className={`rounded-2xl border ${s.border} ${s.bg} px-5 py-4 flex items-center gap-3`}>
            <div className={`flex h-9 w-9 items-center justify-center rounded-xl bg-white/70 ${s.color}`}>
              <s.icon size={16} />
            </div>
            <div>
              <p className={`text-2xl font-black ${s.color} leading-none`}>{s.value}</p>
              <p className="text-[11px] font-bold text-slate-500 mt-0.5">{s.label}</p>
            </div>
          </motion.div>
        ))}
      </div> */}

      {/* ── Filter Bar ──────────────────────────────────── */}
      <motion.div {...rise(1)}
        className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 space-y-3">
        {/* Search */}
        <div className="relative">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search by name, phone, city, brand, model..."
            className="w-full pl-9 pr-9 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-[13px] placeholder:text-slate-400 text-slate-800 outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-300 transition"
          />
          {search && (
            <button onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition">
              <X size={13} />
            </button>
          )}
        </div>

        {/* Filter chips row */}
        <div className="flex flex-wrap gap-2 items-center">
          {/* Fuel */}
          <select value={filterFuel} onChange={e => { setFilterFuel(e.target.value); setPage(1); }}
            className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-[12px] font-semibold text-slate-600 outline-none focus:ring-2 focus:ring-indigo-200 appearance-none cursor-pointer transition">
            <option value="all">All Fuel</option>
            {FUEL_OPTS.map(f => <option key={f} value={f}>{f}</option>)}
          </select>

          {/* City */}
          {allCities.length > 0 && (
            <select value={filterCity} onChange={e => { setFilterCity(e.target.value); setPage(1); }}
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-[12px] font-semibold text-slate-600 outline-none focus:ring-2 focus:ring-indigo-200 appearance-none cursor-pointer transition">
              <option value="all">All Cities</option>
              {allCities.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          )}

          {/* Slot status */}
          <div className="flex rounded-xl border border-slate-200 overflow-hidden">
            {(["all", "available", "full"] as const).map(v => (
              <button key={v} onClick={() => { setFilterSlot(v); setPage(1); }}
                className={`px-3 py-1.5 text-[12px] font-bold capitalize transition
                  ${filterSlot === v
                    ? "bg-indigo-600 text-white"
                    : "bg-white text-slate-500 hover:bg-slate-50"}`}>
                {v}
              </button>
            ))}
          </div>

          {/* Sort */}
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-[12px] font-semibold text-slate-600 outline-none focus:ring-2 focus:ring-indigo-200 appearance-none cursor-pointer transition">
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="priceAsc">Price: Low → High</option>
            <option value="priceDesc">Price: High → Low</option>
          </select>

          {hasFilters && (
            <button onClick={resetFilters}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-100 text-[12px] font-bold text-rose-500 hover:bg-rose-100 transition">
              <X size={11} /> Reset
            </button>
          )}

          <span className="ml-auto text-[12px] text-slate-400 font-medium">
            {filtered.length} lead{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>
      </motion.div>

      {/* ── Grid ────────────────────────────────────────── */}
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array(8).fill(0).map((_, i) => (
            <div key={i} className="h-56 rounded-2xl bg-slate-100 animate-pulse" />
          ))}
        </div>
      ) : paged.length === 0 ? (
        <motion.div {...rise(0)}
          className="flex flex-col items-center justify-center py-24 rounded-2xl border-2 border-dashed border-slate-200 bg-white">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 mb-4">
            <Layers size={24} className="text-slate-300" />
          </div>
          <h3 className="font-black text-slate-700 text-lg">
            {hasFilters ? "No leads match your filters" : "No leads assigned yet"}
          </h3>
          <p className="text-[13px] text-slate-400 mt-1 mb-4">
            {hasFilters ? "Try adjusting or resetting filters" : "Leads assigned by admin will appear here"}
          </p>
          {hasFilters && (
            <button onClick={resetFilters}
              className="px-4 py-2 rounded-xl border border-slate-200 text-[13px] font-bold text-slate-600 hover:bg-slate-50 transition">
              Clear Filters
            </button>
          )}
        </motion.div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {paged.map((lead, i) => (
              <LeadCard
                key={lead._id}
                lead={lead}
                idx={i}
                onView={() => setViewLead(lead)}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* ── Pagination ──────────────────────────────────── */}
      {totalPages > 1 && (
        <motion.div {...rise(0)} className="flex items-center justify-between pt-1">
          <p className="text-[12px] text-slate-400 font-medium">
            Page {page} of {totalPages} · {filtered.length} leads
          </p>
          <div className="flex gap-1.5">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="h-9 w-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:bg-slate-50 disabled:opacity-40 transition">
              <ChevronLeft size={14} />
            </button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
              const pg = Math.max(1, Math.min(page - 2, totalPages - 4)) + i;
              return (
                <button key={pg} onClick={() => setPage(pg)}
                  className={`h-9 w-9 rounded-xl text-[13px] font-bold transition
                    ${pg === page
                      ? "bg-indigo-600 text-white shadow-md"
                      : "border border-slate-200 bg-white text-slate-500 hover:bg-slate-50"}`}>
                  {pg}
                </button>
              );
            })}
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="h-9 w-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:bg-slate-50 disabled:opacity-40 transition">
              <ChevronRight size={14} />
            </button>
          </div>
        </motion.div>
      )}

      {/* ── Detail Modal ─────────────────────────────────── */}
      {viewLead && <DetailModal lead={viewLead} onClose={() => setViewLead(null)} />}
    </div>
  );
};

export default FranchiseLeads;