
import { useEffect, useState, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Car, Users, TrendingUp, TrendingDown, ArrowRight,
  ChevronRight, RefreshCw, Zap, ShieldCheck,
  Activity, Clock, UserCheck, AlertCircle, Calendar, ChevronDown,
  BarChart3, PieChart as PieChartIcon
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, PieChart, Pie, Cell, Legend
} from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import { getFranchiseDashboardReports } from "@/services/franchiseService";



// ─── Types ────────────────────────────────────────────────
interface DashboardData {
  listings: {
    total: number; pending: number; approved: number;
    live: number; sold: number; rejected: number;
    newToday: number; thisMonth: number; lastMonth: number;
    moMChange: string | null;
  };
  selfListings: { total: number; live: number; sold: number };
  inspections: {
    totalInspectors: number; pending: number;
    scheduled: number; completed: number; failed: number;
  };
  dealers: { total: number; active: number };
  inquiries: {
    total: number; pending: number; contacted: number;
    closed: number; newToday: number; thisMonth: number;
    breakdown: { _id: string; count: number }[];
  };
  revenue: {
    totalAllTime: number; avgPerCar: number;
    thisMonth: number; lastMonth: number;
    moMChange: string | null; soldThisMonth: number;
    soldLastMonth: number; soldMoMChange: string | null;
  };
  charts: {
    listingTrend: { date: string; count: number }[];
    soldTrend: { month: string; count: number; revenue: number }[];
    fuelBreakdown: { _id: string; count: number }[];
    monthlyRevenue: { month: string; revenue: number; sold: number }[];
  };
  recentActivity: {
    listings: any[];
    inquiries: any[];
  };
}

const DATE_RANGES = [
  { label: "Aaj",       value: "today"   },
  { label: "7 Din",     value: "7days"   },
  { label: "Is Mahine", value: "month"   },
  { label: "3 Mahine",  value: "3months" },
  { label: "6 Mahine",  value: "6months" },
];

const formatINR = (v: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0,
  }).format(v ?? 0);

const timeAgo = (iso: string) => {
  if (!iso) return "Just now";
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
};

// --- SAFE STRING EXTRACTOR (PREVENTS REACT CRASHES) ---
const getStr = (val: any): string => {
  if (!val) return "";
  if (typeof val === "string") return val;
  if (typeof val === "object") {
    return val.name || val.fullName || val.firstName || val.make || val.model || "";
  }
  return String(val);
};

const formatCarName = (brand: any, model: any, year: any) => {
  return `${getStr(brand)} ${getStr(model)} ${year || ""}`.trim();
};

const MoMBadge = ({ val }: { val: string | null }) => {
  if (!val) return null;
  const n = parseFloat(val);
  const pos = n >= 0;
  return (
    <motion.span
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`inline-flex items-center gap-0.5 text-[10px] font-bold px-2 py-0.5 rounded-full border ${
        pos ? "bg-emerald-50 text-emerald-700 border-emerald-200"
            : "bg-red-50 text-red-700 border-red-200"
      }`}
    >
      {pos ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
      {pos ? "+" : ""}{val}%
    </motion.span>
  );
};

const statusBadge: Record<string, string> = {
  pending_verification: "bg-amber-50 text-amber-700 border-amber-200",
  pending:   "bg-amber-50 text-amber-700 border-amber-200",
  approved:  "bg-blue-50 text-blue-700 border-blue-200",
  live:      "bg-emerald-50 text-emerald-700 border-emerald-200",
  sold:      "bg-indigo-50 text-indigo-700 border-indigo-200",
  rejected:  "bg-red-50 text-red-700 border-red-200",
  failed:    "bg-red-50 text-red-700 border-red-200",
  converted: "bg-violet-50 text-violet-700 border-violet-200",
};

const PIE_COLORS = ["#6366F1", "#10B981", "#F59E0B", "#F43F5E", "#8B5CF6", "#06B6D4"];

const containerAnim = {
  hidden: {},
  show: { transition: { staggerChildren: 0.065 } },
};
const cardAnim = {
  hidden: { opacity: 0, y: 22, scale: 0.96 },
  show:   { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } },
};

const Skel = ({ h = "h-28", cls = "" }: { h?: string; cls?: string }) => (
  <div className={`animate-pulse bg-gradient-to-r from-slate-100 via-slate-50 to-slate-100 rounded-2xl ${h} ${cls}`} />
);

// ══════════════════════════════════════════════════════════
const FranchiseDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats]       = useState<DashboardData | null>(null);
  const [loading, setLoading]   = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError]       = useState<string | null>(null);
  const [dateRange, setDateRange]   = useState("month");
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node))
        setDropOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  // FIX: Added activeRange parameter to instantly fetch data for the newly selected date
  const fetchData = useCallback(async (silent = false, activeRange = dateRange) => {
    if (!silent) setLoading(true); else setRefreshing(true);
    setError(null);
    try {
      // FIX: Now passing the selected date range to your API function
      // (Make sure your franchiseService handles this parameter!)
      const res = await getFranchiseDashboardReports({ range: activeRange });
      
      const payload = res?.success ? res : res?.data;
      if (!payload?.listings) throw new Error("Data nahi mila");
      
      setStats({
        listings:       payload.listings,
        selfListings:   payload.selfListings,
        inspections:    payload.inspections,
        dealers:        payload.dealers,
        inquiries:      payload.inquiries,
        revenue:        payload.revenue,
        charts:         payload.charts,
        recentActivity: payload.recentActivity,
      });
    } catch (e: any) {
      setError(e?.message || "Load failed");
    } finally {
      setLoading(false); setRefreshing(false);
    }
  }, [dateRange]);

  useEffect(() => { 
    fetchData(); 
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only fetch on mount initially

  if (loading) return (
    <div className="min-h-screen bg-slate-50/50 p-6 space-y-6">
      <div className="flex justify-between"><Skel h="h-10" cls="w-52" /><Skel h="h-10" cls="w-44" /></div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {Array(6).fill(0).map((_,i) => <Skel key={i} />)}
      </div>
      <Skel h="h-64" />
      <div className="grid lg:grid-cols-5 gap-5"><Skel h="h-56" cls="lg:col-span-2" /><Skel h="h-56" cls="lg:col-span-3" /></div>
    </div>
  );

  if (error && !stats) return (
    <div className="min-h-screen bg-slate-50/50 flex items-center justify-center">
      <motion.div initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }}
        className="text-center space-y-4 bg-white rounded-2xl p-8 shadow-sm border border-slate-100 max-w-xs">
        <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center mx-auto">
          <AlertCircle className="w-7 h-7 text-red-400" />
        </div>
        <p className="text-sm text-slate-500">{error}</p>
        <button onClick={() => fetchData()}
          className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800 transition-colors">
          Retry
        </button>
      </motion.div>
    </div>
  );

  if (!stats) return null;

  const { listings, selfListings, inspections, dealers, inquiries, charts, recentActivity } = stats;

  // Process data for charts
  const revenueChartData = charts.monthlyRevenue?.length 
    ? charts.monthlyRevenue 
    : [{ month: "No Data", revenue: 0, sold: 0 }];

  const fuelData = charts.fuelBreakdown?.length
    ? charts.fuelBreakdown.map(d => ({ name: d._id || "Other", value: d.count }))
    : [{ name: "No Data", value: 1 }];

  const inspFunnel = [
    { label: "Completed", value: inspections.completed || 0, color: "#10B981" },
    { label: "Scheduled", value: inspections.scheduled || 0, color: "#6366F1" },
    { label: "Pending",   value: inspections.pending || 0,   color: "#F59E0B" },
    { label: "Failed",    value: inspections.failed || 0,    color: "#F43F5E" },
  ];

  const statCards = [
    {
      label:"Total Listings", value:listings.total, sub:`${listings.newToday} aaj`,
      icon:Car, color:"text-indigo-600", bg:"bg-indigo-50", border:"border-indigo-100", badge:<MoMBadge val={listings.moMChange}/>,
      onClick: () => navigate("/franchise/listings"),
    },
    {
      label:"Pending", value:listings.pending, sub:`${listings.approved} approved`,
      icon:Clock, color:"text-amber-600", bg:"bg-amber-50", border:"border-amber-100", badge:null,
      onClick: () => navigate("/franchise/listings?status=pending_verification"),
    },
    {
      label:"Live Ads", value:listings.live, sub:`${listings.sold} biki`,
      icon:Zap, color:"text-emerald-600", bg:"bg-emerald-50", border:"border-emerald-100", badge:null,
      onClick: () => navigate("/franchise/listings?status=live"),
    },
    {
      label:"Inquiries", value:inquiries.total, sub:`${inquiries.newToday} aaj`,
      icon:Activity, color:"text-violet-600", bg:"bg-violet-50", border:"border-violet-100", badge:null,
      onClick: () => navigate("/franchise/leads"),
    },
    {
      label:"Inspectors", value:inspections.totalInspectors, sub:`${inspections.completed} done`,
      icon:ShieldCheck, color:"text-sky-600", bg:"bg-sky-50", border:"border-sky-100", badge:null,
      onClick: () => navigate("/franchise/inspections"),
    },
    {
      label:"Dealers", value:dealers.total, sub:`${dealers.active} active`,
      icon:Users, color:"text-teal-600", bg:"bg-teal-50", border:"border-teal-100", badge:null,
      onClick: () => navigate("/franchise/dealers"),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50/40">

      {/* ══ HEADER ══ */}
      <motion.header
        initial={{ opacity:0, y:-16 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }}
        className="sticky top-0 z-50 bg-white/85 backdrop-blur-xl border-b border-slate-100 shadow-[0_1px_12px_rgba(0,0,0,0.05)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-sm">
              <BarChart3 className="text-white" style={{width:18,height:18}} />
            </div>
            <div>
              <h1 className="text-[15px] font-bold text-slate-900 tracking-tight leading-none">Franchise Dashboard</h1>
              <p className="text-[11px] text-slate-400 mt-0.5">Overview & Analytics</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative" ref={dropRef}>
              <button
                onClick={() => setDropOpen(p => !p)}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-[13px] font-semibold text-slate-700 transition-colors shadow-[0_1px_4px_rgba(0,0,0,0.06)]"
              >
                <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                {DATE_RANGES.find(d => d.value === dateRange)?.label ?? "Filter"}
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${dropOpen ? "rotate-180":""}`} />
              </button>
              <AnimatePresence>
                {dropOpen && (
                  <motion.div
                    initial={{ opacity:0, y:6, scale:0.96 }} animate={{ opacity:1, y:0, scale:1 }} exit={{ opacity:0, y:4, scale:0.96 }} transition={{ duration:0.15 }}
                    className="absolute right-0 top-full mt-2 w-36 bg-white border border-slate-100 rounded-2xl shadow-xl overflow-hidden z-50"
                  >
                    {DATE_RANGES.map(dr => (
                      <button key={dr.value}
                        onClick={() => { 
                          setDateRange(dr.value); 
                          setDropOpen(false); 
                          // FIX: Immediately fetch data using the newly selected value!
                          fetchData(true, dr.value); 
                        }}
                        className={`w-full text-left px-4 py-2.5 text-[13px] transition-colors ${dateRange === dr.value ? "bg-indigo-50 text-indigo-700 font-bold" : "text-slate-600 hover:bg-slate-50 font-medium"}`}
                      >{dr.label}</button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <button onClick={() => fetchData(true)} disabled={refreshing}
              className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center transition-colors shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
              <RefreshCw className={`w-4 h-4 text-slate-400 ${refreshing ? "animate-spin":""}`}/>
            </button>
          </div>
        </div>
      </motion.header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 space-y-6">

        {/* ══ STAT CARDS ══ */}
        <motion.div variants={containerAnim} initial="hidden" animate="show" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {statCards.map(s => (
            <motion.div key={s.label} variants={cardAnim}>
              <Card onClick={s.onClick} className={`border ${s.border} bg-white hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-pointer`}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-9 h-9 rounded-xl ${s.bg} flex items-center justify-center`}><s.icon className={`w-4 h-4 ${s.color}`}/></div>
                    {s.badge}
                  </div>
                  <p className={`text-3xl font-black ${s.color} leading-none mb-1`}>{s.value}</p>
                  <p className="text-[11px] font-semibold text-slate-500">{s.label}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{s.sub}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* ══ GRAPHS AND CHARTS ══ */}
        <motion.div variants={containerAnim} initial="hidden" animate="show" className="grid lg:grid-cols-3 gap-5">
          
          {/* Revenue & Sales Trend (Area Chart) */}
          <motion.div variants={cardAnim} className="lg:col-span-2 h-full">
            <Card className="border border-slate-100 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)] h-full">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-[14px] font-bold text-slate-800">Sales & Revenue Trend</h2>
                    <p className="text-[11px] text-slate-400 mt-0.5">Monthly breakdown</p>
                  </div>
                </div>
                <div className="h-[250px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} dy={10} />
                      <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} tickFormatter={(val) => `₹${val/1000}k`} />
                      <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' }}
                        labelStyle={{ fontWeight: 'bold', color: '#1e293b', marginBottom: '4px' }}
                      />
                      <Area yAxisId="left" type="monotone" dataKey="revenue" name="Revenue" stroke="#6366F1" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                      <Area yAxisId="right" type="monotone" dataKey="sold" name="Cars Sold" stroke="#10B981" strokeWidth={2} fill="none" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Fuel Breakdown (Circle / Pie Chart) */}
          <motion.div variants={cardAnim} className="lg:col-span-1 h-full">
            <Card className="border border-slate-100 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)] h-full">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h2 className="text-[14px] font-bold text-slate-800">Fuel Breakdown</h2>
                    <p className="text-[11px] text-slate-400 mt-0.5">Listed cars by fuel type</p>
                  </div>
                  <div className="w-8 h-8 rounded-xl bg-orange-50 flex items-center justify-center">
                    <PieChartIcon className="w-4 h-4 text-orange-500"/>
                  </div>
                </div>
                <div className="h-[250px] w-full flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={fuelData}
                        cx="50%" cy="50%"
                        innerRadius={65} outerRadius={90}
                        paddingAngle={5}
                        dataKey="value"
                        animationDuration={1500}
                        animationBegin={200}
                      >
                        {fuelData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' }}
                        itemStyle={{ fontWeight: 'bold' }}
                      />
                      <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', fontWeight: '500' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* ══ BOTTOM ROW ══ */}
        <div className="grid lg:grid-cols-5 gap-5">

          {/* Inspection Pipeline */}
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.4 }} className="lg:col-span-2">
            <Card className="border border-slate-100 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)] h-full">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h2 className="text-[13px] font-bold text-slate-800">Inspection Pipeline</h2>
                    <p className="text-[11px] text-slate-400 mt-0.5">{inspections.totalInspectors} inspectors</p>
                  </div>
                  <div className="w-8 h-8 rounded-xl bg-sky-50 flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4 text-sky-500"/>
                  </div>
                </div>
                <div className="space-y-4">
                  {inspFunnel.map((row, i) => {
                    const tot = inspFunnel.reduce((s,r) => s + r.value, 0) || 1;
                    const pct = Math.round((row.value / tot) * 100);
                    return (
                      <motion.div key={row.label} initial={{ opacity:0, x:-8 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.5 + i * 0.08 }}>
                        <div className="flex justify-between text-[11px] mb-1.5">
                          <span className="font-semibold text-slate-600">{row.label}</span>
                          <span className="font-black text-slate-800">{row.value}</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                          <motion.div
                            initial={{ width:0 }} animate={{ width:`${pct}%` }} transition={{ delay:0.6 + i*0.1, duration:0.9, ease:[0.22,1,0.36,1] }}
                            className="h-full rounded-full" style={{ background:row.color }}
                          />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Self-listing summary */}
                <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-3 gap-2">
                  <div onClick={() => navigate("/franchise/my-listings")} className="text-center cursor-pointer rounded-xl p-1.5 hover:bg-slate-50 transition-colors">
                    <p className="text-xl font-black text-violet-600">{selfListings.total}</p>
                    <p className="text-[10px] text-slate-400">Self Listed</p>
                  </div>
                  <div onClick={() => navigate("/franchise/deals")} className="text-center cursor-pointer rounded-xl p-1.5 hover:bg-slate-50 transition-colors">
                    <p className="text-xl font-black text-emerald-600">{selfListings.live}</p>
                    <p className="text-[10px] text-slate-400">Live</p>
                  </div>
                  <div className="text-center rounded-xl p-1.5">
                    <p className="text-xl font-black text-indigo-600">{selfListings.sold}</p>
                    <p className="text-[10px] text-slate-400">Sold</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Activity */}
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.45 }} className="lg:col-span-3">
            <Card className="border border-slate-100 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)] h-full">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-[13px] font-bold text-slate-800">Recent Activity</h2>
                    <p className="text-[11px] text-slate-400">Latest listings & inquiries</p>
                  </div>
                  <button onClick={() => navigate("/franchise/listings")} className="flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:text-indigo-800 transition-colors">
                    Sab dekho <ChevronRight className="w-3.5 h-3.5"/>
                  </button>
                </div>

                <div className="space-y-0.5 flex-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em] mb-2">Nayi Listings</p>
                  <AnimatePresence>
                    {recentActivity.listings?.length === 0
                      ? <p className="text-[12px] text-slate-400 py-2">Koi listing nahi</p>
                      : recentActivity.listings?.slice(0,4).map((car,i) => (
                        <motion.div key={car._id} initial={{ opacity:0, x:10 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.5 + i*0.06 }}
                          onClick={() => navigate(`/franchise/listings?status=${car.status}`)}
                          className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group"
                        >
                          {car.images?.[0]
                            ? <img src={car.images[0]} alt="Car" className="w-10 h-10 rounded-lg object-cover flex-shrink-0 border border-slate-100"/>
                            : <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0"><Car className="w-4 h-4 text-slate-400"/></div>
                          }
                          <div className="flex-1 min-w-0">
                            {/* SAFE BRAND & MODEL EXTRACTION */}
                            <p className="text-[13px] font-semibold text-slate-800 truncate">
                              {formatCarName(car.brand, car.model, car.year)}
                            </p>
                            <p className="text-[11px] text-slate-400 truncate">
                              {getStr(car.sellerName) || "Seller"} · {formatINR(car.expectedPrice)}
                            </p>
                          </div>
                          <div className="flex flex-col items-end gap-1 flex-shrink-0">
                            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${statusBadge[car.status] ?? "bg-slate-50 text-slate-500 border-slate-200"}`}>
                              {car.status.replaceAll("_"," ")}
                            </span>
                            <span className="text-[10px] text-slate-400">{timeAgo(car.createdAt)}</span>
                          </div>
                        </motion.div>
                      ))
                    }
                  </AnimatePresence>

                  {recentActivity.inquiries?.length > 0 && (
                    <>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em] mt-4 mb-2">Inquiries</p>
                      {recentActivity.inquiries.slice(0,2).map((inq,i) => (
                        <motion.div key={inq._id} initial={{ opacity:0, x:10 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.7 + i*0.06 }}
                          onClick={() => navigate("/franchise/leads")}
                          className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <div className="w-10 h-10 rounded-lg bg-violet-50 border border-violet-100 flex items-center justify-center flex-shrink-0">
                            <UserCheck className="w-4 h-4 text-violet-500"/>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[13px] font-semibold text-slate-800 truncate">{getStr(inq.buyer) || inq.buyerName || "Buyer"}</p>
                            {inq.car && (
                              <p className="text-[11px] text-slate-400 truncate">
                                {formatCarName(inq.car?.brand, inq.car?.model, inq.car?.year)}
                              </p>
                            )}
                          </div>
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border flex-shrink-0 ${statusBadge[inq.status] ?? "bg-slate-50 text-slate-500 border-slate-200"}`}>
                            {inq.status}
                          </span>
                        </motion.div>
                      ))}
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

      </main>
    </div>
  );
};

export default FranchiseDashboard;